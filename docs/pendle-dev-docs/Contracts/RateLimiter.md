---
hide_table_of_contents: true
---

# Rate Limiter

**Contracts:**
- [`PendleRateLimiter`](https://github.com/pendle-finance/pendle-core-v2-public/blob/main/contracts/rate-limit/PendleRateLimiter.sol) and [`RateLimitLib`](https://github.com/pendle-finance/pendle-core-v2-public/blob/main/contracts/rate-limit/RateLimitLib.sol)
- [`PendleTokenPriceRegistry`](https://github.com/pendle-finance/pendle-core-v2-public/blob/main/contracts/rate-limit/PendleTokenPriceRegistry.sol)
- Interfaces: [`IPRateLimiter`](https://github.com/pendle-finance/pendle-core-v2-public/blob/main/contracts/interfaces/IPRateLimiter.sol), [`IPTrustedRedeemer`](https://github.com/pendle-finance/pendle-core-v2-public/blob/main/contracts/interfaces/IPTrustedRedeemer.sol)

| Contract | Address | Key in `{chainId}-core.json` |
|---|---|---|
| `PendleRateLimiter` | `0x94604284c47e0308526687798185346f8Ea0440C` | `rateLimiter` |
| `PendleTokenPriceRegistry` | `0x008aDd9978E014135A0CbE2A40A074Da1c877753` | `tokenPriceRegistry` |

Both are deployed at the same address on Ethereum, Arbitrum, Base, BNB Chain, HyperEVM, Plasma, Monad, X Layer and Robinhood Chain. See [Deployments](../Deployments.md).

## Overview

`PendleRateLimiter` caps how much SY can be redeemed into tokens per hour, per SY and per chain, as a catch-all defence against protocol exploits. Every rate-limited SY reports each mint and burn through `onMint` and `onBurn`. Only **`SY.redeem`** (SY burned for a token) is limited. Transfers, minting, redeeming PT and YT to SY, market swaps, adding liquidity, and any exit that ends in SY are never rate limited.

A redemption larger than the room left reverts with `BurnLimitExceeded`. Large holders can get a burn quota: extra room for their own account. See [Rate Limiter](/pendle-v2/ProtocolMechanics/RateLimiter) in the user docs for the policy.

The limiter is rolling out SY by SY. Use `isRateLimited(sy)` to check whether an SY is metered.

## Core Concepts

### Two Meters

Each burn is charged to two meters, and must fit both:

- **The SY's meter**, keyed by the SY address, in SY shares.
- **The chain's aggregate meter**, keyed by `address(0)`, in 18-decimal USD. A burn's USD value is `amount × tokenPrice(sy) / 1e18`, read from `PendleTokenPriceRegistry`.

Current sizes, which the owner can change: each SY about `max($1M, 10% × supply)` per hour, and \$25M per hour per chain. The source of truth is `getRateLimitData`.

### RateLimitData and Decay

```solidity
struct RateLimitData {
    int224 netBurn;          // > 0: burns using capacity; < 0: credit banked by mints
    uint32 lastUpdated;
    uint192 capacity;
    uint32 burnDecayWindow;  // seconds for netBurn > 0 to decay by one full capacity
    uint32 mintDecayWindow;  // seconds for mint credit to decay by one full capacity
}
```

`netBurn` decays toward 0 at `capacity` per window, and never leaves `[-capacity, capacity]`:

```
available = capacity − netBurn(now)
```

Burns raise `netBurn`; mints lower it. Current windows: burns decay over 1 hour, mint credit over 6 hours.

### Who Is Charged

A burn is charged to the account that called `SY.redeem`:

- **Direct callers** are charged as themselves, contracts included.
- **The PendleRouter** is a built-in trusted redeemer: it reports its own caller through `burnAccount()`, so a user calling the Router is charged as themselves. A contract that calls the Router is charged as that contract, not as its end user.
- **Other trusted redeemers** report the account through `IPTrustedRedeemer.burnAccount()`. See [Trusted Redeemers](#trusted-redeemers).

### Burn Quotas

`burnQuota(sy, account)` is extra room for one account, in SY shares. A burn spends the account's quota first, and only the rest is charged to the two meters. Holders can request one with [`requestBurnQuota`](#requestburnquota).

## Functions

### `availableBurn`

The room left on one meter: SY shares for an SY, 18-decimal USD for `address(0)`.

```solidity
function availableBurn(address token) external view returns (uint256);
```

:::caution
`availableBurn(sy)` covers the SY's own meter only. A burn must also fit `availableBurn(address(0))` for its USD value. The caller's `burnQuota` is additional room on top. For an SY that is not rate limited, the return value means nothing: check `isRateLimited` first.
:::

### `burnQuota`

An account's unspent quota on an SY, in SY shares.

```solidity
function burnQuota(address token, address account) external view returns (uint256);
```

### `requestBurnQuota`

On the **PendleRouter**. Requests a burn quota of `amount` SY shares on `token` for `msg.sender`. In the Pendle app, **Request a higher limit** can send a free signed message or this transaction (see [Exit Limit](/pendle-v2/AppGuide/ExitLimit)). Contracts must call it themselves. Requests are usually checked within minutes. If approved, the quota appears in `burnQuota(token, msg.sender)` and stays valid for a few hours.

```solidity
function requestBurnQuota(address token, uint256 amount, bytes calldata optData) external;
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `token` | `address` | The SY to redeem |
| `amount` | `uint256` | The SY shares to redeem |
| `optData` | `bytes` | Reserved; pass `0x` |

## Errors

| Error | Selector | Condition |
|---|---|---|
| `BurnLimitExceeded(address token, address account, uint256 requested, uint256 available, bool isAggregate)` | `0xbf881cef` | After quota, the burn exceeds the room left. `isAggregate = false`: the SY's meter, amounts in shares. `isAggregate = true`: the chain's meter, amounts in 18-decimal USD. `account` is who was charged. |
| `BurnAccountNotSet(address redeemer)` | `0x2ed58016` | A trusted redeemer returned `address(0)` from `burnAccount()` |

## Events

```solidity
// PendleRateLimiter
event RateLimitedSet(address indexed token, bool rateLimited);
event CapacitySet(address indexed token, uint192 capacity);
event DecayWindowSet(address indexed token, uint32 burnDecayWindow, uint32 mintDecayWindow);
event NetBurnReset(address indexed token);
event BurnQuotaSet(address indexed token, address indexed account, uint256 amount);
event BurnQuotaUsed(address indexed token, address indexed account, uint256 used);
event TrustedRedeemerSet(address indexed redeemer, bool trusted);

// PendleRouter
event RequestBurnQuota(address indexed caller, address indexed token, uint256 amount, bytes optData);
```

## Trusted Redeemers

A contract that redeems SY for many users, such as a vault, is charged as itself. All of its users then share one account, and none of their quotas apply. A **trusted redeemer** fixes that: it implements `IPTrustedRedeemer.burnAccount()`, returning the user each redemption is for, and the rate limiter charges that user instead. Being trusted never bypasses the limit; it only changes whose quota a burn spends.

To become a trusted redeemer, contact the Pendle team on the [developer channels](../Overview.md#stay-connected).

## Integration Examples

:::danger Example code only
The snippets below are simplified for illustration and **are not audited**.
**Do not** use them in production or with real funds. If you adapt any example,
conduct a full review, add comprehensive tests, and obtain an independent **security audit**.
:::

### Max Redeemable Now

```solidity
function maxRedeemable(IPRateLimiter limiter, IPTokenPriceRegistry registry, address sy, address account)
    external view returns (uint256)
{
    if (!limiter.isRateLimited(sy)) return type(uint256).max;
    uint256 room = limiter.availableBurn(sy);
    uint256 price = registry.tokenPrice(sy);
    if (price != 0) {
        uint256 chainRoom = limiter.availableBurn(address(0)) * 1e18 / price;
        if (chainRoom < room) room = chainRoom;
    }
    return room + limiter.burnQuota(sy, account);
}
```

### Decoding a Revert

```typescript
import { Interface } from "ethers";

const limiter = new Interface([
  "error BurnLimitExceeded(address token, address account, uint256 requested, uint256 available, bool isAggregate)",
]);

const err = limiter.parseError(revertData);
if (err?.name === "BurnLimitExceeded") {
  const { token, account, requested, available, isAggregate } = err.args;
  // isAggregate: amounts are 18-decimal USD; otherwise SY shares
}
```

## FAQ

### Is exiting to SY rate limited?

No. Only `SY.redeem` into a token burns SY. `redeemPyToSy`, `exitPostExpToSy` and the other `*ToSy` functions are never rate limited.

### My contract calls the PendleRouter. Whose quota applies?

Your contract's. The Router charges its direct caller. To charge your users instead, see [Trusted Redeemers](#trusted-redeemers).

## Further Reading

- [Rate Limiter](/pendle-v2/ProtocolMechanics/RateLimiter): the user-facing explanation
- [Exit Limit](/pendle-v2/AppGuide/ExitLimit): requesting a higher limit in the app
- [StandardizedYield](./StandardizedYield/StandardizedYield.md): `redeem`, which the limiter meters
- [Troubleshooting](../Troubleshooting.md)

---
hide_table_of_contents: true
title: Rate Limiter
---

# Rate Limiter

The **rate limiter** protects funds on Pendle by capping abnormally large outflows within a short window. It is a catch-all defence against unforeseen protocol exploits: even if one ever hit a Pendle contract, only a limited amount could leave each hour, and the team would have time to respond.

Normal use is not expected to be affected. Only exits from Pendle into another token count, and everyday exits sit far below the limit.

## Why It Exists

Every PT, YT and LP position is backed by the underlying asset held in its [SY](./YieldTokenization/SY). If a flaw ever let someone create positions without depositing, they could redeem the real assets behind everyone else's positions. An exploit like that can complete in one transaction.

Pendle can pause a market in an emergency, and it works: during the Penpie exploit in September 2024, a pause protected around \$105M. But a pause comes after the first transaction. The rate limiter makes sure that first transaction cannot take everything, which buys the time a pause needs.

## What Counts

Only one step counts toward the limit: **leaving Pendle into a token**, for example when you:

- sell PT, YT or LP for a token such as USDC or ETH,
- redeem matured PT into a token,
- zap out of a pool into a token,
- unwrap SY into a token,
- roll over, or buy and zap, into PT, YT or LP of another asset,
- have a limit order filled that pays you in a token.

Everything else never counts: trades within the same asset, placing limit orders, minting, adding liquidity with a token, and transfers.

## The Limits

Each asset has its own hourly limit, shown in the app as the **exit limit**. Each chain has one more limit on top:

| Limit | Current size |
|---|---|
| **Per asset** | About the greater of \$1M or 10% of the asset's supply on Pendle, per hour, adjusted as supply changes |
| **Per chain** | \$25M per hour |

- **Room refills on its own.** Room used by an exit comes back gradually, up to the full amount within an hour.
- **Nothing is lost at the limit.** A transaction larger than the room left does not go through, and your position stays as it was. At most, you pay the gas of the failed transaction.

## Large Exits

Large, legitimate exits are covered:

- If you have held a large position for a long time, you already have a higher limit. You can exit in full without requesting one. That higher limit follows the holding: if the position leaves the wallet, it no longer applies.
- **Legitimate bursts of exits** are cleared automatically, usually within minutes, so the limit opens again for the next exit. Exits that look exploit-like do not get that fast clear: they wait on the hourly refill, and may be reviewed.
- **Any holder** can click **Request a higher limit** in the trade form. Requests are usually approved within a few minutes. See [Exit Limit](../AppGuide/ExitLimit) for the steps.

A holding is treated as legitimate when it came from putting matching value into Pendle, such as a mint from deposited assets, a swap, or an order fill. Positions held as collateral in money markets keep that status.

## What It Does Not Do

The rate limiter can only limit how fast funds exit into other tokens, for everyone at once. It cannot:

- freeze, seize or move anyone's funds,
- target or restrict a wallet: every wallet shares the same limits, and a higher limit only ever adds room,
- intervene in an individual wallet compromise,
- change prices, yields, fees, or the oracles money markets use to price PT.

## Rollout

Every SY gets the rate limiter through the same small change: the SY reports each deposit and exit to the rate limiter, and nothing else changes.

- **Upgradeable SYs** are upgraded in place. The address and interface stay the same, so integrations keep working.
- **SYs that cannot be upgraded** keep running unchanged until their current markets mature. From the next maturity, new markets use a new SY with the rate limiter.
- **New SYs** include it from the start.

The rate limiter contracts were audited by WatchPug in October 2026. Integrators: see the [developer docs](/pendle-v2-dev/Contracts/RateLimiter).

## FAQ

**Will the rate limiter affect me?** Normal use is not expected to be affected. The limits sit well above normal activity, and large holders and legitimate large exits are covered automatically, as described in [Large Exits](#large-exits).

**What happens if my exit is above the limit?** The trade form shows **Exit limit reached** and how much you can exit now. You can exit that much now, wait for the limit to refill within the hour, or request a higher limit. See [Exit Limit](../AppGuide/ExitLimit).

**What happens at maturity?** Redeeming matured PT works as usual. Maturity exits are legitimate exits, covered as described in [Large Exits](#large-exits).

**I hold a large position. Can I exit in full?** Yes. If you have held a large position for a long time, you already have a higher limit. Otherwise, [request a higher limit](../AppGuide/ExitLimit) from the trade form.

**What if the underlying protocol is hacked?** The rate limiter protects Pendle's own contracts. It does not remove underlying issuer or asset risk: PT and YT still follow the underlying asset. Holders with legitimate positions are not trapped either. Those exits are covered as described in [Large Exits](#large-exits), and you can always exit what fits as the limit refills.

**What about liquidations in money markets?** Liquidations themselves are unaffected. Selling seized PT into a token is subject to the exit limit like any other exit: a single redemption can usually fit under about 10% of the asset's supply on Pendle, and a larger one can be split (money markets such as Morpho already support that). Seized collateral keeps the borrower's legitimacy status, so those exits are cleared as described in [Large Exits](#large-exits). If you [loop PT](../AppGuide/PTLooping), the rate limiter does not change your health factor, the oracle, or when a position can be liquidated.

**Does it affect trading?** Rarely. Trades within the same asset, placing limit orders, minting and adding liquidity never count. Only exits from an asset into another token do, such as selling PT for USDC, including a limit-order fill that pays out in a token.

**Can Pendle use the rate limiter to freeze my funds?** No. It can only limit how fast funds exit into other tokens, for everyone at once. It cannot move funds, single out a wallet, or stop transfers and trades.

**What if Pendle's systems go offline?** The limit refills on its own every hour, on-chain, with no one involved. In the worst case, holders can still exit, together, up to the hourly limit.

**My wallet was compromised. Can the rate limiter stop the thief?** No. It cannot block or single out a wallet, and a thief's exit is treated like any other.

**Why not just pause instead?** Pausing remains Pendle's emergency stop, and the two work together. A pause needs time to trigger, while an exploit can complete in one transaction. The rate limiter makes sure there is still something left to protect when the pause lands.

**Which assets have the rate limiter?** It is rolling out SY by SY, as described in [Rollout](#rollout). The [developer docs](/pendle-v2-dev/Contracts/RateLimiter) show how to check any SY on-chain.

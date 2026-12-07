---
hide_table_of_contents: true
---

# Buyer Rewards

A **Buyer Reward** campaign pays an extra APR to wallets that **buy** PT or YT on one Pendle market. A protocol funds the campaign with one **reward token**. Each week, the campaign pays up to a **weekly cap**, and the earliest buyers fill the cap first.

One campaign covers one side: PT or YT. A market can run one PT campaign and one YT campaign at the same time.

## How It Works

1. A protocol deposits the reward budget and sets a reward APR.
2. Wallets buy PT or YT. Each buy joins a queue, in buy order.
3. Each week, the budget and the APR set a cap. The oldest buys fill the cap first.
4. Units in cap earn the reward APR. Units past the cap wait and earn nothing.
5. Budget that a week does not spend raises the cap of later weeks.
6. Buyers claim their rewards after each week ends.

## What Counts as a Buy

Only units that a wallet **bought** earn. Units that a wallet minted, or received from another wallet, do not earn.

| Action | Earns? |
|---|---|
| Buy PT or YT, by a swap or a limit-order fill | Yes |
| Mint PT + YT, then sell the YT | Yes, the PT counts as bought |
| Mint PT + YT, then sell the PT | No, minted YT never earns |
| Mint PT + YT and keep both | No |
| Receive PT or YT by a transfer from another wallet | No |
| Supply bought PT to an approved money market (Morpho, Aave, an ERC-4626 vault) or a [PT Looping](../../AppGuide/PTLooping) position | Yes, for the owner of the position |
| Provide liquidity with PT | No, PT inside an LP position does not earn |

Units bought **before** the campaign starts also earn. The queue starts at the market's launch, so an early buyer holds an early place.

## Reward APR and the Weekly Cap

An in-cap unit earns the **reward APR** `a` on its notional value, not on the price paid. One PT or one YT counts as one unit of the accounting asset: the asset that one PT redeems for at maturity.

For example, take an asset at \$1 and a 10% reward APR. 1,000 in-cap PT earn \$100 a year, paid in the reward token. The amount stays the same if the PT cost \$0.90 each.

The **weekly budget** `W` and the reward APR set the **base cap** `C₀`: the largest USD value of buys that one week's budget can pay at that APR.

```Math
C₀ = W × P_reward / ( a × 7/365 )
```

`P_reward` is the USD price of the reward token. For example, a weekly budget of 10,000 USDC at a 10% reward APR gives a base cap of about \$5.2M. Each week sets its cap with the prices at the start of the week. The protocol can set `C₀` instead of `W`, and Pendle then works out `W` at the reward token price of that day.

## The Queue

A wallet's **eligible units** are the units that count as bought under [What Counts as a Buy](#what-counts-as-a-buy). The queue holds the eligible units of all wallets as **lots**, in the order they joined.

The campaign fills the weekly cap from the front of the queue. The units under the cap are **in cap** and earn. The other units **wait** and earn nothing. One lot can have units in cap and units that wait.

![The buyer queue](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_queue.svg "Lots fill the weekly cap oldest first")

In the figure, the week's cap is \$6.29M. Alice and Bob bought first, so all their PT is in cap. Carol bought last, so part of her lot waits.

The queue changes when a wallet's eligible units change:

- **New units join at the back.** They make a new lot behind every lot in the queue. They earn only if the cap has room after the lots in front.
- **Removed units leave the wallet's oldest lots first.** This applies to any action that lowers the wallet's eligible units. The lots behind move up.

For example, a wallet buys 100 units in week 1 and 100 units in week 3, then sells 100 units. The sell removes the week-1 lot, and the week-3 lot keeps its later place. So a partial sell gives up the wallet's best place first.

## Rollover

A week that does not spend its full budget does not lose it. The unspent part goes into the **pot**, and the pot raises the cap of the weeks that are left:

```Math
cap of a week = W + pot ÷ weeks left          (in the reward token)
```

The cap never grows past `m × W`, the **cap ceiling**. The default `m` is 3.

For example, a 4-week campaign has a weekly budget of 10,000 USDC. Weeks 0 and 1 spend less than their caps, so the pot grows to 8,000 USDC. Weeks 2 and 3 get a cap of 14,000 USDC, and buyers fill both. The campaign spends 4,000 + 8,000 + 14,000 + 14,000 = 40,000 USDC: the full deposit.

![Rollover raises the cap](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_rollover.svg "Unspent budget raises the cap of later weeks")

## How Rewards Are Paid

The campaign pays once a week, in the reward token. After each week ends, its rewards go into Pendle's standard Merkle distribution.

Buyers claim them from the [Pendle Dashboard](https://app.pendle.finance/trade/dashboard/overview), together with their other yield and rewards. The [Claim](../../AppGuide/Claim) guide shows the steps. A buyer does not need to claim each week: unclaimed rewards add up.

## How Rewards Appear in the App

The app adds the reward APR to the APY of the side that the campaign covers:

- **PT campaign.** An extra APY beside the PT Fixed APY.
- **YT campaign.** An extra APY beside the YT Long Yield APY. The Underlying APY chart for YT also includes it.

The app shows the APR of in-cap units. Units past the cap earn nothing until they move into the cap.

## For Protocols

- **Deposit.** Deposit the full budget: `W` × the number of weeks. Rewards start when the deposit is complete.
- **Leftover.** Budget that no week spends comes back as leftover. Withdraw it after the last week is paid.
- **One campaign per side.** A market runs at most one PT campaign and one YT campaign at a time.
- **No overlap with DIC.** A market with a [DIC](./DynamicIncentives) campaign, also a draft or a paused one, cannot get a new Buyer Reward campaign until the DIC campaign ends.
- **End date.** The campaign ends at or before the market's maturity.

## Parameters at a Glance

| Parameter | Meaning |
|---|---|
| **Side** | PT or YT. |
| **Reward token** | The token the protocol deposits and buyers receive. |
| **Reward APR (`a`)** | The APR on the notional value of in-cap units. |
| **Weekly budget (`W`)** | What one week can pay, in the reward token. |
| **Base cap (`C₀`)** | The USD value of buys that `W` pays at APR `a` for one week. |
| **Cap ceiling (`m`)** | The cap never passes `m × W`. Default 3. |
| **Deposit** | `W` × the number of weeks. |
| **Leftover** | Budget that no week spends, withdrawable after the last week is paid. |

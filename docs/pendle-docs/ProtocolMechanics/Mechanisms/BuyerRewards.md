---
hide_table_of_contents: true
---

# Buyer Rewards

A **Buyer Reward** campaign pays an extra APR to the people who **buy** PT, or YT, on one Pendle market. A protocol funds it with one **reward token**. The campaign pays a fixed reward APR on the notional of the units bought, up to a **weekly cap**. Buyers fill the cap in the order they bought, so the earliest buyers are paid first. Rewards accrue every hour and are paid through Pendle's standard Merkle distribution.

One campaign covers one side: PT or YT. A market can run one PT campaign and one YT campaign at the same time.

## What Counts as a Buy

Only units that a wallet **bought** earn. Units that a wallet minted, or received from another wallet, do not earn.

| Action | Earns? | Note |
|---|---|---|
| Buy PT or YT on the market, through the router, or through a limit-order fill | Yes | |
| Mint PT + YT, then sell the YT | Yes | The PT counts as bought |
| Supply bought PT as collateral to an approved money market (Morpho, Aave, an ERC-4626 vault) or a [PT Looping](../../AppGuide/PTLooping) position | Yes | Earns for the owner of the position |
| Mint PT + YT, then sell the PT | No | Minted YT never earns |
| Mint PT + YT and keep both | No | |
| Receive PT or YT by a plain transfer from another wallet | No | |
| Provide liquidity with PT | No | PT inside an LP position does not earn |
| Hold from an address that cannot claim from the Merkle distributor | No | Its place goes to the next buyer |

Units bought **before** the campaign starts also earn. The queue starts at the market's launch, so an early buyer holds an early place.

## The Weekly Cap

The campaign has a fixed **weekly budget** `W`, paid in the reward token, and a fixed **reward APR** `a`. Together they set the **base cap**: the largest notional value of buys the budget can pay at that APR for one week.

```Math
Δt          = 7 / 365                                     (one week, in years)
base cap C₀ = W × P_reward / ( a × Δt )                   (in USD)
cap units   = cap (USD) / P_asset
```

- `P_reward` is the USD price of the reward token.
- `P_asset` is the USD price of the market's accounting asset: the asset that one PT redeems for at maturity.

Both prices are pinned at the start of each week. The cap, in units, stays fixed for that week.

The protocol can set `C₀` instead of `W`. Then `W = C₀ × a × Δt / P_reward`, at the reward price on that day.

## The Queue

Each buy makes a **lot**: the units bought, stamped with the block and the transaction that bought them. Every hour, the campaign fills the cap with the live lots, oldest first. The units that fit under the cap are **in cap** and earn. The rest of the units **wait** in the queue and earn nothing for that hour. One lot can have units in cap and units that wait.

![The buyer queue](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_queue.svg "Lots fill the weekly cap oldest first")

The figure shows week 1 of the worked example below. Carol bought last, so part of her lot waits.

- **A new buy queues at the back.** It earns only when the units in front of it fit under the cap.
- **A sell takes the oldest lots first.** A partial sell costs the wallet the place it held longest. The lots behind it move up.
- **Units that leave the queue lose their place.** PT that goes into an LP position leaves the queue. When a wallet removes liquidity and receives PT, that PT queues again at the back.
- **The queue moves every hour.** When a buyer in front sells, the next lots move into the cap in the same hour.

## The Reward Rate

An in-cap unit earns this each hour:

```Math
reward per unit per hour = ( a / 8,760 ) × P_asset / P_reward      (in reward tokens)
```

8,760 is the number of hours in a year, so `a / 8,760` is the APR for one hour.

The APR applies to the **notional** of the unit, valued at the accounting asset price, not to the price paid. One PT or one YT counts as one unit of the accounting asset.

- **PT.** The notional is close to the price paid, so the reward APR adds to the fixed APY.
- **YT.** The notional is much larger than the YT price. For example, a 10% reward APR on a YT that trades at 0.05 of its asset pays 10% of the asset value per year. That is 200% per year on the price paid.

## Rollover and the Pot

A week that does not spend its full budget does not lose it. The unspent part goes into the **pot**. The pot is spread evenly over the weeks that are left, and it raises the cap of each of them.

```Math
pot₀        = 0
potₖ₊₁      = max( potₖ + W − spentₖ , 0 )
capₖ (USD)  = min( C₀ + potₖ × P_reward / ( a × Lₖ × Δt ) ,  m × C₀ )
```

- `k` is the week number. The first week is week 0.
- `potₖ` is the unspent budget at the start of week `k`, in the reward token.
- `spentₖ` is what week `k` paid to buyers, in the reward token.
- `Lₖ` is the number of weeks left, including week `k`.
- `m` is the **cap ceiling**. The cap never grows past `m × C₀`. The default is 3.

![Rollover raises the cap](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_rollover.svg "Unspent budget raises the cap of later weeks")

The figure shows the worked example below. Each later week spends the weekly budget plus its share of the pot, so the campaign spends the full deposit.

The cap does not fall below `C₀` in reward-token terms. In USD, the cap follows the reward token price, because each week pins a new price.

A campaign that lasts one week has no later week to spread the pot over. Its unspent budget goes back to the protocol as leftover.

## Campaign Weeks and Funding

- **Weeks.** Weeks follow Pendle's epochs, from Thursday 00:00 UTC to the next Thursday 00:00 UTC. The first week opens at the campaign start, and the last week closes at the campaign end. A partial week has the full weekly budget, but it pays for fewer hours.
- **Deposit.** The protocol deposits `W` × the number of weeks.
- **Start of accrual.** Accrual starts at the campaign start, or at the first full hour after the deposit is complete, whichever is later. A week that passes before the deposit is complete keeps its budget in the pot.
- **Leftover.** The leftover is the deposit minus what the campaign paid. The protocol can withdraw it after every week is final and paid.

## How Rewards Are Distributed

1. Every hour, the campaign fills the cap and adds each in-cap wallet's reward to that week's total.
2. A week becomes **final** when every hour of it is filled.
3. Each final week goes into Pendle's standard Merkle distribution, and buyers claim it like any other Pendle reward.

Rewards go to the **economic owner** of the units. PT supplied as collateral to an approved money market or a PT Looping position still earns for the wallet that owns the position.

## How Rewards Appear in the App

- **PT campaign.** The app shows the reward APR as an extra APY beside the PT Fixed APY.
- **YT campaign.** The app shows the reward APR as an extra APY beside the YT Long Yield APY. The market's Underlying APY chart for YT includes it.

The app shows the full reward APR. A buy earns it only for the hours its units are in cap.

## Rules at Creation

- The campaign start and end are on the hour. The end is at or before the market's maturity.
- The reward APR is more than 0% and at most 100%.
- The cap ceiling, if set, is at least 1.
- The campaign pays exactly one reward token.
- A market runs at most one Buyer Reward campaign per side at a time. A campaign can start at the moment the previous one ends.
- A market with a [DIC](./DynamicIncentives) campaign cannot get a new Buyer Reward campaign until the DIC campaign ends. A draft or a paused DIC campaign also blocks it.

## Worked Example

*A 4-week PT campaign. The reward token is USDC at \$1. The accounting asset is at \$1.*

- Weekly budget `W` = 10,000 USDC. Total deposit = 40,000 USDC.
- Reward APR `a` = 10%. Cap ceiling `m` = 3.
- Base cap: `C₀ = 10,000 × 1 / ( 10% × 7/365 ) = $5,214,286`. The cap can never pass `3 × C₀ = $15,642,857`.

**Week 0 (4 weeks left, pot 0).** Alice holds 2M PT, which she bought before the start. The cap is \$5.21M, so all of Alice's PT is in cap.

- Alice earns `2,000,000 × 10% × 7/365 = 3,835.6 USDC`.
- The week spends 3,835.6 of its 10,000 USDC. The pot becomes `10,000 − 3,835.6 = 6,164.4 USDC`.

**Week 1 (3 weeks left, pot 6,164.4).** At the start of the week, Bob buys 3M PT, and then Carol buys 3M PT. The pot raises the cap:

- `cap₁ = 5,214,286 + 6,164.4 / ( 10% × 3 × 7/365 ) = $6,285,714`.
- The queue holds 8M PT. Alice (2M) and Bob (3M) are in front, so both are fully in cap.
- Carol has 1,285,714 PT in cap. Her other 1,714,286 PT waits.
- Alice earns 3,835.6, Bob earns 5,753.4 and Carol earns 2,465.8. The week spends **12,054.8 USDC**: the weekly budget plus one third of the pot.

**Week 2 (2 weeks left, pot 4,109.6).** Alice sells 1M PT. The sell takes her oldest lot, and Carol's waiting PT moves up by 1M. The cap stays \$6.29M, and the week spends 12,054.8 USDC.

**Week 3 (1 week left, pot 2,054.8).** The last week takes the rest of the pot. The cap stays \$6.29M, and the week spends 12,054.8 USDC.

The campaign pays `3,835.6 + 3 × 12,054.8 = 40,000 USDC`: the **full deposit**, with no leftover. If fewer buyers had held PT in week 3, the unspent part would go back to the protocol as leftover.

## Parameters at a Glance

| Parameter | Meaning |
|---|---|
| **Side** | PT or YT: the units the campaign pays. |
| **Reward token** | The token the protocol deposits and the buyers receive. |
| **Reward APR (`a`)** | The APR on the notional of in-cap units. |
| **Weekly budget (`W`)** | What one week can spend, in the reward token. |
| **Base cap (`C₀`)** | The USD notional value of buys that `W` pays at APR `a` for one week. |
| **Cap ceiling (`m`)** | The cap never passes `m × C₀`. Default 3. |
| **Pot** | The unspent budget of past weeks, spread over the weeks left. |
| **Start / end** | On the hour. The end is at or before maturity. |
| **Deposit** | `W` × the number of weeks. |
| **Leftover** | Deposit minus paid rewards, withdrawable after every week is final and paid. |

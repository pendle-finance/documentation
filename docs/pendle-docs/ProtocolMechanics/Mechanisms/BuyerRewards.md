---
hide_table_of_contents: true
---

# Buyer Rewards

A **Buyer Reward** campaign pays an extra APR to wallets that **buy** PT or YT on one Pendle market. A protocol funds the campaign with one **reward token**. Each week, the campaign pays up to a **weekly cap**, and the earliest buys fill the cap first.

One campaign covers one side: PT or YT. A market can run one PT campaign and one YT campaign at the same time.

## How It Works

1. A protocol deposits the reward budget and sets a reward APR.
2. Wallets buy PT or YT. Each buy joins a queue, in buy order.
3. Each week, the budget and the APR set a cap. The oldest buys fill the cap first.
4. Units in cap earn the reward APR. Units past the cap wait and earn nothing.
5. Budget that a week does not spend raises the cap of later weeks. In an [auto-extend](#auto-extend) campaign, it pays for more weeks.
6. Buyers claim their rewards after each week ends.

## What Counts as a Buy

Only units that a wallet **bought** earn. Units that a wallet minted, or received from another wallet, do not earn.

| Action | Earns? |
|---|---|
| Buy PT or YT in any form | Yes |
| Mint PT + YT, then sell the YT | Yes, the PT counts as bought |
| Mint PT + YT and keep both | No |
| Provide liquidity with PT | No, PT inside an LP position does not earn |

Units bought **before** the campaign starts also earn. The queue starts at the market's launch, so an early buyer holds an early place.

## Cap, Queue and Rollover

An in-cap unit earns the **reward APR** `a` on its notional value, not on the price paid: one PT or YT counts as one unit of the accounting asset, the asset that one PT redeems for at maturity.

**Weekly cap.** The **weekly budget** `W` and `a` set the **base cap** `C₀`: the USD value of buys that one week can pay. `P_reward` is the reward token's USD price at the start of the week.

```Math
C₀ = W × P_reward / ( a × 7/365 )
```

The protocol can set `C₀` instead of `W`, and Pendle then works out `W` at the reward token price on the day the campaign is created.

**Queue.** The [eligible units](#what-counts-as-a-buy) of all wallets sit in one queue as **lots**, in buy order. The cap fills from the front: those units earn, the rest wait and earn nothing. New units join at the back. Removed units leave the wallet's oldest lots first, so a partial sell gives up its best place.

**Rollover.** In a fixed campaign, budget that a week does not spend goes into a **pot**. The pot raises the cap of the weeks left, up to the **cap ceiling** `m × W` (default `m` = 3):

```Math
cap of a week = W + pot ÷ weeks left          (in the reward token)
```

### Example

A PT campaign pays `W` = 3,000 USDC a week for 5 weeks, so the protocol deposits 15,000 USDC. Its base cap `C₀` is \$5M, so 1M in-cap PT earns 600 USDC a week: an `a` of about 3.13%, with the asset at \$1. Each action happens at the start of its week, and both figures count budget as the USD of PT it pays for.

![The queue, week by week](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_queue.svg "Lots fill the cap oldest first, week by week")

- **Weeks 1–3: under the cap.** Alice's PT from before the start counts, and so does Bob's: he minted PT + YT and sold the YT. Carol's transfer to Dave lowers Carol's lot, and Dave's PT does not join. Each week's unused cap goes to the pot and raises the cap of the weeks left: \$6M, then \$7M, then \$8M.
- **Week 4: the cap fills.** Alice's and Erin's new lots join at the back, so 2M of Erin's lot waits.
- **Week 5.** Alice's sale takes her oldest lot, at the front, and Bob's PT in the LP leaves his lot. The lots behind move up, so Erin moves fully into the cap. The campaign has now paid out the full deposit.

![Rollover raises the cap](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_rollover.svg "Unused budget raises the cap of later weeks")

## Auto-extend

A protocol can create a campaign with **auto-extend** on. The campaign then runs past its picked end date, one week at a time, while its deposit lasts.

**Picked weeks.** The protocol picks a start and an end date, as for a fixed campaign. The picked weeks set the minimum deposit.

**Extension.** In the last day before the end date, Pendle moves the end date one week later. If maturity comes first, the end date moves to maturity. Pendle adds a week only when some deposit is left. It adds no week when another Buyer Reward campaign on the same side overlaps it, or when the market has a [DIC](./DynamicIncentives) campaign.

**Weekly budget.** An auto-extend week pays up to `W`. When the deposit left is below `W`, the week pays only the deposit left, and its cap uses that budget in place of `W`:

```Math
cap of a week = budget × P_reward / ( a × 7/365 )
```

**No rollover.** An auto-extend campaign has no pot and no cap ceiling. Budget that a week does not spend stays in the deposit and pays for later weeks.

**End.** The campaign ends at the market's maturity, when the deposit runs out, or when the protocol turns auto-extend off. The app shows only the end date that the deposit covers.

**Turn off and on.** The protocol turns auto-extend off or on from its campaign page in the Pendle Portal. When it is off, the campaign runs to its current end date. A turn-off after Pendle adds a week keeps that week. The switch works once the deposit is complete, and locks 1 hour before the current end date. Pendle refuses a turn-on in three cases:

- The campaign already ends at the market's maturity.
- No deposit is left for another week.
- Another Buyer Reward campaign on the same side overlaps the next week.

### Auto-extend example

Take the PT campaign of the [example](#example) above, with auto-extend on. The protocol picks 2 weeks and deposits 7,500 USDC. The market matures in 10 weeks, and 1M in-cap PT still earns 600 USDC a week.

- **Week 1: under the cap.** 3.5M PT is in cap, so the week pays 2,100 USDC.
- **Week 2: the cap fills.** 5M PT is in cap, so the week pays the full 3,000 USDC. In the last day of week 2, Pendle adds week 3.
- **Week 3: a smaller cap.** Only 2,400 USDC of the deposit is left, so the cap is \$4M. 4M PT earns, and the week pays 2,400 USDC.
- **After week 3: the deposit runs out.** Week 4 gets no budget and never opens, so the campaign ends after week 3.

The three weeks pay 2,100 + 3,000 + 2,400 = 7,500 USDC: the full deposit.

## How Rewards Are Paid

The campaign pays once a week, in the reward token. After each week ends, its rewards go into Pendle's standard Merkle distribution.

Buyers claim them from the [Pendle Dashboard](https://app.pendle.finance/trade/dashboard/overview), together with their other yield and rewards. The [Claim](../../AppGuide/Claim) guide shows the steps. A buyer does not need to claim each week: unclaimed rewards add up.

## How Rewards Appear in the App

The app adds the reward APR to the APY of the side that the campaign covers:

- **PT campaign.** An extra APY beside the PT Fixed APY.
- **YT campaign.** An extra APY beside the YT Long Yield APY. The Underlying APY chart for YT also includes it.

The app shows the APR of in-cap units. Units past the cap earn nothing until they move into the cap.

## For Protocols

- **Deposit.** Deposit the full budget: `W` × the number of weeks. Rewards start when the deposit is complete. With [auto-extend](#auto-extend), this is the minimum: the protocol can set a larger total at creation, up to `W` × the weeks to maturity.
- **Leftover.** Budget that no week spends stays in the campaign. Withdraw it after the campaign ends and its last week is paid.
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
| **Cap ceiling (`m`)** | The cap never passes `m × W`. Default 3. Not used with auto-extend. |
| **Auto-extend** | On or off. When on, the campaign adds one week at a time after its end date, while the deposit lasts. |

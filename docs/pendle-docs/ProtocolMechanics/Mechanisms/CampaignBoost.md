---
hide_table_of_contents: true
---

# Campaign Boost

A **Campaign Boost** is an extra reward that a protocol funds on one Pendle market, paid in one **reward token** that it deposits. Protocols create one in the Pendle Portal, and the Pendle app shows it beside the APY it boosts. Pendle also [matches](./Incentives#co-incentives) every Campaign Boost with PENDLE.

Three choices set a campaign:

| Choice | Options |
|---|---|
| **What earns** | PT, YT or LP |
| **Who earns** | [Buyers only](#buyers-only), or [all holders](#all-holders). On LP, every LP holder earns. |
| **How the APR behaves** | [Variable, Capped or Fixed](#rate-modes). LP takes Variable only. |

## How It Works

1. A protocol picks the three choices, a weekly budget, and for Capped or Fixed a reward APR. It deposits the budget.
2. Eligible units earn every hour, at the APR their rate mode gives. The week starts on Thursday 00:00 UTC.
3. Budget that a week does not spend raises the budget of later weeks. In an [auto-extend](#auto-extend) campaign, it pays for more weeks.
4. Earners claim their rewards after each week ends.

## Who Earns

### Buyers only

Only units that a wallet **bought** earn. Units that a wallet minted, or received from another wallet, do not earn. Minting is free and carries no risk, so paying minters adds no new liquidity and dilutes the wallets that bought.

| Action | Earns? |
|---|---|
| Buy PT or YT in any form | Yes |
| Mint PT + YT, then sell the YT | Yes, the PT counts as bought |
| Supply bought PT to a whitelisted money market | Yes |
| Mint PT + YT and keep both | No |
| Provide liquidity with PT | No, PT inside an LP position does not earn |

Units bought **before** the campaign starts also earn. The record of buys starts at the market's launch, so on a [Fixed](#fixed-the-queue) campaign an early buyer holds an early place.

### All holders

Every unit held earns, minted and received units included.

| Position | Earns? |
|---|---|
| PT in a wallet, minted PT included | Yes |
| PT supplied to a whitelisted money market | Yes |
| PT inside an LP position | No |
| YT in a wallet, minted YT included (also from the keep-YT zap) | Yes |
| LP, on an LP campaign | Yes |

## Rate Modes

Each mode turns the week's budget `B` into an APR on the eligible units. The APR is on notional value, not on the price paid: one PT or YT counts as one unit of the accounting asset, the asset that one PT redeems for at maturity. On an LP campaign, the APR is on the value of the LP.

| Mode | APR of an eligible unit | When more units join |
|---|---|---|
| **Variable** | `B` shared by all eligible units | The APR drops for everyone. Nothing waits. |
| **Capped** | The APR ceiling `a`, while `B` covers it | Past the cap, the APR drops for everyone. Nothing waits. |
| **Fixed** | The reward APR `a`, inside the cap | Past the cap, the newest units wait and earn nothing. |

```Math
Variable:   APR = B × P_reward / ( eligible value × 7/365 )
Capped:     APR = min( a , Variable APR )
Fixed:      APR = a on the units in cap, 0 on the rest
```

`P_reward` is the reward token's USD price, and the eligible value prices each unit at the accounting asset's USD price. Both prices are set at the start of the week, and every hour of the week pays at them. Each hour pays up to 1/168 of `B`, shared by the units eligible in that hour, so a Variable or Capped APR moves hour by hour.

**Cap.** On Capped and Fixed, the **cap** is the eligible value at which `B` pays exactly `a`. With `B` = `W`, the weekly budget, it is the **base cap** `C₀`:

```Math
C₀ = W × P_reward / ( a × 7/365 )
```

The protocol can set `C₀` instead of `W`, and Pendle then works out `W` at the reward token price on the day the campaign is created.

### Rollover

Budget that a week does not spend goes into a **pot**. The pot raises the budget of the weeks left:

```Math
B = W + pot ÷ weeks left          (in the reward token)
```

On Capped and Fixed, `B` never passes the **cap ceiling** `m × W` (default `m` = 3), and a larger `B` raises the cap. A Variable campaign spends all of `B` whenever any unit is eligible, so only hours with no eligible unit add to its pot. An [auto-extend](#auto-extend) campaign has no pot.

### The Example Campaign

A PT campaign for buyers only pays `W` = 3,000 USDC a week for 5 weeks, so the protocol deposits 15,000 USDC. On Capped and Fixed, the reward APR `a` is about 3.13%, so the base cap `C₀` is \$5M, and 1M PT that earns `a` gets 600 USDC a week. The asset is at \$1, and each action happens at the start of its week:

| Week | What happens | Eligible PT |
|---|---|---|
| 1 | Alice holds 1M PT from before the start. | 1M |
| 2 | Bob mints 2M PT + YT and sells the YT, so his PT counts as bought. | 3M |
| 3 | Carol buys 3M and sends 1M to Dave. Carol keeps 2M, and Dave's PT does not join. | 5M |
| 4 | Alice buys 2M more, and Erin buys 3M. | 10M |
| 5 | Alice sells 1M, and Bob puts 1M into an LP. | 8M |

Each mode runs the same five weeks differently:

| Week | Eligible PT | Variable | Capped | Fixed |
|---|---|---|---|---|
| 1 | 1M | 15.64% | 3.13% | 3.13% |
| 2 | 3M | 5.21% | 3.13% | 3.13% |
| 3 | 5M | 3.13% | 3.13% | 3.13% |
| 4 | 10M | 1.56% | 2.50% | 3.13% on 8M, 0% on Erin's last 2M |
| 5 | 8M | 1.96% | 3.13% | 3.13% |
| **Paid** | | 15,000 USDC | 15,000 USDC | 15,000 USDC |

### Variable Example

Every week pays the full 3,000 USDC, shared by all the eligible PT, so the APR follows how much PT earns.

![Variable, week by week](/pendle-docs/imgs/ProtocolMechanics/campaign_boost_variable.svg "Every week pays 3,000 USDC, shared by all eligible PT")

- **Weeks 1–2: few earners, a high APR.** Alice alone earns the week's 3,000 USDC in week 1: 15.64%. Bob's 2M joins in week 2, and the APR falls to 5.21%.
- **Week 3.** 5M PT earns 3.13%: the base cap is the eligible value at which `W` pays `a`.
- **Week 4: nobody waits.** 10M PT shares the budget at 1.56%, and Erin's whole 3M earns.
- **Week 5.** Alice's sale and Bob's LP leave 8M PT, at 1.96%.

Some PT is eligible in every hour, so nothing goes to the pot.

### Capped Example

Up to the cap, every eligible PT earns the 3.13% ceiling. Past it, everyone earns less, and nobody waits.

![Capped, week by week](/pendle-docs/imgs/ProtocolMechanics/campaign_boost_capped.svg "Past the cap, every eligible PT earns less")

- **Weeks 1–3: under the cap.** All the eligible PT earns 3.13%. Each week's unused budget goes to the pot and raises the cap of the weeks left: \$6M, then \$7M, then \$8M.
- **Week 4: past the cap.** 10M PT shares a budget that pays 3.13% on \$8M, so all of it earns 3.13% × 8M ÷ 10M = 2.50%. Erin's whole 3M earns, at 2.50%.
- **Week 5.** Alice's sale and Bob's LP leave 8M PT, back under the cap: 3.13%. The campaign has now paid out the full deposit.

Capped and Fixed fill the same pot in this example. The figure counts budget as the USD of PT it pays for:

![Rollover raises the cap](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_rollover.svg "Unused budget raises the cap of later weeks")

### Fixed: the Queue

On a Fixed campaign, the eligible units of all wallets sit in one queue as **lots**, in the order they arrived: buys on a buyers-only campaign, and buys, mints and transfers in on an all-holders campaign. The cap fills from the front: those units earn, the rest wait and earn nothing. New units join at the back. Removed units leave the wallet's oldest lots first, so a partial sell gives up its best place.

In the [example campaign](#the-example-campaign), 1M in-cap PT earns 600 USDC a week.

![The queue, week by week](/pendle-docs/imgs/ProtocolMechanics/buyer_rewards_queue.svg "Lots fill the cap oldest first, week by week")

- **Weeks 1–3: under the cap.** Alice's PT from before the start counts, and so does Bob's: he minted PT + YT and sold the YT. Carol's transfer to Dave lowers Carol's lot, and Dave's PT does not join. Each week's unused cap goes to the pot and raises the cap of the weeks left: \$6M, then \$7M, then \$8M.
- **Week 4: the cap fills.** Alice's and Erin's new lots join at the back, so 2M of Erin's lot waits.
- **Week 5.** Alice's sale takes her oldest lot, at the front, and Bob's PT in the LP leaves his lot. The lots behind move up, so Erin moves fully into the cap. The campaign has now paid out the full deposit.

## Auto-extend

A protocol can create a PT or YT campaign with **auto-extend** on. The campaign then runs past its picked end date, one week at a time, while its deposit lasts. LP campaigns and Variable all-holder YT campaigns pay a set total between their dates, so auto-extend and the cap ceiling do not apply to them.

**Picked weeks.** The protocol picks a start and an end date, as for any campaign. The picked weeks set the minimum deposit.

**Extension.** In the last day before the end date, Pendle moves the end date one week later. If maturity comes first, the end date moves to maturity. Pendle adds a week only when some deposit is left. It adds no week when another campaign of the same kind (the same side, and the same who-earns) overlaps it, or when the market has a Dynamic Incentive campaign.

**Weekly budget.** An auto-extend week pays up to `W`. When the deposit left is below `W`, the week pays only the deposit left. On Capped and Fixed, its cap uses that budget in place of `W`:

```Math
cap of a week = budget × P_reward / ( a × 7/365 )
```

**No rollover.** An auto-extend campaign has no pot and no cap ceiling. Budget that a week does not spend stays in the deposit and pays for later weeks.

**End.** The campaign ends at the market's maturity, when the deposit runs out, or when the protocol turns auto-extend off. The app shows only the end date that the deposit covers.

**Turn off and on.** The protocol turns auto-extend off or on from its campaign page in the Pendle Portal. When it is off, the campaign runs to its current end date. A turn-off after Pendle adds a week keeps that week. The switch works once the deposit is complete, and locks 1 hour before the current end date. Pendle refuses a turn-on in three cases:

- The campaign already ends at the market's maturity.
- No deposit is left for another week.
- Another campaign of the same kind overlaps the next week.

### Auto-extend example

Take the Fixed version of the [example campaign](#the-example-campaign), with auto-extend on. The protocol picks 2 weeks and deposits 7,500 USDC. The market matures in 10 weeks, and 1M in-cap PT still earns 600 USDC a week.

- **Week 1: under the cap.** 3.5M PT is in cap, so the week pays 2,100 USDC.
- **Week 2: the cap fills.** 5M PT is in cap, so the week pays the full 3,000 USDC. In the last day of week 2, Pendle adds week 3.
- **Week 3: a smaller cap.** Only 2,400 USDC of the deposit is left, so the cap is \$4M. 4M PT earns, and the week pays 2,400 USDC.
- **After week 3: the deposit runs out.** Week 4 gets no budget and never opens, so the campaign ends after week 3.

The three weeks pay 2,100 + 3,000 + 2,400 = 7,500 USDC: the full deposit.

## How Rewards Are Paid

A PT or YT campaign accrues every hour and pays once a week, in the reward token. An LP campaign and a Variable all-holder YT campaign pay per Thursday-to-Thursday window, in proportion to what each wallet held over the window. Either way, the rewards go into Pendle's standard Merkle distribution.

On an all-holder YT campaign, Pendle takes its YT [fee](./Fees) from the rewards, as it does on every reward that YT earns. A buyers-only campaign pays no fee.

Earners claim from the [Pendle Dashboard](https://app.pendle.finance/trade/dashboard/overview), together with their other yield and rewards. The [Claim](../../AppGuide/Claim) guide shows the steps. Nobody needs to claim each week: unclaimed rewards add up.

## How Rewards Appear in the App

The app adds the campaign's APR to the APY of the side it covers:

- **PT campaign.** An extra APY beside the PT Fixed APY.
- **YT campaign.** An extra APY beside the YT Long Yield APY. The Underlying APY chart for YT also includes it.

On Variable and Capped, the APR shown is what the last hour paid, updated hourly. On Fixed, it is the reward APR of in-cap units.

## For Protocols

- **Deposit.** Deposit the full budget: `W` × the number of weeks. Rewards start when the deposit is complete. With [auto-extend](#auto-extend), this is the minimum: the protocol can set a larger total at creation, up to `W` × the weeks to maturity.
- **Leftover.** Budget that no week spends stays in the campaign. Withdraw it after the campaign ends and its last week is paid.
- **One campaign of each kind.** A market runs at most one campaign at a time for each side and who-earns: for example, one PT buyers-only campaign and one PT all-holders campaign.
- **PENDLE match.** Every campaign counts as an External Incentive Campaign for the [co-incentive](./Incentives#co-incentives) match.
- **Dynamic Incentives.** Dynamic Incentive campaigns take no new campaigns. One that is already live runs to maturity. A market with a Dynamic Incentive campaign, also a draft or a paused one, cannot get a new PT or YT campaign until it ends.
- **End date.** The campaign ends at or before the market's maturity.

## Parameters at a Glance

| Parameter | Meaning |
|---|---|
| **What earns** | PT, YT or LP. |
| **Who earns** | Buyers only, or all holders. LP: every LP holder. |
| **Rate mode** | Variable, Capped or Fixed. LP: Variable only. |
| **Reward token** | The token the protocol deposits and earners receive. |
| **Reward APR (`a`)** | Fixed: the APR of in-cap units. Capped: the APR ceiling. Not used on Variable. |
| **Weekly budget (`W`)** | What one week can pay, in the reward token. |
| **Base cap (`C₀`)** | Capped and Fixed: the eligible value that `W` pays at APR `a` for one week. |
| **Cap ceiling (`m`)** | Capped and Fixed: a week's budget never passes `m × W`. Default 3. Not used with auto-extend. |
| **Auto-extend** | PT and YT campaigns: on or off. When on, the campaign adds one week at a time after its end date, while the deposit lasts. |

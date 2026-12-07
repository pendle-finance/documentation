---
hide_table_of_contents: true
---

# Exit Limit

Assets with the [rate limiter](../ProtocolMechanics/RateLimiter) have an hourly **exit limit**: a cap on how fast funds can leave Pendle into other tokens, as a catch-all defence against exploits. Most users never see it. If an exit is larger than the limit allows right now, the trade form tells you, and you can exit part now or request a higher limit.

## Where You May See It

Any form that takes funds out of an asset into another token can reach the limit:

- selling PT or YT for a token,
- zapping out of a pool, or closing positions, into a token,
- redeeming matured PT,
- unwrapping SY,
- rolling over into, or buying and zapping in with, PT, YT or LP of another asset.

Trades within the same asset, minting and adding liquidity with a token never reach it.

## When You Reach the Limit

The form shows **Exit limit reached** and how much you can exit now. You can:

- **Exit part now.** Click **Use** to set the amount that fits. It is shown when part of your exit fits.
- **Wait.** The limit refills on its own, fully within an hour. An exit larger than the full limit needs a higher limit, or several smaller exits.
- **Request a higher limit**, as below.

<figure><img src="/pendle-docs/imgs/AppGuide/exit-limit/limit-reached.png" alt="Selling PT above the exit limit" width="360" /><figcaption><p>Selling PT above the exit limit</p></figcaption></figure>

## Requesting a Higher Limit

1. Click **Request a higher limit**. The form shows the amount to request: your exit, plus 1% in case the price moves.
2. Choose how to send the request:
   - **Sign a message** (default). Free: no gas, one signature in your wallet.
   - **Send a transaction.** Costs gas. Use this for a Safe, or if you want an on-chain record.

   <figure><img src="/pendle-docs/imgs/AppGuide/exit-limit/request-form.png" alt="Requesting a higher limit" width="360" /><figcaption><p>Requesting a higher limit</p></figcaption></figure>

3. Click **Sign request** or **Send transaction**.
4. The form shows **Request sent** with the time, and the button shows **In review**. Requests are usually approved within a few minutes. You can leave the page: the app notifies you with **Higher limit approved** and a **Go to trade** link. The notification shows in the browser you sent the request from.

   <figure><img src="/pendle-docs/imgs/AppGuide/exit-limit/in-review.png" alt="A request in review" width="360" /><figcaption><p>A request in review</p></figcaption></figure>

5. Once approved, the form shows **Higher limit approved** and how much you can now exit. Make your exit as usual.

   <figure><img src="/pendle-docs/imgs/AppGuide/exit-limit/approved.png" alt="Higher limit approved" width="360" /><figcaption><p>Higher limit approved</p></figcaption></figure>

A higher limit applies to the wallet that requested it. Any exit you make from that asset in the Pendle app after approval uses it, even a small one. An unused higher limit expires after a few hours.

## If It Takes Longer

If a request is still in review after about 15 minutes, the form shows **Taking longer than usual**. You can click **Use** to exit what fits now, as the limit also refills over time, or **Contact support** to open the support tab of the [in-app chat](./InAppChat).

<figure><img src="/pendle-docs/imgs/AppGuide/exit-limit/taking-longer.png" alt="A request taking longer than usual" width="360" /><figcaption><p>A request taking longer than usual</p></figcaption></figure>

## If It Is Not Approved

If a request is not approved, the form shows **Exit limit reached** again, and you can exit part now, wait for the limit to refill, request again later, or contact support.

## Large Holders

Long-term large holders get a higher limit automatically, so they can exit in full without asking.

## Stay safe

- Request a higher limit only from the trade form in the Pendle app.
- A request never moves funds and never asks for a token approval.
- The Pendle team never asks for your private key or your seed phrase.

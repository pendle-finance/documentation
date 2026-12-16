# Bridging Pendle (PENDLE) Tokens

PENDLE is native to Ethereum. On every other chain, PENDLE is a bridged token. Each chain uses one of two bridge types:

- **Canonical bridge**: the chain's own bridge (or Wormhole for BNB Chain). Use it only between Ethereum and that chain.
- **LayerZero OFT**: one PENDLE token on many chains, connected through LayerZero. You can move it between Ethereum and any OFT chain, and directly from one OFT chain to another.

:::warning
A bridge accepts only the PENDLE token that it issued. Always check the PENDLE address in the table below before you bridge. If you send PENDLE to a bridge that did not issue it, the transfer can fail or you can get a token with no liquidity.
:::

## Supported Chains

| Chain | PENDLE address | Bridge type | Bridge |
|-------|----------------|-------------|--------|
| Ethereum (native) | `0x808507121B80c02388fAd14726482e061B8da827` | — | — |
| Arbitrum | `0x0c880f6761F1af8d9Aa9C466984b80DAb9a8c9e8` | Canonical | [Arbitrum Bridge](https://bridge.arbitrum.io) |
| Optimism | `0xBC7B1Ff1c6989f006a1185318eD4E7b5796e66E1` | Canonical | [Superbridge](https://superbridge.app/optimism) |
| Base | `0xA99F6e6785Da0F5d6fB42495Fe424BCE029Eeb3E` | Canonical | [Superbridge](https://superbridge.app/base) |
| Mantle | `0xd27B18915e7acc8FD6Ac75DB6766a80f8D2f5729` | Canonical | [Mantle Bridge](https://app.mantle.xyz/bridge) |
| Sonic | `0xf1eF7d2D4C0c881cd634481e0586ed5d2871A74B` | Canonical | [Sonic Gateway](https://gateway.soniclabs.com/ethereum/sonic/ftm-s) |
| BNB Chain | `0xb3Ed0A426155B79B898849803E3B36552f7ED507` | Wormhole | [Portal Bridge](https://portalbridge.com/?sourceChain=Ethereum&targetChain=Bsc) |
| HyperEVM | `0xD6Eb81136884713E843936843E286FD2a85A205A` | LayerZero OFT | [Stargate](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x808507121B80c02388fAd14726482e061B8da827&dstChain=hyperliquid&dstToken=0xD6Eb81136884713E843936843E286FD2a85A205A) |
| Berachain | `0xFf9c599D51C407A45D631c6e89cB047Efb88AeF6` | LayerZero OFT | [Berachain Bridge](https://bridge.berachain.com/bridge/token) |
| Plasma | `0x17bac5f906c9a0282ac06a59958d85796c831f24` | LayerZero OFT | [Stargate](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x808507121B80c02388fAd14726482e061B8da827&dstChain=plasma&dstToken=0x17bac5f906c9a0282ac06a59958d85796c831f24) |
| Monad | `0x5e49e1f85813f2b65858860a3fa231b4186f2e0e` | LayerZero OFT | [Stargate](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x808507121B80c02388fAd14726482e061B8da827&dstChain=monad&dstToken=0x5e49e1f85813f2b65858860a3fa231b4186f2e0e) |
| X Layer | `0x5e49e1f85813f2b65858860a3fa231b4186f2e0e` | LayerZero OFT | [Stargate](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x808507121B80c02388fAd14726482e061B8da827&dstChain=xlayer&dstToken=0x5e49e1f85813f2b65858860a3fa231b4186f2e0e) |
| Robinhood Chain | `0x5e49e1f85813f2b65858860a3fa231b4186f2e0e` | LayerZero OFT | [Stargate](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x808507121B80c02388fAd14726482e061B8da827&dstChain=robinhood&dstToken=0x5e49e1f85813f2b65858860a3fa231b4186f2e0e) |

The Stargate links open with Ethereum as the source chain. To bridge in the other direction, swap the source and destination chains on the Stargate page.

## Bridging with a Canonical Bridge

Use these steps for Arbitrum, Optimism, Base, Mantle, Sonic and BNB Chain.

1. Open the bridge for the chain from the table above, and connect your wallet.
2. To bridge out, select Ethereum as the source chain and the other chain as the destination. To bridge back, select the other chain as the source and Ethereum as the destination.
3. Select PENDLE. If the bridge does not list PENDLE, paste the PENDLE address of the source chain from the table above.
4. Enter the amount, approve PENDLE, and confirm the transaction.

:::info BNB Chain on Portal Bridge
The Portal Bridge link above opens with Ethereum and BNB Chain selected. Portal Bridge does not list PENDLE on BNB Chain, and a link cannot select it. You must paste the PENDLE address of BNB Chain into the token field:

`0xb3Ed0A426155B79B898849803E3B36552f7ED507`

If Portal Bridge also does not list PENDLE on Ethereum, paste `0x808507121B80c02388fAd14726482e061B8da827`.
:::

Withdrawals from Arbitrum, Optimism and Base to Ethereum through the canonical bridge can take approximately 7 days. Other canonical bridges also have a delay. The bridge page shows the expected time before you confirm.

## Bridging with LayerZero OFT

Use these steps for HyperEVM, Berachain, Plasma, Monad, X Layer and Robinhood Chain.

1. Open the bridge for the chain from the table above, and connect your wallet.
2. Select the source chain and the destination chain. The source or the destination can be Ethereum or any other OFT chain. For example, you can bridge PENDLE directly from Plasma to Monad.
3. Select PENDLE, enter the amount, and confirm the transaction.
4. Wait for the transfer to arrive. Usually it takes a few minutes. You can track it on [LayerZero Scan](https://layerzeroscan.com).

## Bridging between Two Chains with Different Bridge Types

There is no direct route between a canonical-bridge chain and an OFT chain. Do these two steps through Ethereum:

1. Bridge PENDLE from the source chain to Ethereum. Use the bridge of the source chain.
2. Bridge PENDLE from Ethereum to the destination chain. Use the bridge of the destination chain.

For example, to move PENDLE from Arbitrum to Plasma:

1. Bridge from Arbitrum to Ethereum with the Arbitrum Bridge.
2. Bridge from Ethereum to Plasma with Stargate.

The same rule applies between two different canonical-bridge chains, for example from Arbitrum to Base.

As an alternative, you can sell PENDLE on the source chain and buy PENDLE on the destination chain with a cross-chain swap aggregator. This is a swap, not a bridge. Check the price impact before you confirm.

## Notes

- Make sure that you have the native gas token of the source chain (for example ETH, BNB, HYPE or XPL) to pay the bridge fees.
- Always check the destination wallet address before you confirm.
- The PENDLE addresses on all chains are also in the `PENDLE` field of each chain's [deployment file](https://github.com/pendle-finance/pendle-core-v2-public/tree/main/deployments).

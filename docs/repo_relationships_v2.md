# Repository Relationships v2: The Nexus Monorepo

This document maps the Nirholas ecosystem within its consolidated monorepo structure, organized by the 7-Pillar Architecture.

## Physical Structure (Monorepo)

```mermaid
graph TD
    subgraph "brains/ (Reasoning)"
        LI[lyra-intel]
    end

    subgraph "tools/ (Capabilities)"
        UCM[universal-crypto-mcp]
        ID[intent-dispatcher]
        CCE[claude-code-explorer-mcp]
        GT[github-to-mcp]
        UCAI[UCAI]
        EWT[ethereum-wallet-toolkit]
        BCEX[binance-cex-mcp]
        BNB[bnbchain-mcp]
        SMT[solana-mcp-toolkit]
        TMC[ton-mcp]
        DA[defi-agents]
        MN[mcp-notify]
        LIMC[lyra-intel-mcp]
        PMMC[paste-markets-mcp]
    end

    subgraph "data/ (Visibility)"
        AAL[ai-agents-library]
        BSH[binance-skills-hub]
        PM[paste-markets]
    end

    subgraph "ui/ (Command & Control)"
        CDA[crypto-dashboard]
        CV[crypto-vision]
        FN[free-crypto-news]
        PMD[paste-dashboard]
        CTRL[CTRL Dashboard]
        AK[AuditKit]
        LK[LooK]
        LR[lyra-registry]
        BCT[bnb-chain-toolkit]
        LF[llms-forge]
    end

    subgraph "infra/ (Ops & Economy)"
        X402[x402-deploy]
        PD[plugin.delivery]
    end

    %% Key Data Flows
    LI -- "emits Intents" --> ID
    ID -- "dispatches to" --> UCM
    data --> LI
    ui --> LI
    tools --> infra
```

## De-complecting Notes

- **Pillar 2/3 Convergence**: General and Domain toolkits are co-located in `tools/`, enabling cross-chain tool sharing.
- **Intent Dispatcher**: Brains emit pure `Intent` data values. `tools/intent-dispatcher` handles tactical MCP execution.
- **Miroclaw Evicted**: 12k-line foreign monolith moved to `~/Documents/miroclaw` (Learning 30).
- **Agenti Deprecated**: Toxic `agenti` clone has been purged from `universal-crypto-mcp` and `bnb-chain-toolkit`.
- **Infrastructure Purity**: `infra/` contains only ops/economy substrates — no embedded UIs or data packages.

# Graph Report - destream  (2026-09-01)

## Corpus Check
- Corpus is ~3,167 words - fits in a single context window. You may not need a graph.

## Summary
- 110 nodes · 158 edges · 8 communities (6 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6

## God Nodes (most connected - your core abstractions)
1. `DestreamSocketClient` - 19 edges
2. `permissions` - 7 edges
3. `compilerOptions` - 7 edges
4. `RegenerateConfig()` - 4 edges
5. `PLATFORM` - 4 edges
6. `pushDonation()` - 4 edges
7. `scripts` - 3 edges
8. `DESTREAM_OVERLAY_BASE` - 3 edges
9. `mergeDestreamParams()` - 3 edges
10. `notifyConnectionStatus()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `onConnectionState()` --calls--> `notifyConnectionStatus()`  [EXTRACTED]
  src/config.ts → src/status-notify.ts
- `RegenerateConfig()` --calls--> `mergeDestreamParams()`  [EXTRACTED]
  src/config.ts → src/params.ts

## Import Cycles
- None detected.

## Communities (8 total, 1 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.09
Nodes (21): app_version, author, description, en, ru, uk, icon, id (+13 more)

### Community 1 - "Community 1"
Cohesion: 0.16
Nodes (12): onConnectionState(), parseOverlayId(), RegenerateConfig(), socketClient, PLATFORM, mergeDestreamParams(), ConnectionState, ConnectionNotifyState (+4 more)

### Community 3 - "Community 3"
Cohesion: 0.19
Nodes (13): CONNECTION_TIMEOUT_MS, DESTREAM_API_WS, DESTREAM_OVERLAY_BASE, HANDSHAKE_TIMEOUT_MS, PING_INTERVAL_MS, RECONNECT_DELAY_MS, DestreamDonation, pushDonation() (+5 more)

### Community 4 - "Community 4"
Cohesion: 0.13
Nodes (14): description, devDependencies, esbuild, @rocketman-streamkit/types, typescript, esbuild, name, private (+6 more)

### Community 5 - "Community 5"
Cohesion: 0.13
Nodes (14): dist, ES2020, node_modules, @rocketman-streamkit/types/addon.d.ts, ./src/**/*.ts, compilerOptions, lib, noEmit (+6 more)

### Community 6 - "Community 6"
Cohesion: 0.40
Nodes (4): dist, manifest, root, src

## Knowledge Gaps
- **50 isolated node(s):** `id`, `en`, `ru`, `uk`, `en` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 55 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `DestreamSocketClient` connect `Community 2` to `Community 1`, `Community 3`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `id`, `en`, `ru` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Community 5` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
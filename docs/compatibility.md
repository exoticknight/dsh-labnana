# dsh compatibility

**dsh-labnana v0.4.1 supports only DSH `0.3.0-rc.1` and `0.3.0-alpha.1`.** If you use `0.2.2-rc.5` or `0.2.3-alpha.4`, upgrade DSH first or stay on [v0.4.0](https://github.com/exoticknight/dsh-labnana/releases/tag/v0.4.0).

The host metadata and both SDK peer dependencies in [package.json](../package.json) track the verified RC and Alpha. Development uses the RC and Cordis `~4.2.0`. The Web profile supplies the SDKs at runtime; its standalone pnpm install can report missing peers because the profile disables peer auto-installation.

## Execution hosts

DSH 0.3 [renamed the tool execution environment to host](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.1/docs/upgrade-guide/v0.2.3-alpha.4/exec-host-rename/guide.md). Subscription and task lookups only call Labnana, so they declare `host: "independent"`. Switch to the local host for generation and credit estimates because both tools accept local file paths. Web routes retain DSH's default authentication and the plugin's loopback restriction.

## Settings integration

- Host settings use `SettingsForms.configure({ auto: false }, owner)` to disable the provider-owned settings page, then listen for `settings/document-updated` to refresh the system prompt.
- The client uses `configForms.get`, `describe`, and `whileServed`, and registers the form in `plugins.bundle.config`. The Plugin Manager renders this slot with `view: "page"` on the bundle detail page.
- In the web UI, open **Plugins → Installed plugins → dsh-labnana** from the sidebar. DSH persists edits in the active profile's `cordis.patch.yml` or an existing home patch override.
- Schemastery fields used by ConfigForms are volatile so edits are reflected in the live settings snapshot.

## Shared integration contracts

- Client settings use `scope.mutate(ops, revision)` and `scope.getSnapshot()`. A refused mutation can resolve after recovery, so verify the committed values. Submit changed fields together; unchanged fields retain their existing inheritance.
- Credentials use `ctx.remote.credentials.describe([ref])`, `set(ref, value)`, and `unset(ref)`. Results are `{ ok, value }` or `{ ok: false, error }`. Credential snapshots are immutable; concurrent reads are ordered, event subscriptions are disposed with the plugin, and credential errors reach the form.
- Connection tests accept an optional draft key in the POST body, use it only for that request, and retain empty-body compatibility. Saving a key is a separate explicit action.
- Client buttons reuse `@deepseek-ai/dsh-client-ui-primitives` through the host module loader. The dependency is for build-time types and remains external in the browser bundle. Official plugin-card components are private exports; their MIT-licensed PluginCard.module.css and fields.module.css are vendored under `src/client/official` with renamed class selectors.
- Runtime version labels come from package.json. Tool registrations, Web routes, retained image state, and optional settings/prompt services are released with their Cordis lifecycles.

## Compatibility verification

`npm run check` type-checks and builds both bundles, then checks settings, credentials, tool host modes, request routing, and release notices. Native Web checks used a local model and stubbed Labnana responses. Remote selection was simulated in the actual SDK tool pipeline.

| dsh runtime | Verified surface |
|---|---|
| 0.3.0-rc.1 | Tarball installation, one-time startup notice, settings persistence across reload, conversation card, preview, save to project, and host selection. |
| 0.3.0-alpha.1 | Same Web and host selection checks as 0.3.0-rc.1. |

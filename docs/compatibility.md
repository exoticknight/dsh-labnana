# dsh compatibility

The supported DSH releases are `0.2.2-rc.5` and `0.2.3-alpha.4`. The host compatibility metadata and both SDK peer dependencies in [package.json](../package.json) list these exact releases. Development dependencies are pinned to the RC.

## Settings integration

- Host settings use `SettingsForms.configure({ auto: false }, owner)` to disable the provider-owned settings page, then listen for `settings/document-updated` to refresh the system prompt.
- The client uses `configForms.get`, `describe`, and `whileServed`, and registers the form in `plugins.bundle.config`. The Plugin Manager renders this slot with `view: "page"` on the bundle detail page.
- In the web UI, open **Plugins → Installed → dsh-labnana**. The package detail supplies the title and description, and the settings fields appear directly on that page.
- Schemastery fields used by ConfigForms are volatile so edits are reflected in the live settings snapshot.

## Shared integration contracts

- Client settings use `scope.mutate(ops, revision)` and `scope.getSnapshot()`. A refused mutation can resolve after recovery, so verify the committed values. Submit changed fields together; unchanged fields retain their existing inheritance.
- Credentials use `ctx.remote.credentials.describe([ref])`, `set(ref, value)`, and `unset(ref)`. Results are `{ ok, value }` or `{ ok: false, error }`. Credential snapshots are immutable; concurrent reads are ordered, event subscriptions are disposed with the plugin, and credential errors reach the form.
- Connection tests accept an optional draft key in the POST body, use it only for that request, and retain empty-body compatibility. Saving a key is a separate explicit action.
- Client buttons reuse `@deepseek-ai/dsh-client-ui-primitives` through the host module loader. The dependency is for build-time types and remains external in the browser bundle. Official plugin-card components are private exports; their MIT-licensed PluginCard.module.css and fields.module.css are vendored under `src/client/official` with renamed class selectors.
- Runtime version labels come from package.json. Tool registrations, Web routes, retained image state, and optional settings/prompt services are released with their Cordis lifecycles.

## Compatibility verification

`npm run check` type-checks and builds both bundles, then checks settings, credentials, request routing, and release notices. Native Web verification used a stubbed Labnana image response to exercise the real conversation card without generating a paid image.

| dsh runtime | Verified surface |
|---|---|
| 0.2.2-rc.5 | Settings save and readback, generated-image card and preview, and one-time startup notice. |
| 0.2.3-alpha.4 | Installation from a package tarball, settings persistence across reload, generated-image card and preview, and one-time startup notice. |

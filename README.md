# Shellback Studio

Shellback Studio is a proof-of-concept projectional editor for browser-based
programming. The first shippable component is the controlled
`<shellback-atom>` editor.

## Atom component

```html
<script type="module">
  import 'shellback-studio/shellback-atom.js';
</script>

<shellback-atom
  label="Repeat count"
  kind="number"
  value="4"
></shellback-atom>
```

The atom does not own canonical project state. It renders controlled properties
and emits these host-observable events:

- `shellback-atom-edit-start`
- `shellback-atom-commit`
- `shellback-atom-cancel`

Double-click or press Enter to edit, commit with Enter or blur, and cancel with
Escape. Number, identifier, text, Unicode, read-only, and externally invalid
states are supported.

## Live demo

Install dependencies and start the local preview:

```sh
npm install
npm start
```

Open:

- `http://localhost:8000/demo/components/shellback-atom.html` for the component
  preview.
- `http://localhost:8000/demo/` for the component demo index.

The preview binds multiple atoms to visible mock data, displays emitted events,
and supports external property updates, validation toggling, and reset.

## Testing

Shellback uses TypeScript throughout. Mocha and Chai cover deterministic
component contracts; TestCafe covers real-browser behavior and visual states.

```sh
npm run test:unit
npm run test:browser:atom
npm run test:visual
```

The TestCafe commands follow the UCBLogo Web Edition pattern and accept
`TESTCAFE_APP_URL` to use an already-running demo server. Visual tests compare
desktop, focused, editing, invalid, and mobile screenshots with reviewed
baselines.

## Development formatting

The Husky pre-commit hook runs ESLint and Prettier on staged TypeScript, HTML,
and JSON. The host Copilot post-tool and stop hooks run the same targeted
formatting after agent edits, without scanning generated output or preliminary
design artifacts under `plans/`.

<!-- Co-authored by GitHub Copilot. Scope: Shellback Studio atom component implementation and demo. Model and reasoning-effort setting unavailable. Energy (kWh) and CO2: unavailable; no measured data or defensible estimation inputs available. Elapsed wall-clock time: 28m 27s. -->

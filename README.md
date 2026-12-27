# @iivanpopov/stylelint

Shareable [Stylelint](https://stylelint.io) configuration with standard CSS rules and `recess-order` property sorting.
It has no runtime dependencies.

## Install

Install the package and its peer dependencies.

```sh
pnpm add -D @iivanpopov/stylelint stylelint stylelint-config-recess-order stylelint-config-recommended stylelint-config-standard stylelint-order
```

## Usage

Create `stylelint.config.mjs` and call `stylelint()`.

```js
import { stylelint } from "@iivanpopov/stylelint"

export default stylelint()
```

Pass a Stylelint config object to add extends or override rules.

```js
import { stylelint } from "@iivanpopov/stylelint"

export default stylelint({
  extends: ["stylelint-config-custom"],
  rules: {
    "color-no-invalid-hex": true,
  },
})
```

## Defaults

- Extends: `stylelint-config-standard`, `stylelint-config-recommended`, `stylelint-config-recess-order`.
- Disabled rules: `at-rule-no-unknown`, `import-notation`, `property-no-unknown`.

## Development

Use the tool versions in [mise.toml](mise.toml). Run these commands from the package root.

| Command          | Purpose                                   |
| ---------------- | ----------------------------------------- |
| `pnpm install`   | Install dependencies and enable Lefthook. |
| `pnpm check`     | Check formatting and lint rules.          |
| `pnpm typecheck` | Check TypeScript types.                   |
| `pnpm test`      | Run Vitest tests.                         |
| `pnpm build`     | Build the package with `vp pack`.         |
| `pnpm changeset` | Add a changeset for a pull request.       |

## License

ISC

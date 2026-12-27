import type { Config } from "stylelint"

export const stylelint = (config: Config = {}): Config => {
  let extraExtends: string[] = []
  if (Array.isArray(config.extends)) {
    extraExtends = config.extends
  } else if (config.extends) {
    extraExtends = [config.extends]
  }

  return {
    ...config,
    extends: [
      "stylelint-config-standard",
      "stylelint-config-recommended",
      "stylelint-config-recess-order",
      ...extraExtends,
    ],
    rules: {
      "at-rule-no-unknown": null,
      "import-notation": null,
      "property-no-unknown": null,
      ...config.rules,
    },
  }
}

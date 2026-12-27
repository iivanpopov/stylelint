import { describe, expect, it } from "vite-plus/test"

import { stylelint } from "./index"

describe("stylelint", () => {
  it("Should return the default extends and rule overrides", () => {
    expect(stylelint()).toStrictEqual({
      extends: [
        "stylelint-config-standard",
        "stylelint-config-recommended",
        "stylelint-config-recess-order",
      ],
      rules: {
        "at-rule-no-unknown": null,
        "import-notation": null,
        "property-no-unknown": null,
      },
    })
  })

  it("Should merge custom extends and rule overrides without dropping defaults", () => {
    expect(
      stylelint({
        extends: "stylelint-config-custom",
        rules: { "color-no-invalid-hex": true },
      }),
    ).toStrictEqual({
      extends: [
        "stylelint-config-standard",
        "stylelint-config-recommended",
        "stylelint-config-recess-order",
        "stylelint-config-custom",
      ],
      rules: {
        "at-rule-no-unknown": null,
        "import-notation": null,
        "property-no-unknown": null,
        "color-no-invalid-hex": true,
      },
    })
  })

  it("Should append array extends in order", () => {
    expect(stylelint({ extends: ["a", "b"] }).extends).toStrictEqual([
      "stylelint-config-standard",
      "stylelint-config-recommended",
      "stylelint-config-recess-order",
      "a",
      "b",
    ])
  })
})

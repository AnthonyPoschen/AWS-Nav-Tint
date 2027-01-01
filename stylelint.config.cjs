const path = require("path")

module.exports = {
  plugins: [
    path.join(__dirname, "tools/stylelint/no-hex-color.js"),
    require.resolve("./tools/stylelint/node_modules/stylelint-declaration-strict-value"),
  ],
  "ignoreFiles": [
    "**/node_modules/**",
    "**/vendor/**",
    "**/dist/**",
    "**/.next/**",
    "**/build/**"
  ],
  "rules": {
    "color-no-hex": [
      true,
      {
        "message": "Hard-coded hex colour. Use a var(--token) from the theme file so recolours and theming do not miss values."
      }
    ],
    "color-named": [
      "never",
      {
        "message": "Named colour. Use a var(--token) from the theme file so recolours and theming do not miss values."
      }
    ],
    "function-disallowed-list": [
      [
        "rgb",
        "rgba",
        "hsl",
        "hsla",
        "hwb",
        "lab",
        "lch",
        "oklab",
        "oklch",
        "color"
      ],
      {
        "message": "Colour function. Use a var(--token) from the theme file so recolours and theming do not miss values."
      }
    ],
    "lint/no-hex-color": [
      true,
      {
        "themeFile": "theme.css"
      }
    ],
    "scale-unlimited/declaration-strict-value": [
      [
        "/color$/",
        "fill",
        "stroke",
        "box-shadow"
      ],
      {
        "ignoreValues": [
          "currentColor",
          "transparent",
          "inherit",
          "initial",
          "unset",
          "none"
        ],
        "message": "${property} must use a var(--token) colour. Use a var(--token) from the theme file so recolours and theming do not miss values."
      }
    ]
  },
  "overrides": [
    {
      "files": [
        "theme.css"
      ],
      "rules": {
        "color-no-hex": null,
        "color-named": null,
        "function-disallowed-list": null,
        "lint/no-hex-color": null,
        "scale-unlimited/declaration-strict-value": null
      }
    }
  ]
}

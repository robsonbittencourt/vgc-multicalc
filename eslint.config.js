// @ts-check
const eslint = require("@eslint/js")
const tseslint = require("typescript-eslint")
const angular = require("angular-eslint")

module.exports = tseslint.config(
  {
    files: ["**/*.ts"],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended, ...tseslint.configs.stylistic, ...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase"
        }
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case"
        }
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          caughtErrors: "none",
          argsIgnorePattern: "^_"
        }
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../*"]
            },
            {
              group: ["@calc/*"],
              message: "Import from the calc public API (@calc) instead of reaching into @calc internals."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["src/domain/calc/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../*"]
            },
            {
              group: [
                "@app/*",
                "@shared/*",
                "@layout/*",
                "@features/*",
                "@pages/*",
                "@configuration/*",
                "@store/*",
                "@ocr",
                "@robsonbittencourt/champions-ocr",
                "@robsonbittencourt/champions-ocr/*",
                "@multicalc/*",
                "@calc-bridge",
                "@calc-bridge/*",
                "@pokemon-repository",
                "@pokemon-repository/*"
              ],
              message: "calc is the pure engine: it must not import from the domain (@multicalc), the calc-bridge/pokemon-repository, or the webapp/UI layer. It may only depend on @data (infra) and itself."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["src/domain/multicalc/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@app/*", "@shared/*", "@layout/*", "@features/*", "@pages/*", "@configuration/*", "@store/*", "@ocr", "@robsonbittencourt/champions-ocr", "@robsonbittencourt/champions-ocr/*"],
              message: "multicalc is domain-only: it must not import from the webapp/UI layer. The domain receives data as arguments."
            },
            {
              group: ["@calc/*"],
              message: "Import from the calc public API (@calc) instead of reaching into @calc internals."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["src/domain/data/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@app/*",
                "@shared/*",
                "@layout/*",
                "@features/*",
                "@pages/*",
                "@configuration/*",
                "@store/*",
                "@ocr",
                "@robsonbittencourt/champions-ocr",
                "@robsonbittencourt/champions-ocr/*",
                "@multicalc/*",
                "@calc",
                "@calc/*",
                "@calc-bridge",
                "@calc-bridge/*",
                "@pokemon-repository",
                "@pokemon-repository/*"
              ],
              message: "data is the lowest layer (infra / static data): it must not import from calc, the domain (@multicalc), the calc-bridge/pokemon-repository, or the webapp. Dependencies point downward only; data depends on nothing but itself."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["src/app/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@multicalc/model/*",
                "@multicalc/damage-calc/*",
                "@multicalc/speed-calc/*",
                "@multicalc/type-calc/*",
                "@multicalc/probability-calc/*",
                "@multicalc/sp-optimizer/*",
                "@multicalc/stat-calc/*",
                "@multicalc/utils/*",
                "@calc-bridge/*",
                "@pokemon-repository/*"
              ],
              message: "Import from the module's public barrel (e.g. @multicalc/model, @calc-bridge, @pokemon-repository) instead of reaching into its internals."
            },
            {
              group: ["@robsonbittencourt/champions-ocr", "@robsonbittencourt/champions-ocr/*"],
              message: "Import from @ocr: it falls back to ocr-unavailable.ts when the private package is not installed."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["**/cypress/support/**/*.ts"],
    rules: {
      "@typescript-eslint/no-namespace": "off"
    }
  },
  {
    files: ["**/*.html"],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      "@angular-eslint/template/alt-text": "off",
      "@angular-eslint/template/interactive-supports-focus": "off",
      "@angular-eslint/template/click-events-have-key-events": "off",
      "@angular-eslint/template/label-has-associated-control": "off"
    }
  }
)

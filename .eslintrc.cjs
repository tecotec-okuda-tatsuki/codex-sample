const path = require("node:path");

const projectGlobs = ["./tsconfig.json", "./apps/*/tsconfig.json", "./packages/*/tsconfig.json"];

/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: projectGlobs,
    tsconfigRootDir: __dirname,
    sourceType: "module",
    ecmaVersion: 2023,
    ecmaFeatures: {
      jsx: true
    }
  },
  plugins: ["@typescript-eslint", "jsdoc"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended-type-checked",
    "plugin:@typescript-eslint/stylistic-type-checked",
    "plugin:jsdoc/recommended",
    "prettier"
  ],
  settings: {
    jsdoc: {
      mode: "typescript"
    }
  },
  ignorePatterns: [
    "**/.next/**",
    "**/dist/**",
    "**/build/**",
    "**/node_modules/**",
    "**/.turbo/**",
    "**/.vercel/**",
    "**/.idea/**",
    "**/.vscode/**",
    "package-lock.json"
  ],
  rules: {
    "@typescript-eslint/consistent-type-imports": [
      "error",
      {
        prefer: "type-imports",
        fixStyle: "inline-type-imports"
      }
    ],
    "@typescript-eslint/explicit-function-return-type": [
      "error",
      {
        allowExpressions: true,
        allowTypedFunctionExpressions: true
      }
    ],
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-floating-promises": "error",
    "@typescript-eslint/no-misused-promises": [
      "error",
      {
        checksVoidReturn: {
          attributes: false
        }
      }
    ],
    "@typescript-eslint/no-unused-vars": [
      "error",
      {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_"
      }
    ],
    "jsdoc/require-jsdoc": [
      "warn",
      {
        enableFixer: false,
        require: {
          FunctionDeclaration: true,
          MethodDefinition: true,
          ClassDeclaration: true
        }
      }
    ],
    "jsdoc/require-param": "warn",
    "jsdoc/require-returns": "warn"
  },
  overrides: [
    {
      files: ["apps/web/**/*.{ts,tsx,js,jsx}"],
      env: {
        browser: true
      },
      extends: ["next/core-web-vitals"],
      plugins: ["react", "react-hooks", "jsx-a11y"],
      settings: {
        react: {
          version: "detect"
        }
      },
      rules: {
        "react/react-in-jsx-scope": "off",
        "react/jsx-uses-react": "off",
        "jsx-a11y/no-autofocus": ["error", { ignoreNonDOM: true }]
      }
    },
    {
      files: ["apps/api/**/*.{ts,tsx,js,jsx}"],
      env: {
        node: true
      },
      rules: {
        "jsx-a11y/anchor-is-valid": "off",
        "react/react-in-jsx-scope": "off",
        "react/jsx-uses-react": "off"
      }
    },
    {
      files: ["**/*.{js,jsx}"],
      parser: "espree"
    }
  ]
};

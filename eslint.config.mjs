import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored, minified third-party scripts:
    "public/**",
    "src/vendor/**",
  ]),
  {
    rules: {
      // Internal navigation uses plain anchors so the runtime can intercept
      // clicks and play the page-transition timeline before router.push.
      "@next/next/no-html-link-for-pages": "off",
      // The original design relies on raw <img> tags and parallax wrappers.
      "@next/next/no-img-element": "off",
    },
  },
]);

export default eslintConfig;

/**
 * This is the base config for vite.
 * When building, the adapter config is used which loads this file and extends it.
 */
import { join } from "node:path";
import { qwikVite } from "@builder.io/qwik/optimizer";
import { qwikCity } from "@builder.io/qwik-city/vite";
import { partytownVite } from "@qwik.dev/partytown/utils";
import tailwindcss from "@tailwindcss/vite";
import { fontless } from "fontless";
import { type UserConfig, defineConfig } from "vite";
import pkg from "./package.json" with { type: "json" };

const { dependencies = {}, devDependencies } = pkg as typeof pkg & { dependencies?: Record<string, string>; };

// Create an array 'duplicateDeps' by filtering devDependencies.
// If a dependency also exists in dependencies, it is considered a duplicate.
const duplicateDependencies = Object.keys(devDependencies).filter(dependency => dependencies[dependency]);

// include any known qwik packages
const qwikPackage = Object.keys(dependencies).filter(value => /qwik/i.test(value));

// any errors for missing "qwik-city-plan"
// [PLUGIN_ERROR]: Invalid module "@qwik-city-plan" is not a valid package
if (qwikPackage.length > 0) throw new Error(`Move qwik packages ${ qwikPackage.join(", ") } to devDependencies`);

// Format the error message with the duplicates list.
// The `join` function is used to represent the elements of the 'duplicateDeps' array as a comma-separated string.
// Throw an error with the constructed message.
if (duplicateDependencies.length > 0) {
  throw new Error(`
    Warning: The dependency "${ duplicateDependencies.join(", ") }" is listed in both "devDependencies" and "dependencies".
    Please move the duplicated dependencies to "devDependencies" only and remove it from "dependencies"
  `);
}

/**
 * Note that Vite normally starts from `index.html` but the qwikCity plugin makes start at `src/entry.ssr.tsx` instead.
 */
export default defineConfig((): UserConfig => ({
  resolve: {
    alias: {
      "~": join(import.meta.dirname, "src"),
    },
  },
  plugins: [
    qwikCity(),
    // Let the browser request only the font subsets used by the page.
    qwikVite({ disableFontPreload: true }),
    tailwindcss(),
    fontless({
      provider    : "google",
      throwOnError: true,
      defaults    : { styles: ["normal"] },
      // Preserve the CSS fallback stacks and always use the bundled versions of the fonts.
      experimental: { disableLocalFallbacks: true },
      families    : [
        {
          name     : "Inter",
          provider : "google",
          weights  : ["300", "400", "500", "600"],
          fallbacks: [],
        },
        {
          name     : "JetBrains Mono",
          provider : "google",
          weights  : ["300", "400", "500", "600", "700"],
          fallbacks: [],
        },
      ],
    }),
    partytownVite({ dest: join(import.meta.dirname, "dist", "~partytown") }),
  ],

  // This tells Vite which dependencies to pre-build in dev mode.
  optimizeDeps: {
    // Put problematic deps that break bundling here, mostly those with binaries.
    // For example ['better-sqlite3'] if you use that in server functions.
    exclude: [],
  },

  /**
    * This is an advanced setting.
    * It improves the bundling of your server code.
    * To use it, make sure you understand when your consumed packages are dependencies or dev dependencies.
    * (otherwise things will break in production)
    */
  // ssr:
  //   command === "build" && mode === "production"
  //     ? {
  //         // All dev dependencies should be bundled in the server build
  //         noExternal: Object.keys(devDependencies),
  //         // Anything marked as a dependency will not be bundled
  //         // These should only be production binary deps (including deps of deps), CLI deps, and their module graph
  //         // If a dep-of-dep needs to be external, add it here
  //         // For example, if something uses `bcrypt` but you don't have it as a dep, you can write
  //         // external: [...Object.keys(dependencies), 'bcrypt']
  //         external: Object.keys(dependencies),
  //       }
  //     : undefined,

  server: {
    headers: {
      // Don't cache the server response in dev mode
      "Cache-Control": "public, max-age=0",
    },
  },
  preview: {
    headers: {
      // Do cache the server response in preview (non-adapter production build)
      "Cache-Control": "public, max-age=600",
    },
  },
}));

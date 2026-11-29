const { createTransformer } = require('ts-jest').default;

// Redeclaring `require` is a SyntaxError inside the CommonJS module wrapper.
const REQUIRE_SHIM = /^[ \t]*const require = createRequire\(import\.meta\.url\);?[ \t]*$/gm;
const IMPORT_META_URL = /\bimport\.meta\.url\b/g;
const COMMONJS_FILE_URL = "require('url').pathToFileURL(__filename).href";

const tsJest = createTransformer({
  tsconfig: { allowJs: true, module: 'commonjs', target: 'es2022', isolatedModules: true },
  diagnostics: false,
});

const rewrite = (source) => source.replace(REQUIRE_SHIM, '').replace(IMPORT_META_URL, COMMONJS_FILE_URL);

module.exports = {
  process: (source, path, options) => tsJest.process(rewrite(source), path, options),
  getCacheKey: (source, path, options) => tsJest.getCacheKey(rewrite(source), path, options),
};

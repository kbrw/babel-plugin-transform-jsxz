// Compiles test.jsxz and compares the result with expected.jsx.
// Run `node test/check.js --update` to rewrite expected.jsx after a wanted change.
var assert = require("assert"), fs = require("fs"), path = require("path")
var babel = require("@babel/core")

process.chdir(__dirname)
var code = babel.transformFileSync("test.jsxz", {
  babelrc: false, configFile: false,
  plugins: [[require("../index.js").default, {templatesDir: "."}]]
}).code + "\n"

var expected = path.join(__dirname, "expected.jsx")
if (process.argv[2] === "--update") {
  fs.writeFileSync(expected, code)
} else {
  assert.strictEqual(code, fs.readFileSync(expected, "utf8"))
  console.log("ok: test.jsxz compiles to expected.jsx")
}

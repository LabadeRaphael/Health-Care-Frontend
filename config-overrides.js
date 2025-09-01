const { override, addWebpackResolve } = require("customize-cra");

module.exports = override(
  addWebpackResolve({
    fallback: {
      http: false,
      https: false,
      util: false,
      zlib: false,
      stream: false,
      url: false,
      crypto: false,
      assert: false
    }
  })
);
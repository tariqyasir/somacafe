const path = require("path");
const webpack = require("webpack");

module.exports = {
  staticDirs: ['../public', './public'],
  stories: ["../src/**/*.stories.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    {
      name: "@storybook/addon-postcss",
      options: {
        /**
         * Make sure to use the expected PostCSS version
         */
        postcssLoaderOptions: {
          implementation: require("postcss"),
        },
      },
    },
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "storybook-addon-next-router",
    "storybook-dark-mode",
    "storybook-css-modules-preset",
  ],
  framework: "@storybook/react",
  core: {
    builder: "webpack5",
  },
  webpackFinal: (config) => {
    const fileLoaderRule = config.module.rules.find(
      (rule) => rule.test && rule.test.test(".svg")
    );

    config.resolve.alias = {
      ...config.resolve.alias,
      "@/components": path.resolve(__dirname, "../src/components"),
      "@/utils": path.resolve(__dirname, "../src/utils"),
      "@/assets": path.resolve(__dirname, "../src/assets"),
      "@/query": path.resolve(__dirname, "../src/query"),
      "@/service": path.resolve(__dirname, "../src/service"),
      "@/mockup": path.resolve(__dirname, "../src/mockup"),
    };

    fileLoaderRule.exclude = /\.svg$/;
    config.module.rules.push({
      test: /\.svg$/,
      issuer: { and: [/\.(js|ts)x?$/] },

      use: ["@svgr/webpack"],
    });

    return config;
  },
};

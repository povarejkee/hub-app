module.exports = {
  extends: [
    '@noda-configs/aggregator/stylelint',
    '@noda-configs/aggregator/stylelint-prettier',
  ],
  rules: {
    'scss/function-no-unknown': [
      true,
      {
        ignoreFunctions: ['/^assets/', '/^cdn/'],
      },
    ],
  },
};

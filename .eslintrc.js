const tempRules = require('./scripts/eslint-temp-rules');
const tempRulesState = process.env.CI ? 'off' : 'warn';

module.exports = {
  root: true,
  extends: ['@noda-configs/eslint-config-angular/configs/recommended'],
  overrides: [
    {
      files: ['*.ts'],
      parserOptions: {
        project: ['tsconfig.json'],
        tsconfigRootDir: __dirname,
        createDefaultProgram: true,
      },
      rules: {
        ...tempRules(tempRulesState),
        // *Typescript
        '@typescript-eslint/lines-between-class-members': 'off',
        '@typescript-eslint/no-unnecessary-condition': 'off',
        // *RxJS
        'rxjs/no-unbound-methods': 'off',
        // *Angular
        '@angular-eslint/component-selector': [
          'error',
          {
            type: 'element',
            prefix: ['ng'],
            style: 'kebab-case',
          },
        ],
        '@angular-eslint/directive-selector': [
          'error',
          {
            type: 'attribute',
            prefix: ['ng'],
            style: 'camelCase',
          },
        ],
      },
    },
  ],
};

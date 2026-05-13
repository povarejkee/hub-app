module.exports = function (state = 'warn') {
  return {
    '@angular-eslint/directive-selector': state,
    '@angular-eslint/component-selector': state,
    '@angular-eslint/prefer-on-push-component-change-detection': state,
    '@angular-eslint/no-empty-lifecycle-method': state,
    '@angular-eslint/sort-ngmodule-metadata-arrays': state,

    'rxjs/finnish': state,
    'import/no-cycle': state,
    'import/no-unresolved': state,
    'import/no-unassigned-import': state,
    'import/named': state,
    'import/newline-after-import': state,

    'import/no-extraneous-dependencies': state,
    '@typescript-eslint/no-shadow': state,
    '@typescript-eslint/no-implicit-any-catch': state,
    '@typescript-eslint/no-use-before-define': state,
    '@typescript-eslint/unbound-method': state,
    '@typescript-eslint/consistent-type-assertions': state,
    '@typescript-eslint/explicit-module-boundary-types': state,
    '@typescript-eslint/explicit-function-return-type': state,
    '@typescript-eslint/ban-ts-comment': state,
    '@typescript-eslint/no-confusing-void-expression': state,
    '@typescript-eslint/no-useless-constructor': state,
    '@typescript-eslint/prefer-literal-enum-member': state,
    '@typescript-eslint/brace-style': state,
    '@typescript-eslint/ban-types': state,
    '@typescript-eslint/restrict-plus-operands': state,
    '@typescript-eslint/require-await': state,
    '@typescript-eslint/no-extra-parens': state,
    '@typescript-eslint/sort-type-constituents': state,
    'simple-import-sort/imports': state,
    '@typescript-eslint/comma-dangle': state,
    'decorator-position/decorator-position': state,
    '@typescript-eslint/no-unnecessary-type-assertion': state,
    '@typescript-eslint/no-unnecessary-type-arguments': state,
    '@typescript-eslint/prefer-reduce-type-parameter': state,
    '@typescript-eslint/non-nullable-type-assertion-style': state,
    '@typescript-eslint/type-annotation-spacing': state,
    'newline-before-return': state,
    '@typescript-eslint/naming-convention': [
      state,
      {
        selector: 'enum',
        format: ['PascalCase'],
        prefix: ['En'],
      },
      {
        selector: 'typeLike',
        format: ['StrictPascalCase'],
      },
      {
        selector: 'method',
        format: ['camelCase'],
        leadingUnderscore: 'allow',
      },
      {
        selector: 'property',
        format: ['camelCase', 'UPPER_CASE'],
        leadingUnderscore: 'allowSingleOrDouble',
      },
      {
        selector: 'property',
        format: null,
        modifiers: ['requiresQuotes'],
        leadingUnderscore: 'allowSingleOrDouble',
      },
      {
        selector: 'parameter',
        format: ['camelCase'],
        leadingUnderscore: 'allow',
      },
      {
        selector: 'parameter',
        modifiers: ['destructured'],
        format: null,
      },
      {
        selector: 'function',
        format: ['camelCase', 'PascalCase'],
        filter: {
          regex: '^_',
          match: false,
        },
      },
      {
        selector: 'variable',
        format: ['camelCase', 'UPPER_CASE'],
        filter: {
          regex: '[^AN | DB$]',
          match: false,
        },
      },
      {
        selector: 'interface',
        format: ['PascalCase', 'camelCase'],
        prefix: ['I'],
        filter: {
          regex: '^On',
          match: false,
        },
      },
      {
        selector: 'typeAlias',
        format: ['PascalCase', 'camelCase'],
        prefix: ['T'],
      },
      {
        selector: 'class',
        format: ['PascalCase'],
      },
      {
        selector: 'typeProperty',
        format: [
          'PascalCase',
          'strictCamelCase',
          'UPPER_CASE',
        ],
      },
    ],
    '@typescript-eslint/no-unused-vars': [state, { argsIgnorePattern: '^_' }],
    '@typescript-eslint/typedef': [
      state,
      {
        memberVariableDeclaration: true,
        variableDeclaration: false,
        parameter: true,
        propertyDeclaration: true,
      },
    ],
    '@typescript-eslint/member-ordering': [
      state,
      {
        default: {
          memberTypes: [
            'signature',
            'field',
            'decorated-field',
            'decorated-get',
            'decorated-set',
            'constructor',
            'decorated-method',
            'method',
          ],
        },
        typeLiterals: {
          memberTypes: 'never',
          optionalityOrder: 'required-first',
          order: 'natural',
        },
        interfaces: {
          memberTypes: 'never',
          optionalityOrder: 'required-first',
          order: 'natural',
        },
      },
    ],
  };
};

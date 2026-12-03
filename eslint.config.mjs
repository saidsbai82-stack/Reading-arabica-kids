import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'Said5814/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];

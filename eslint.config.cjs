// Flat config for ESLint v9+ mirroring the previous .eslintrc.cjs behaviour.
const jsConfigs = require('@eslint/js').configs
const tsParser = require('@typescript-eslint/parser')
const reactHooks = require('eslint-plugin-react-hooks')
const reactRefresh = require('eslint-plugin-react-refresh')
const prettierConfig = require('eslint-config-prettier')
const globals = require('globals')
const tsEslint = require('@typescript-eslint/eslint-plugin')

module.exports = [
	{
		ignores: ['dist/**', 'release/**', 'node_modules/**'],
	},
	jsConfigs.recommended,
	{
		files: ['**/*.{js,jsx,ts,tsx}'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				ecmaVersion: 2022,
				sourceType: 'module',
				ecmaFeatures: { jsx: true },
			},
			globals: {
				...globals.browser,
				...globals.es2021,
			},
		},
		plugins: {
			'@typescript-eslint': tsEslint,
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
		},
		rules: {
			...tsEslint.configs.recommended.rules,
			...reactHooks.configs.recommended.rules,
			'no-unused-vars': 'off',
			'no-undef': 'off',
			'@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-empty-object-type': 'off',
			'react-hooks/exhaustive-deps': 'off',
			'react-refresh/only-export-components': 'off',
		},
	},
	{
		files: [
			'electron-main.ts',
			'preload.ts',
			'vite.config.ts',
			'capacitor.config.ts',
			'tailwind.config.js',
			'postcss.config.js',
			'eslint.config.cjs',
			'scripts/**/*.{js,mjs,ts}',
		],
		languageOptions: {
			globals: {
				...globals.node,
				...globals.es2021,
			},
		},
	},
	prettierConfig,
]

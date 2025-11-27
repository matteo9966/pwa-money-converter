module.exports = {
	globDirectory: '.',
	globPatterns: [
		'**/*.{js,json,png,sh,html,jpg}'
	],
	swDest: 'service-worker.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};
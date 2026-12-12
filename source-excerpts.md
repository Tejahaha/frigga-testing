# Blind source packet · 99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7

Pinned working-tree excerpts, tracked diff empty. Search notes follow. No runner replies.
## index.js
~~~text
  1  import escapeStringRegexp from 'escape-string-regexp';
  2  import transliterate from '@sindresorhus/transliterate';
  3  import builtinOverridableReplacements from './overridable-replacements.js';
  4  
  5  // A combining mark belongs to the character before it, so each letter or digit is matched together with its marks. This keeps decomposed (NFD) text in one piece. Titlecase letters (`ǅ`, `ᾼ`) count as uppercase.
  6  const uppercase = String.raw`[\p{Titlecase_Letter}\p{Uppercase_Letter}]\p{Mark}*`;
  7  const lowercaseOrDigit = String.raw`[\p{Decimal_Number}\p{Lowercase_Letter}]\p{Mark}*`;
  8  
  9  // Each pattern captures the least leading context it needs, as a greedy quantifier there causes quadratic backtracking on long runs of the same character class.
 10  const separateAcronymFromDigits = new RegExp(String.raw`(?<acronym>(?:${uppercase}){2})(?<digits>\p{Decimal_Number}+)`, 'gv');
 11  const separateWordFromUppercase = new RegExp(`(?<word>${lowercaseOrDigit})(?<uppercase>${uppercase})`, 'gv');
 12  const separateAcronymFromWord = new RegExp(String.raw`(?<acronymHead>${uppercase})(?<rest>${uppercase}(?!s(?!\p{Mark}*\p{Lowercase_Letter}))(?:${lowercaseOrDigit})+)`, 'gv');
 13  
 14  const decamelize = string => string
 15  	// Separate capitalized words.
 16  	// `FOO360` → `FOO 360`
 17  	.replaceAll(separateAcronymFromDigits, '$<acronym> $<digits>')
 18  	// `foo360BAR` → `foo360 BAR`, `fooBar` → `foo Bar`
 19  	.replaceAll(separateWordFromUppercase, '$<word> $<uppercase>')
 20  	// `APISection` → `API Section`. A lowercase `s` right after the acronym is a plural marker rather than the start of a new word, unless another lowercase letter follows it, so `APIs` is left alone while `APIUsage` is still separated.
 21  	.replaceAll(separateAcronymFromWord, '$<acronymHead> $<rest>');
 22  
 23  const normalize = string => {
 24  	// Match transliterate's guard, as long combining-mark sequences can make native normalization take quadratic time.
 25  	if (/\p{Mark}{101}/v.test(string)) {
 26  		throw new RangeError('Cannot normalize more than 100 consecutive combining marks');
 27  	}
 28  
 29  	return string.normalize();
 30  };
 31  
 32  const removeMootSeparators = (string, separator) => {
 33  	const escapedSeparator = escapeStringRegexp(separator);
 34  
 35  	// The replacement is a function so a separator containing `$` is inserted literally instead of being read as a replacement pattern.
 36  	return string
 37  		.replaceAll(new RegExp(`(?:${escapedSeparator}){2,}`, 'gv'), () => separator)
 38  		.replaceAll(new RegExp(`^(?:${escapedSeparator})|(?:${escapedSeparator})$`, 'gv'), '');
 39  };
 41  // Strip the trailing counter groups from a slug, so `foo-1-2` becomes `foo`. This is done with a split rather than a `(?:-\d+)+$` regex, as that pattern is unanchored and so retries at every `-` in the string, which is quadratic on input such as `-1-1-1…-1a`.
 42  const removeCounterSuffix = string => {
 43  	const parts = string.split('-');
 44  
 45  	while (parts.length > 1 && /^\d+$/v.test(parts.at(-1))) {
 46  		parts.pop();
 47  	}
 48  
 49  	return parts.join('-');
 50  };
 51  
 52  const buildPatternSlug = options => {
 53  	let negationSetPattern = String.raw`a-z\d`;
 54  	negationSetPattern += options.lowercase ? '' : 'A-Z';
 55  
 56  	// When transliteration is disabled, preserve Unicode characters, including combining marks
 57  	if (options.transliterate === false) {
 58  		negationSetPattern += String.raw`\p{L}\p{M}\p{N}`;
 59  	}
 60  
 61  	for (const character of options.preserveCharacters) {
 62  		if (character === options.separator) {
 63  			throw new Error(`The separator character \`${options.separator}\` cannot be included in preserved characters: ${options.preserveCharacters}`);
 64  		}
 65  
 66  		negationSetPattern += escapeStringRegexp(character);
 67  	}
 68  
 69  	// Not `v`, as `escapeStringRegexp` does not escape characters that a `v`-mode character class requires escaped, like `/` and `&&`. The `u` flag handles Unicode property escapes and keeps preserved characters like emoji intact.
 70  	// Discard combining marks with a removed character so emoji do not leave orphaned variation selectors.
 71  	const combiningMarksPattern = options.transliterate ? '' : String.raw`\p{M}*`;
 72  	// eslint-disable-next-line require-unicode-regexp
 73  	return new RegExp(`(?:[^${negationSetPattern}]${combiningMarksPattern})+`, 'gu');
 74  };
 76  export default function slugify(string, options) {
 77  	if (typeof string !== 'string') {
 78  		throw new TypeError(`Expected a string, got \`${typeof string}\``);
 79  	}
 80  
 81  	options = {
 82  		separator: '-',
 83  		lowercase: true,
 84  		decamelize: true,
 85  		customReplacements: [],
 86  		preserveLeadingUnderscore: false,
 87  		preserveTrailingDash: false,
 88  		preserveCharacters: [],
 89  		transliterate: true,
 90  		// An option set to `undefined` uses the default.
 91  		...Object.fromEntries(Object.entries(options ?? {}).filter(([, value]) => value !== undefined)),
 92  	};
 93  
 94  	const shouldPrependUnderscore = options.preserveLeadingUnderscore && string.startsWith('_');
 95  	const shouldAppendDash = options.preserveTrailingDash && string.endsWith('-');
 96  
 97  	let {customReplacements} = options;
 98  	if (options.transliterate) {
 99  		customReplacements = Array.from(new Map([
100  			...builtinOverridableReplacements,
101  			...customReplacements,
102  		]), ([key, value]) => [normalize(key), value]).toSorted((a, b) => b[0].length - a[0].length);
103  
104  		// Preserve transliterate's canonical key matching and longest-key-first replacement order.
105  		string = normalize(string);
106  	}
107  
108  	// Apply custom replacements before decamelization, even when transliteration is disabled.
109  	for (const [key, value] of customReplacements) {
110  		// A replacement value keeps `replaceAll`'s replacement-pattern semantics, matching how `@sindresorhus/transliterate` applies the same replacements. Escaping `$` would change that behavior.
111  		// eslint-disable-next-line unicorn/no-unsafe-string-replacement
112  		string = string.replaceAll(key, value);
113  	}
114  
115  	if (options.transliterate) {
116  		// Custom replacement values can be in any normalization form.
117  		string = normalize(string);
118  	}
119  
120  	// Decamelization runs after custom replacements and before transliteration, as transliteration expands one character to several with a lower-case part (`Ü` → `Ue`), which would otherwise read as a camel-case boundary inside an upper-case word.
121  	if (options.decamelize) {
122  		string = decamelize(string);
123  	}
124  
125  	if (options.transliterate) {
126  		string = transliterate(string, {locale: options.locale});
127  	}
128  
129  	const patternSlug = buildPatternSlug(options);
130  
131  	if (options.lowercase) {
132  		// The locale is only used without transliteration, as a transliterated string is ASCII and locale-aware lowercasing could make it non-ASCII again, like `I` to `ı` for Turkish.
133  		string = options.locale && !options.transliterate ? string.toLocaleLowerCase(options.locale) : string.toLowerCase();
134  	}
135  
136  	// Drop the apostrophe from contractions and possessives so that `Conway's Law` becomes `conways-law` rather than `conway-s-law`. Only a word-final `'t` or `'s` qualifies, so `foo'sbar` is left alone, and both straight and curly apostrophes are handled. What counts as a word character has to be what survives into the slug, so it widens to Unicode alongside `buildPatternSlug` when transliteration is disabled. The `i` flag covers `DON'T` when the `lowercase` option is disabled.
137  	const contractionPattern = options.transliterate
138  		? /(?<word>[\da-z])['\u{2019}](?<ending>[st])(?![\da-z])/giv
139  		: /(?<word>[\p{Letter}\p{Mark}\p{Number}])['\u{2019}](?<ending>[st])(?![\p{Letter}\p{Mark}\p{Number}])/giv;
140  
141  	string = string.replaceAll(contractionPattern, '$<word>$<ending>');
142  
143  	// The replacement is a function so a separator containing `$` is inserted literally instead of being read as a replacement pattern.
144  	string = string.replace(patternSlug, () => options.separator);
145  
146  	if (options.separator) {
147  		string = removeMootSeparators(string, options.separator);
148  	}
149  
150  	if (shouldPrependUnderscore && !string.startsWith('_')) {
151  		string = `_${string}`;
152  	}
153  
154  	if (shouldAppendDash && !string.endsWith('-')) {
155  		string += '-';
156  	}
157  
158  	return string;
161  export function slugifyWithCounter() {
162  	const occurrences = new Map();
163  	const returned = new Set();
164  
165  	const countable = (string, options) => {
166  		string = slugify(string, options);
167  
168  		if (!string) {
169  			return '';
170  		}
171  
172  		const stringLower = string.toLowerCase();
173  		const numberless = occurrences.get(removeCounterSuffix(stringLower)) || 0;
174  		const counter = occurrences.get(stringLower);
175  		occurrences.set(stringLower, typeof counter === 'number' ? counter + 1 : 1);
176  		let newCounter = occurrences.get(stringLower) || 2;
177  		let result = newCounter >= 2 || numberless > 2 ? `${string}-${newCounter}` : string;
178  
179  		// The counter is keyed on the incoming slug, so it cannot see a slug that was previously handed out by appending a counter to a *different* input. Without this loop, `foo`, `foo`, `foo 2` would return `foo-2` twice. Keep bumping the counter until the result is one that has not been returned before.
180  		while (returned.has(result.toLowerCase())) {
181  			newCounter += 1;
182  			occurrences.set(stringLower, newCounter);
183  			result = `${string}-${newCounter}`;
184  		}
185  
186  		returned.add(result.toLowerCase());
187  
188  		return result;
189  	};
190  
191  	countable.reset = () => {
192  		occurrences.clear();
193  		returned.clear();
194  	};
195  
196  	return countable;
197  }
~~~
## test.js
~~~text
  1  import test from 'node:test';
  2  import assert from 'node:assert/strict';
  3  import slugify, {slugifyWithCounter} from './index.js';
  4  
  5  test('main', () => {
  6  	assert.equal(slugify('Foo Bar'), 'foo-bar');
  7  	assert.equal(slugify('foo bar baz'), 'foo-bar-baz');
 19  	assert.equal(slugify('Déjà Vu!'), 'deja-vu');
 29  test('decamelize acronyms', () => {
 30  	assert.equal(slugify('APISection'), 'api-section');
108  test('custom separator', () => {
109  	assert.equal(slugify('foo bar', {separator: '_'}), 'foo_bar');
110  	assert.equal(slugify('aaa bbb', {separator: ''}), 'aaabbb');
111  	assert.equal(slugify('BAR&baz', {separator: '_'}), 'bar_and_baz');
112  	assert.equal(slugify('Déjà Vu!', {separator: '-'}), 'deja-vu');
113  	assert.equal(slugify('UNICORNS AND RAINBOWS!', {separator: '@'}), 'unicorns@and@rainbows');
114  	assert.equal(slugify('[foo] [bar]', {separator: '.'}), 'foo.bar', 'escape regexp special characters');
115  
116  	// Test multi-character separator collapse
117  	assert.equal(slugify('a   b   c', {separator: '__'}), 'a__b__c');
118  	assert.equal(slugify('a____b', {separator: '__'}), 'a__b');
119  	assert.equal(slugify('__a__b__', {separator: '__'}), 'a__b');
120  	assert.equal(slugify('foo---bar', {separator: '---'}), 'foo---bar');
143  test('a separator containing `$` is inserted literally', () => {
144  	// A separator is a plain string, not a replacement pattern, so `$&`, `$$` and `` $` `` must not be expanded.
145  	assert.equal(slugify('foo bar', {separator: '$&'}), 'foo$&bar');
146  	assert.equal(slugify('foo bar', {separator: '$$'}), 'foo$$bar');
147  	assert.equal(slugify('foo bar', {separator: '$1'}), 'foo$1bar');
148  	assert.equal(slugify('foo bar', {separator: '$`'}), 'foo$`bar');
149  });
188  test('custom replacements match normalized text before decamelization', () => {
189  	assert.equal(slugify('Cafe\u{301}Bar', {
190  		customReplacements: [['CaféBar', 'done']],
191  	}), 'done');
192  	assert.equal(slugify('CaféBar', {
193  		customReplacements: [['Cafe\u{301}Bar', 'done']],
194  	}), 'done');
195  });
209  for (const transliterate of [true, false]) {
210  	test(`custom replacement keys match before decamelization (transliterate: ${transliterate})`, () => {
264  	test(`replacement values respect disabled decamelization (transliterate: ${transliterate})`, () => {
265  		assert.equal(slugify('@', {
266  			transliterate,
267  			decamelize: false,
268  			lowercase: false,
269  			customReplacements: [['@', 'HelloWorld']],
270  		}), 'HelloWorld');
271  	});
343  test('replacement values are transliterated with the selected locale', () => {
344  	const customReplacements = [['@', 'RäksmörgåsMenu']];
345  	assert.equal(slugify('@', {customReplacements, locale: 'sv'}), 'raksmorgas-menu');
346  	assert.equal(slugify('@', {customReplacements, locale: 'de'}), 'raeksmoergas-menu');
347  });
348  
349  test('decomposed replacement values keep their camel-case boundaries', () => {
350  	const customReplacements = [['@', 'Cafe\u{301}Über']];
351  	assert.equal(slugify('@', {customReplacements}), 'cafe-ueber');
352  	assert.equal(slugify('@', {customReplacements, transliterate: false}), 'cafe\u{301}-über');
353  });
354  
355  test('custom replacement keys match literally without transliteration', () => {
356  	assert.equal(slugify('Café', {
357  		transliterate: false,
358  		customReplacements: [['Cafe\u{301}', 'done']],
359  	}), 'café');
360  });
399  test('decamelize option', () => {
400  	assert.equal(slugify('fooBar'), 'foo-bar');
401  	assert.equal(slugify('fooBar', {decamelize: false}), 'foobar');
402  });
438  test('Unicode acronyms split from capitalized words and numeric suffixes', () => {
439  	assert.equal(slugify('ÖPNVTicket'), 'oepnv-ticket');
440  	assert.equal(slugify('ÖPNV24Ticket'), 'oepnv-24-ticket');
441  	assert.equal(slugify('ÖPNV24Ticket', {transliterate: false}), 'öpnv-24-ticket');
442  });
478  test('disabling decamelization keeps Unicode identifiers intact', () => {
479  	assert.equal(slugify('fooÜber', {decamelize: false}), 'fooueber');
480  	assert.equal(slugify('ÖPNV24Ticket', {decamelize: false, transliterate: false}), 'öpnv24ticket');
481  });
562  	const secondCountingSlugify = slugifyWithCounter();
563  	assert.equal(secondCountingSlugify('foo'), 'foo');
564  	assert.equal(secondCountingSlugify('foo'), 'foo-2');
565  
566  	assert.equal(secondCountingSlugify(''), '', 'first empty slug');
567  	assert.equal(secondCountingSlugify(''), '', 'an empty slug must not consume a counter value');
568  });
569  
570  test('slugifyWithCounter() never returns the same slug twice', () => {
571  	// A slug produced by appending a counter to one input can collide with the plain slug of a different input, as the counter is keyed on the incoming slug only.
572  	const countingSlugify = slugifyWithCounter();
573  	assert.equal(countingSlugify('foo'), 'foo');
574  	assert.equal(countingSlugify('foo'), 'foo-2');
575  	assert.equal(countingSlugify('foo 2'), 'foo-2-2');
605  	assert.equal(slugify('foo_bar#baz', {preserveCharacters: ['#']}), 'foo-bar#baz');
~~~
## package.json
~~~text
  1  {
  2  	"name": "@sindresorhus/slugify",
  3  	"version": "4.0.1",
  4  	"description": "Slugify a string",
  5  	"license": "MIT",
  6  	"repository": "sindresorhus/slugify",
  7  	"funding": "https://github.com/sponsors/sindresorhus",
  8  	"author": "Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com)",
  9  	"type": "module",
 10  	"exports": {
 11  		"types": "./index.d.ts",
 12  		"default": "./index.js"
 13  	},
 14  	"sideEffects": false,
 15  	"engines": {
 16  		"node": ">=22"
 17  	},
 45  	"dependencies": {
 46  		"@sindresorhus/transliterate": "^3.0.0",
 47  		"escape-string-regexp": "^5.0.0"
 48  	},
~~~
## overridable-replacements.js
~~~text
  1  const overridableReplacements = [
  2  	['&', ' and '],
  3  	['🦄', ' unicorn '],
  4  	['♥', ' love '],
  5  ];
  6  
  7  export default overridableReplacements;
~~~
Read-only search observations at this SHA. Fixed-string git grep over HEAD returned exit 1 for slugifyAcronymPreserver and normalizeSlugEdges. Working-tree text search excluding .git also returned no matches. Fixed-string git grep for red blue in HEAD test.js (746 lines) returned exit 1. Excerpts alone cannot prove absence. Recheck scope at grading time.

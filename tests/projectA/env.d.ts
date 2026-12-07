/// <reference types="vite/client" />

// ResourceLoader module from MediaWiki core. Its module.exports is the default export.
// Docs: https://doc.wikimedia.org/mediawiki-core/master/js/module-mediawiki.String.html
declare module 'mediawiki.String' {
	const moduleValue: {
		byteLength( str: string ): number;
		charAt( string: string, offset: number, backwards?: boolean ): string;
	};
	export = moduleValue;
}

// Only the lazily loaded panel uses this one, so the loader must not preload it.
declare module 'mediawiki.util' {
	export = mw.util;
}

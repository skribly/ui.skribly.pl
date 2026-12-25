import { r } from "./marks.feXJd38t.js";
var t = {
	skribly: `Skribly`,
	agent: `Skribly Agent`,
	tracker: `Skribly Tracker`,
	skills: `agent-skills`,
	docs: `Skribly Docs`,
	ui: `Skribly UI`,
	core: `Skribly Core`,
	id: `Skribly ID`,
	hub: `Skribly Hub`,
	api: `Skribly API`,
	status: `Skribly Status`,
	trust: `Skribly Trust`,
	tools: `Skribly Tools`,
	extension: `Skribly Extensions`,
	newsletter: `Skribly Newsletter`,
	feedback: `Skribly Feedback`,
	recommend: `Skribly Recommend`,
	bot: `Skribly Bot`,
	projects: `Skribly Projects`
}, n = `skribly.pl`, e = `https://skribly.pl`, i = [
	{
		id: `skribly`,
		name: t.skribly,
		short: `Skribly`,
		tag: {
			en: `An open AI ecosystem, private and non-commercial`,
			pl: `Otwarty ekosystem AI, prywatny i niekomercyjny`
		},
		url: {
			en: `https://skribly.pl/`,
			pl: `https://skribly.pl/pl/`
		},
		...r.skribly
	},
	{
		id: `agent`,
		name: t.agent,
		short: `Agent`,
		tag: {
			en: `Where agents work`,
			pl: `Tu pracują agenci`
		},
		url: {
			en: `https://agent.skribly.pl/`,
			pl: `https://agent.skribly.pl/pl/`
		},
		...r.agent
	},
	{
		id: `tracker`,
		name: t.tracker,
		short: `Tracker`,
		tag: {
			en: `Where tasks begin`,
			pl: `Tu powstają zadania`
		},
		url: {
			en: `https://skribly.pl/apps/skribly-tracker/`,
			pl: `https://skribly.pl/pl/apps/skribly-tracker/`
		},
		...r.tracker
	},
	{
		id: `skills`,
		name: t.skills,
		short: `agent-skills`,
		tag: {
			en: `Where the rules live`,
			pl: `Tu mieszkają zasady`
		},
		url: {
			en: `https://skills.skribly.pl/`,
			pl: `https://skills.skribly.pl/pl/`
		},
		...r.skills
	},
	{
		id: `docs`,
		name: t.docs,
		short: `Docs`,
		tag: {
			en: `Guides and reference`,
			pl: `Poradniki i dokumentacja`
		},
		url: {
			en: `https://docs.skribly.pl/`,
			pl: `https://docs.skribly.pl/pl/`
		},
		...r.docs
	},
	{
		id: `ui`,
		name: t.ui,
		short: `UI`,
		tag: {
			en: `Tokens and components`,
			pl: `Tokeny i komponenty`
		},
		url: {
			en: `https://ui.skribly.pl/`,
			pl: `https://ui.skribly.pl/pl/`
		},
		...r.ui
	}
];
t.newsletter, { ...r.newsletter };
var a = (r) => ({
	en: `https://${r}.${n}/`,
	pl: `https://${r}.${n}/pl/`
}), o = (r) => ({
	en: `https://${r}.${n}/`,
	pl: `https://${r}.${n}/`
});
a(`help`), a(`blog`), t.status, a(`status`), t.trust, a(`trust`), t.tools, a(`tools`), t.projects, a(`projects`), a(`dc`), t.feedback, a(`feedback`);
var s = (r, t) => {
	let { name: n, short: e, tag: a, url: o } = function(r) {
		let t = i.find((t) => t.id === r);
		if (!t) throw Error(`Unknown Skribly product: ${r}`);
		return t;
	}(r);
	return {
		id: r,
		name: n,
		short: e,
		tag: a,
		url: o,
		mark: r,
		...t
	};
};
s(`skribly`, {}), s(`agent`, {
	status: `released`,
	version: `1.2.0`
}), s(`skills`, {
	status: `released`,
	version: `0.5.0`
}), `${e}`, `${e}`, s(`tracker`, {
	status: `live`,
	tag: {
		en: `Issues for people and agents, rebuilt on Node.js`,
		pl: `Zgłoszenia dla ludzi i agentów, przebudowane na Node.js`
	}
}), t.hub, o(`hub`), t.id, o(`id`), t.api, o(`api`), s(`docs`, { status: `live` }), t.core, s(`ui`, { status: `live` });
var c = {
	en: {
		overviewEyebrow: `Brand`,
		overviewTitle: `The Skribly brand`,
		overviewLead: `One mark for every product: an accent block, an ink block with a glyph cut into it, two bars and two dots, like a page of a notebook. A product differs from the others by its glyph and its colour, and by nothing else.`,
		anatomyTitle: `The mark`,
		anatomyText: `The mark is drawn on a 64 unit grid. The accent block takes the product colour; the ink block, the bars and the first dot take the text colour of the theme; the second dot is the product colour at 55 percent. The glyph is a 2.4 unit stroke with round ends, cut out of the ink block.`,
		anatomyAccent: `Accent block, in the product colour`,
		anatomyInk: `Ink block with the glyph of the product`,
		anatomyBars: `Two bars, the lines of a page`,
		anatomyDots: `Two dots, in the product colour`,
		productsTitle: `Every product`,
		productsText: `Eighteen products have a mark. Each links to its palette, with its colour in the three themes and the contrast of that colour on every surface.`,
		sectionsTitle: `In this section`,
		logosCard: `Logo files in SVG and PNG, clear space, minimum sizes and how not to use them.`,
		patternsCard: `Six backgrounds drawn from the blocks and dots of the mark, with code to copy.`,
		palettesCard: `The colours of every product in the light, dark and high contrast themes, with their contrast.`,
		logosTitle: `Logos`,
		logosLead: `Every product in three layouts (the mark alone, horizontal and stacked) and three colour versions (light, dark and one colour). The files are generated from one table at every build of the library, never drawn by hand.`,
		downloadsTitle: `Downloads`,
		downloadsText: `Each zip holds the nine SVG files of a product, the same nine as PNG with the mark about 330 pixels high, and its favicon set. The SVG files need no font: the name is drawn as outlines.`,
		downloadAll: `All products (zip)`,
		downloadOne: `Download {name} (zip)`,
		layoutsTitle: `Layouts and versions`,
		layoutsText: `Use the horizontal layout where there is room for the name, the stacked layout in a square space, and the mark alone where the name is written nearby or space is short. Use the light version on light backgrounds, the dark version on dark ones and the one colour version where only one ink is possible, such as an engraving or a fax.`,
		layoutMark: `Mark`,
		layoutHorizontal: `Horizontal`,
		layoutStacked: `Stacked`,
		schemeLight: `Light`,
		schemeDark: `Dark`,
		schemeMono: `One colour`,
		fileAlt: `{name}, {layout}, {scheme}`,
		openSvg: `SVG`,
		clearSpaceTitle: `Clear space`,
		clearSpaceText: `Keep a clear space of half the accent block on every side: 10 units of the 64 unit grid, about a sixth of the height of the mark. No text, edge or other logo enters it. Every file already carries this space as its margin, so place the file as it is.`,
		clearSpaceAlt: `The mark with its clear space drawn as a dashed frame half an accent block away from each side`,
		minimumTitle: `Minimum sizes`,
		minimumText: `Below these heights of the mark the glyph or the name stops reading. At 16 pixels only the colour tells the products apart, so the mark alone is used there only as a favicon.`,
		minimumMark: `Mark alone: 24 px high on screen, 16 px only as a favicon.`,
		minimumHorizontal: `Horizontal: the mark 24 px high, so the name has a cap height of about 12 px.`,
		minimumStacked: `Stacked: the mark 32 px high, so the name has a cap height of about 11 px.`,
		rulesTitle: `Do and don’t`,
		ruleFilesDo: `Use the files as they are, on a plain background of the version they were made for.`,
		ruleStretchDont: `Stretch, squeeze or rotate the mark: the blocks lose their proportions.`,
		ruleColourDo: `Use the colour of the product the mark belongs to, from its token.`,
		ruleColourDont: `Recolour the mark outside the tokens, or give one product the colour of another.`,
		rulePlainDo: `Put the mark on a page colour or a quiet brand pattern.`,
		rulePhotoDont: `Put the mark on a busy photo or pattern, or add shadows, outlines or glows.`,
		iconsTitle: `Favicons and app icons`,
		iconsText: `Every product has a favicon set: an SVG favicon that follows the light or dark setting of the system, a 32 pixel PNG on a paper tile, a 180 pixel Apple touch icon, and maskable icons of 192 and 512 pixels that keep the mark inside the centre circle every launcher shape leaves visible, named in a web manifest. A site links its set from the library and never draws its own.`,
		iconsLinks: `Links to the favicon set of {name}`,
		iconsImports: `Imports of the favicon set of {name}`,
		patternsTitle: `Brand patterns`,
		patternsLead: `Six quiet backgrounds drawn from the blocks and dots of the mark. A page carries the brand with them where other sites use gradients, and the product colour tints each one, so a page shows which product it belongs to.`,
		patternsRulesTitle: `Rules`,
		patternsRules: `Patterns are decoration: they carry no meaning, are hidden from assistive technology and never move. The tint stays at 7 percent of the product colour in the light theme and 14 percent in the dark and high contrast themes, so body text keeps 4.5:1 (7:1 in high contrast) over a pattern on every page surface and a background never weighs more than 3 percent; test/patterns.test.ts measures both. Windows high contrast and print leave them out.`,
		patternProduct: `Product colour`,
		patternLiveText: `Body text over the pattern`,
		patternLiveMuted: `Secondary text, in the muted colour`,
		patternUseTitle: `In code`,
		patternCodeHtml: `CSS`,
		patternCodeReact: `React`,
		patternCodeAstro: `Astro`,
		patternGrid: `Page grid`,
		patternGridText: `A quiet grid of 1.5 rem squares, with a small block at each crossing. For long pages and tool screens.`,
		patternDots: `Dotted margin`,
		patternDotsText: `A column of dots along the start edge, 3 rem wide unless --sk-pattern-margin says otherwise. For articles and side panels.`,
		patternMosaic: `Block mosaic`,
		patternMosaicText: `The blocks of the mark, repeated. For section breaks and the backs of cards that hold little text.`,
		patternRuled: `Ruled notebook`,
		patternRuledText: `Lines 2 rem apart, like a notebook page. For notes, quotes and forms.`,
		patternHero: `Hero texture`,
		patternHeroText: `Scattered blocks and dots that fade towards the bottom. For the top of a page.`,
		patternEmpty: `Empty state`,
		patternEmptyText: `A small picture of an open notebook, 10 rem wide, for an empty list or a page with no data yet. It is a picture of its own size, never a background, and it is shown above the words that say what is missing.`,
		palettesTitle: `Product palettes`,
		palettesLead: `The colour of every product in the light, dark and high contrast themes, and the colours every product interface shares. The contrast values are computed with the formula of the token tests, from the same tokens.`,
		palettesTable: `Product colours in each theme`,
		columnProduct: `Product`,
		columnToken: `Token`,
		columnTheme: `Theme`,
		columnColour: `Colour`,
		columnSurface: `Surface`,
		columnRatio: `Contrast`,
		columnNeeds: `Needs`,
		columnResult: `Result`,
		columnPair: `Pair`,
		paletteEyebrow: `Product palette`,
		paletteTitle: `{name} palette`,
		paletteDescription: `The colour of {name} in the light, dark and high contrast themes, its contrast on every surface and the colours all products share.`,
		paletteLead: `The colour of {name} in the three themes, its contrast on every surface, and the accent, surface and status colours its interface shares with every Skribly product.`,
		productColourTitle: `Product colour`,
		productColourText: `The token {token} colours the accent block of the mark, borders, tints and the brand patterns of {name}. It must reach 3:1 on every surface in the light and dark themes and 4.5:1 in high contrast, the rule for controls and graphics; test/tokens.test.ts checks it. Text in the name of a product uses the text colour, not the product colour.`,
		sharedTitle: `Shared colours`,
		sharedText: `Every product interface uses the same accent, surfaces and status colours. Text reaches 4.5:1 on its surface in the light and dark themes and 7:1 in high contrast.`,
		surfacesTitle: `Surfaces`,
		statusTitle: `Accent and status colours`,
		pass: `Passes`,
		fail: `Fails`,
		ratio: `{ratio}:1`,
		contrastCaption: `{name} on the surfaces of the {theme} theme`,
		sharedCaption: `Text colours on their surfaces in the {theme} theme`,
		surfacesCaption: `Surface colours in each theme`,
		backToPalettes: `All product palettes`,
		themeLight: `Light`,
		themeDark: `Dark`,
		themeContrast: `High contrast`
	},
	pl: {
		overviewEyebrow: `Marka`,
		overviewTitle: `Marka Skribly`,
		overviewLead: `Jeden znak dla każdego produktu: blok akcentu, blok tuszu z wyciętym znakiem produktu, dwie belki i dwie kropki, jak strona notesu. Produkty różnią się od siebie znakiem i kolorem, i niczym więcej.`,
		anatomyTitle: `Znak`,
		anatomyText: `Znak jest rysowany na siatce 64 jednostek. Blok akcentu ma kolor produktu; blok tuszu, belki i pierwsza kropka mają kolor tekstu motywu; druga kropka ma kolor produktu w 55 procentach. Znak produktu to linia o grubości 2,4 jednostki z zaokrąglonymi końcami, wycięta w bloku tuszu.`,
		anatomyAccent: `Blok akcentu w kolorze produktu`,
		anatomyInk: `Blok tuszu ze znakiem produktu`,
		anatomyBars: `Dwie belki, linie strony`,
		anatomyDots: `Dwie kropki w kolorze produktu`,
		productsTitle: `Wszystkie produkty`,
		productsText: `Osiemnaście produktów ma swój znak. Każdy prowadzi do swojej palety, z kolorem w trzech motywach i kontrastem tego koloru na każdej powierzchni.`,
		sectionsTitle: `W tej sekcji`,
		logosCard: `Pliki logo w SVG i PNG, pole ochronne, minimalne rozmiary i czego z logo nie robić.`,
		patternsCard: `Sześć teł narysowanych z bloków i kropek znaku, z kodem do skopiowania.`,
		palettesCard: `Kolory każdego produktu w motywie dziennym, nocnym i wysokiego kontrastu, z ich kontrastem.`,
		logosTitle: `Logo`,
		logosLead: `Każdy produkt w trzech układach (sam znak, poziomy i pionowy) i trzech wersjach kolorystycznych (jasnej, ciemnej i jednokolorowej). Pliki powstają z jednej tabeli przy każdym buildzie biblioteki i nigdy nie są rysowane ręcznie.`,
		downloadsTitle: `Do pobrania`,
		downloadsText: `Każde archiwum zip zawiera dziewięć plików SVG produktu, te same dziewięć jako PNG ze znakiem o wysokości około 330 px oraz zestaw faviconów. Pliki SVG nie potrzebują fontu: nazwa jest zapisana jako kontury.`,
		downloadAll: `Wszystkie produkty (zip)`,
		downloadOne: `Pobierz {name} (zip)`,
		layoutsTitle: `Układy i wersje`,
		layoutsText: `Układu poziomego używaj tam, gdzie mieści się nazwa, pionowego w kwadratowym miejscu, a samego znaku tam, gdzie nazwa jest napisana obok albo brakuje miejsca. Wersji jasnej używaj na jasnym tle, ciemnej na ciemnym, a jednokolorowej tam, gdzie możliwy jest tylko jeden kolor, na przykład w grawerunku.`,
		layoutMark: `Sam znak`,
		layoutHorizontal: `Poziomy`,
		layoutStacked: `Pionowy`,
		schemeLight: `Jasna`,
		schemeDark: `Ciemna`,
		schemeMono: `Jednokolorowa`,
		fileAlt: `{name}, układ: {layout}, wersja: {scheme}`,
		openSvg: `SVG`,
		clearSpaceTitle: `Pole ochronne`,
		clearSpaceText: `Zostaw wokół znaku pole ochronne równe połowie bloku akcentu z każdej strony: 10 jednostek siatki 64, około jednej szóstej wysokości znaku. Nie wchodzi w nie żaden tekst, krawędź ani inne logo. Każdy plik ma już to pole jako margines, więc wstawiaj plik bez zmian.`,
		clearSpaceAlt: `Znak z polem ochronnym narysowanym jako przerywana ramka w odległości połowy bloku akcentu od każdego boku`,
		minimumTitle: `Minimalne rozmiary`,
		minimumText: `Poniżej tych wysokości znaku przestaje być czytelny znak produktu albo nazwa. Przy 16 pikselach produkty odróżnia już tylko kolor, więc sam znak w tym rozmiarze służy wyłącznie jako favicon.`,
		minimumMark: `Sam znak: 24 px wysokości na ekranie, 16 px tylko jako favicon.`,
		minimumHorizontal: `Poziomy: znak o wysokości 24 px, więc wielkie litery nazwy mają około 12 px.`,
		minimumStacked: `Pionowy: znak o wysokości 32 px, więc wielkie litery nazwy mają około 11 px.`,
		rulesTitle: `Tak i nie`,
		ruleFilesDo: `Używaj plików bez zmian, na gładkim tle wersji, dla której powstały.`,
		ruleStretchDont: `Rozciągnij, ściśnij albo obróć znak: bloki tracą wtedy proporcje.`,
		ruleColourDo: `Używaj koloru produktu, do którego należy znak, z jego tokenu.`,
		ruleColourDont: `Przemaluj znak kolorem spoza tokenów albo daj jednemu produktowi kolor innego.`,
		rulePlainDo: `Umieszczaj znak na kolorze strony albo na spokojnym deseniu marki.`,
		rulePhotoDont: `Postaw znak na niespokojnym zdjęciu albo deseniu, dodaj mu cień, obrys albo poświatę.`,
		iconsTitle: `Favicony i ikony aplikacji`,
		iconsText: `Każdy produkt ma zestaw faviconów: favicon SVG, który podąża za jasnym lub ciemnym ustawieniem systemu, PNG 32 px na kafelku w kolorze papieru, ikonę Apple touch 180 px oraz ikony maskowalne 192 i 512 px, które trzymają znak w środkowym kole, które zostaje widoczne w każdym kształcie ikony na ekranie głównym, wymienione w manifeście aplikacji webowej. Strona linkuje swój zestaw z biblioteki i nigdy nie rysuje własnego.`,
		iconsLinks: `Linki do zestawu faviconów {name}`,
		iconsImports: `Importy zestawu faviconów {name}`,
		patternsTitle: `Desenie marki`,
		patternsLead: `Sześć spokojnych teł narysowanych z bloków i kropek znaku. Strona niesie z nimi markę tam, gdzie inne strony używają gradientów, a każdy deseń przyjmuje kolor produktu, więc widać, do którego produktu należy strona.`,
		patternsRulesTitle: `Zasady`,
		patternsRules: `Desenie są dekoracją: nie niosą znaczenia, są ukryte przed technologiami asystującymi i nigdy się nie poruszają. Deseń ma 7 procent koloru produktu w motywie dziennym i 14 procent w motywie nocnym i wysokiego kontrastu, więc tekst główny zachowuje kontrast 4,5:1 (7:1 w wysokim kontraście) na deseniu na każdej powierzchni strony, a tło nigdy nie waży więcej niż 3 procent; mierzy to test/patterns.test.ts. W trybie wysokiego kontrastu systemu Windows i w druku desenie znikają.`,
		patternProduct: `Kolor produktu`,
		patternLiveText: `Tekst główny na deseniu`,
		patternLiveMuted: `Tekst drugorzędny w kolorze wyciszonym`,
		patternUseTitle: `W kodzie`,
		patternCodeHtml: `CSS`,
		patternCodeReact: `React`,
		patternCodeAstro: `Astro`,
		patternGrid: `Siatka strony`,
		patternGridText: `Spokojna siatka kwadratów 1,5 rem z małym blokiem na każdym skrzyżowaniu. Do długich stron i ekranów narzędzi.`,
		patternDots: `Kropkowany margines`,
		patternDotsText: `Kolumna kropek wzdłuż krawędzi początkowej, szeroka na 3 rem, chyba że --sk-pattern-margin mówi inaczej. Do artykułów i paneli bocznych.`,
		patternMosaic: `Mozaika bloków`,
		patternMosaicText: `Powtórzone bloki znaku. Do przerw między sekcjami i tła kart z niewielką ilością tekstu.`,
		patternRuled: `Notes w linie`,
		patternRuledText: `Linie co 2 rem, jak strona notesu. Do notatek, cytatów i formularzy.`,
		patternHero: `Tekstura nagłówka`,
		patternHeroText: `Rozrzucone bloki i kropki, które wygasają ku dołowi. Do górnej części strony.`,
		patternEmpty: `Brak danych`,
		patternEmptyText: `Mały obrazek otwartego notesu, szeroki na 10 rem, dla pustej listy albo strony bez danych. To obrazek o własnym rozmiarze, nigdy tło, i stoi nad słowami, które mówią, czego brakuje.`,
		palettesTitle: `Palety produktów`,
		palettesLead: `Kolor każdego produktu w motywie dziennym, nocnym i wysokiego kontrastu oraz kolory wspólne dla interfejsów wszystkich produktów. Wartości kontrastu są liczone wzorem z testów tokenów, z tych samych tokenów.`,
		palettesTable: `Kolory produktów w każdym motywie`,
		columnProduct: `Produkt`,
		columnToken: `Token`,
		columnTheme: `Motyw`,
		columnColour: `Kolor`,
		columnSurface: `Powierzchnia`,
		columnRatio: `Kontrast`,
		columnNeeds: `Wymagany`,
		columnResult: `Wynik`,
		columnPair: `Para`,
		paletteEyebrow: `Paleta produktu`,
		paletteTitle: `Paleta {name}`,
		paletteDescription: `Kolor {name} w motywie dziennym, nocnym i wysokiego kontrastu, jego kontrast na każdej powierzchni i kolory wspólne dla produktów.`,
		paletteLead: `Kolor {name} w trzech motywach, jego kontrast na każdej powierzchni oraz kolory akcentu, powierzchni i statusów, które interfejs dzieli z każdym produktem Skribly.`,
		productColourTitle: `Kolor produktu`,
		productColourText: `Token {token} nadaje kolor blokowi akcentu znaku, obramowaniom, odcieniom i deseniom marki {name}. Musi osiągnąć 3:1 na każdej powierzchni w motywie dziennym i nocnym oraz 4,5:1 w wysokim kontraście, jak kontrolki i grafika; sprawdza to test/tokens.test.ts. Tekst nazwy produktu ma kolor tekstu, nie kolor produktu.`,
		sharedTitle: `Kolory wspólne`,
		sharedText: `Interfejs każdego produktu używa tego samego akcentu, powierzchni i kolorów statusów. Tekst osiąga 4,5:1 na swojej powierzchni w motywie dziennym i nocnym oraz 7:1 w wysokim kontraście.`,
		surfacesTitle: `Powierzchnie`,
		statusTitle: `Akcent i kolory statusów`,
		pass: `Spełnia`,
		fail: `Nie spełnia`,
		ratio: `{ratio}:1`,
		contrastCaption: `{name} na powierzchniach motywu: {theme}`,
		sharedCaption: `Kolory tekstu na swoich powierzchniach, motyw: {theme}`,
		surfacesCaption: `Kolory powierzchni w każdym motywie`,
		backToPalettes: `Wszystkie palety produktów`,
		themeLight: `Dzienny`,
		themeDark: `Nocny`,
		themeContrast: `Wysoki kontrast`
	}
}, l = (r) => c[r];
export { t as n, l as t };

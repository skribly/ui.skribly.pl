import { r as e } from "./rolldown-runtime.XKyaHtl9.js";
import { At as t, H as n, Ht as r, Jt as i, Mt as a, Pt as o, Rt as s, U as c, Ut as l, Vt as ee, Wt as te, X as u, Yt as d, Zt as f, at as p, en as m, j as h, mt as g, qt as _, rn as v, tt as y, v as b, wt as x, x as S } from "./useOverflow.7j_41BBS.js";
import { r as C, t as w } from "./useFormReset.B-_g8wwV.js";
import { c as T, n as E } from "./Autocomplete.CNndoq1L.js";
import { c as ne, i as D, o as O } from "./useFormValidation.B_U_AIbJ.js";
import { n as k } from "./Group.DnvAwul0.js";
import { n as A, t as j } from "./useTextField.CN1Fkbz1.js";
import { n as re, o as M, r as N, s as ie } from "./ListBox.B4StHPdN.js";
import { d as P, i as ae, l as F } from "./Dialog.DONF57wZ.js";
import { n as I } from "./Text.diwsWZcL.js";
import { n as L } from "./ariaHideOutside.BZq-oB49.js";
import { a as R, n as z } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { t as B } from "./useEvent.DQu36jy-.js";
import { n as V } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { a as H, d as oe } from "./useCollection.Bt84NdY_.js";
import { t as U } from "./useUpdateEffect.xGlqOFQC.js";
import { n as W } from "./react-dom.B9zIfLd2.js";
import { n as G } from "./CollectionBuilder.DeELan4F.js";
import { r as K, t as se } from "./useListState.BwBvl_vl.js";
import { r as q, t as ce } from "./useOverlayTriggerState.pfFp3TQR.js";
import { t as le } from "./useControlledState.DijOhE0s.js";
import { t as ue } from "./useFilter.C_Mta515.js";
var J = {};
J = {
	buttonLabel: `عرض المقترحات`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{62E}\u{64A}\u{627}\u{631}`,
		other: () => `${t.number(e.optionCount)} \u{62E}\u{64A}\u{627}\u{631}\u{627}\u{62A}`
	})} \u{645}\u{62A}\u{627}\u{62D}\u{629}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{627}\u{644}\u{645}\u{62C}\u{645}\u{648}\u{639}\u{629} \u{627}\u{644}\u{645}\u{62F}\u{62E}\u{644}\u{629} ${e.groupTitle}, \u{645}\u{639} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{62E}\u{64A}\u{627}\u{631}`,
			other: () => `${t.number(e.groupCount)} \u{62E}\u{64A}\u{627}\u{631}\u{627}\u{62A}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, محدد`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `مقترحات`,
	selectedAnnouncement: (e) => `${e.optionText}\u{60C} \u{645}\u{62D}\u{62F}\u{62F}`
};
var de = {};
de = {
	buttonLabel: `Покажи предложения`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{43E}\u{43F}\u{446}\u{438}\u{44F}`,
		other: () => `${t.number(e.optionCount)} \u{43E}\u{43F}\u{446}\u{438}\u{438}`
	})} \u{43D}\u{430} \u{440}\u{430}\u{437}\u{43F}\u{43E}\u{43B}\u{43E}\u{436}\u{435}\u{43D}\u{438}\u{435}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{412}\u{44A}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{430} \u{433}\u{440}\u{443}\u{43F}\u{430} ${e.groupTitle}, \u{441} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{43E}\u{43F}\u{446}\u{438}\u{44F}`,
			other: () => `${t.number(e.groupCount)} \u{43E}\u{43F}\u{446}\u{438}\u{438}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, избрани`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Предложения`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{438}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{438}`
};
var fe = {};
fe = {
	buttonLabel: `Zobrazit doporučení`,
	countAnnouncement: (e, t) => `K dispozici ${t.plural(e.optionCount, {
		one: () => `je ${t.number(e.optionCount)} mo\u{17E}nost`,
		other: () => `jsou/je ${t.number(e.optionCount)} mo\u{17E}nosti/-\xed`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Zadan\xe1 skupina \u{201E}${e.groupTitle}\u{201C} ${t.plural(e.groupCount, {
			one: () => `s ${t.number(e.groupCount)} mo\u{17E}nost\xed`,
			other: () => `se ${t.number(e.groupCount)} mo\u{17E}nostmi`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: ` (vybráno)`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Návrhy`,
	selectedAnnouncement: (e) => `${e.optionText}, vybr\xe1no`
};
var pe = {};
pe = {
	buttonLabel: `Vis forslag`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} mulighed tilg\xe6ngelig`,
		other: () => `${t.number(e.optionCount)} muligheder tilg\xe6ngelige`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Angivet gruppe ${e.groupTitle}, med ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} mulighed`,
			other: () => `${t.number(e.groupCount)} muligheder`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, valgt`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Forslag`,
	selectedAnnouncement: (e) => `${e.optionText}, valgt`
};
var me = {};
me = {
	buttonLabel: `Empfehlungen anzeigen`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} Option`,
		other: () => `${t.number(e.optionCount)} Optionen`
	})} verf\xfcgbar.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Eingetretene Gruppe ${e.groupTitle}, mit ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} Option`,
			other: () => `${t.number(e.groupCount)} Optionen`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, ausgewählt`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Empfehlungen`,
	selectedAnnouncement: (e) => `${e.optionText}, ausgew\xe4hlt`
};
var he = {};
he = {
	buttonLabel: `Προβολή προτάσεων`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AE}`,
		other: () => `${t.number(e.optionCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AD}\u{3C2} `
	})} \u{3B4}\u{3B9}\u{3B1}\u{3B8}\u{3AD}\u{3C3}\u{3B9}\u{3BC}\u{3B5}\u{3C2}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{395}\u{3B9}\u{3C3}\u{3B1}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3BF}\u{3BC}\u{3AC}\u{3B4}\u{3B1} ${e.groupTitle}, \u{3BC}\u{3B5} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AE}`,
			other: () => `${t.number(e.groupCount)} \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3BF}\u{3B3}\u{3AD}\u{3C2}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, επιλεγμένο`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Προτάσεις`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3AD}\u{3C7}\u{3B8}\u{3B7}\u{3BA}\u{3B5}`
};
var Y = {};
Y = {
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Entered group ${e.groupTitle}, with ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} option`,
			other: () => `${t.number(e.groupCount)} options`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selected`,
		other: ``
	}, e.isSelected)}`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} option`,
		other: () => `${t.number(e.optionCount)} options`
	})} available.`,
	selectedAnnouncement: (e) => `${e.optionText}, selected`,
	buttonLabel: `Show suggestions`,
	listboxLabel: `Suggestions`
};
var X = {};
X = {
	buttonLabel: `Mostrar sugerencias`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opci\xf3n`,
		other: () => `${t.number(e.optionCount)} opciones`
	})} disponible(s).`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Se ha unido al grupo ${e.groupTitle}, con ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opci\xf3n`,
			other: () => `${t.number(e.groupCount)} opciones`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, seleccionado`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugerencias`,
	selectedAnnouncement: (e) => `${e.optionText}, seleccionado`
};
var Z = {};
Z = {
	buttonLabel: `Kuva soovitused`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} valik`,
		other: () => `${t.number(e.optionCount)} valikud`
	})} saadaval.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Sisestatud r\xfchm ${e.groupTitle}, valikuga ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} valik`,
			other: () => `${t.number(e.groupCount)} valikud`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, valitud`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Soovitused`,
	selectedAnnouncement: (e) => `${e.optionText}, valitud`
};
var ge = {};
ge = {
	buttonLabel: `Näytä ehdotukset`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} vaihtoehto`,
		other: () => `${t.number(e.optionCount)} vaihtoehtoa`
	})} saatavilla.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Siirtyi ryhm\xe4\xe4n ${e.groupTitle}, jossa ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} vaihtoehto`,
			other: () => `${t.number(e.groupCount)} vaihtoehtoa`
		})}.`,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, valittu`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Ehdotukset`,
	selectedAnnouncement: (e) => `${e.optionText}, valittu`
};
var _e = {};
_e = {
	buttonLabel: `Afficher les suggestions`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} option`,
		other: () => `${t.number(e.optionCount)} options`
	})} disponible(s).`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Groupe ${e.groupTitle} rejoint, avec ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} option`,
			other: () => `${t.number(e.groupCount)} options`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, sélectionné(s)`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Suggestions`,
	selectedAnnouncement: (e) => `${e.optionText}, s\xe9lectionn\xe9`
};
var Q = {};
Q = {
	buttonLabel: `הצג הצעות`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `\u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5EA} ${t.number(e.optionCount)}`,
		other: () => `${t.number(e.optionCount)} \u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5D9}\u{5D5}\u{5EA}`
	})} \u{5D1}\u{5DE}\u{5E6}\u{5D1} \u{5D6}\u{5DE}\u{5D9}\u{5DF}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{5E0}\u{5DB}\u{5E0}\u{5E1} \u{5DC}\u{5E7}\u{5D1}\u{5D5}\u{5E6}\u{5D4} ${e.groupTitle}, \u{5E2}\u{5DD} ${t.plural(e.groupCount, {
			one: () => `\u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5EA} ${t.number(e.groupCount)}`,
			other: () => `${t.number(e.groupCount)} \u{5D0}\u{5E4}\u{5E9}\u{5E8}\u{5D5}\u{5D9}\u{5D5}\u{5EA}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, נבחר`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `הצעות`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{5E0}\u{5D1}\u{5D7}\u{5E8}`
};
var ve = {};
ve = {
	buttonLabel: `Prikaži prijedloge`,
	countAnnouncement: (e, t) => `Dostupno jo\u{161}: ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcija`,
		other: () => `${t.number(e.optionCount)} opcije/a`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Unesena skupina ${e.groupTitle}, s ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opcijom`,
			other: () => `${t.number(e.groupCount)} opcije/a`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, odabranih`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Prijedlozi`,
	selectedAnnouncement: (e) => `${e.optionText}, odabrano`
};
var ye = {};
ye = {
	buttonLabel: `Javaslatok megjelenítése`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} lehet\u{151}s\xe9g`,
		other: () => `${t.number(e.optionCount)} lehet\u{151}s\xe9g`
	})} \xe1ll rendelkez\xe9sre.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Bel\xe9pett a(z) ${e.groupTitle} csoportba, amely ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} lehet\u{151}s\xe9get`,
			other: () => `${t.number(e.groupCount)} lehet\u{151}s\xe9get`
		})} tartalmaz. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, kijelölve`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Javaslatok`,
	selectedAnnouncement: (e) => `${e.optionText}, kijel\xf6lve`
};
var be = {};
be = {
	buttonLabel: `Mostra suggerimenti`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opzione disponibile`,
		other: () => `${t.number(e.optionCount)} opzioni disponibili`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Ingresso nel gruppo ${e.groupTitle}, con ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opzione`,
			other: () => `${t.number(e.groupCount)} opzioni`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selezionato`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Suggerimenti`,
	selectedAnnouncement: (e) => `${e.optionText}, selezionato`
};
var xe = {};
xe = {
	buttonLabel: `候補を表示`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`,
		other: () => `${t.number(e.optionCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`
	})}\u{3092}\u{5229}\u{7528}\u{3067}\u{304D}\u{307E}\u{3059}\u{3002}`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{5165}\u{529B}\u{3055}\u{308C}\u{305F}\u{30B0}\u{30EB}\u{30FC}\u{30D7} ${e.groupTitle}\u{3001}${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`,
			other: () => `${t.number(e.groupCount)} \u{500B}\u{306E}\u{30AA}\u{30D7}\u{30B7}\u{30E7}\u{30F3}`
		})}\u{3092}\u{542B}\u{3080}\u{3002}`,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `、選択済み`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `候補`,
	selectedAnnouncement: (e) => `${e.optionText}\u{3001}\u{9078}\u{629E}\u{6E08}\u{307F}`
};
var Se = {};
Se = {
	buttonLabel: `제안 사항 표시`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)}\u{AC1C} \u{C635}\u{C158}`,
		other: () => `${t.number(e.optionCount)}\u{AC1C} \u{C635}\u{C158}`
	})}\u{C744} \u{C0AC}\u{C6A9}\u{D560} \u{C218} \u{C788}\u{C2B5}\u{B2C8}\u{B2E4}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{C785}\u{B825}\u{D55C} \u{ADF8}\u{B8F9} ${e.groupTitle}, ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)}\u{AC1C} \u{C635}\u{C158}`,
			other: () => `${t.number(e.groupCount)}\u{AC1C} \u{C635}\u{C158}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 선택됨`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `제안`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{C120}\u{D0DD}\u{B428}`
};
var Ce = {};
Ce = {
	buttonLabel: `Rodyti pasiūlymus`,
	countAnnouncement: (e, t) => `Yra ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} parinktis`,
		other: () => `${t.number(e.optionCount)} parinktys (-i\u{173})`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{12E}vesta grup\u{117} ${e.groupTitle}, su ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} parinktimi`,
			other: () => `${t.number(e.groupCount)} parinktimis (-i\u{173})`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, pasirinkta`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Pasiūlymai`,
	selectedAnnouncement: (e) => `${e.optionText}, pasirinkta`
};
var we = {};
we = {
	buttonLabel: `Rādīt ieteikumus`,
	countAnnouncement: (e, t) => `Pieejamo opciju skaits: ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcija`,
		other: () => `${t.number(e.optionCount)} opcijas`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Ievad\u{12B}ta grupa ${e.groupTitle}, ar ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opciju`,
			other: () => `${t.number(e.groupCount)} opcij\u{101}m`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, atlasīta`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Ieteikumi`,
	selectedAnnouncement: (e) => `${e.optionText}, atlas\u{12B}ta`
};
var Te = {};
Te = {
	buttonLabel: `Vis forslag`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} alternativ`,
		other: () => `${t.number(e.optionCount)} alternativer`
	})} finnes.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Angitt gruppe ${e.groupTitle}, med ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} alternativ`,
			other: () => `${t.number(e.groupCount)} alternativer`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, valgt`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Forslag`,
	selectedAnnouncement: (e) => `${e.optionText}, valgt`
};
var Ee = {};
Ee = {
	buttonLabel: `Suggesties weergeven`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} optie`,
		other: () => `${t.number(e.optionCount)} opties`
	})} beschikbaar.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Groep ${e.groupTitle} ingevoerd met ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} optie`,
			other: () => `${t.number(e.groupCount)} opties`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, geselecteerd`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Suggesties`,
	selectedAnnouncement: (e) => `${e.optionText}, geselecteerd`
};
var De = {};
De = {
	buttonLabel: `Wyświetlaj sugestie`,
	countAnnouncement: (e, t) => `dost\u{119}pna/dost\u{119}pne(-nych) ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcja`,
		other: () => `${t.number(e.optionCount)} opcje(-i)`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Do\u{142}\u{105}czono do grupy ${e.groupTitle}, z ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opcj\u{105}`,
			other: () => `${t.number(e.groupCount)} opcjami`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, wybrano`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestie`,
	selectedAnnouncement: (e) => `${e.optionText}, wybrano`
};
var Oe = {};
Oe = {
	buttonLabel: `Mostrar sugestões`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} op\xe7\xe3o`,
		other: () => `${t.number(e.optionCount)} op\xe7\xf5es`
	})} dispon\xedvel.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grupo inserido ${e.groupTitle}, com ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} op\xe7\xe3o`,
			other: () => `${t.number(e.groupCount)} op\xe7\xf5es`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selecionado`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestões`,
	selectedAnnouncement: (e) => `${e.optionText}, selecionado`
};
var ke = {};
ke = {
	buttonLabel: `Apresentar sugestões`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} op\xe7\xe3o`,
		other: () => `${t.number(e.optionCount)} op\xe7\xf5es`
	})} dispon\xedvel.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grupo introduzido ${e.groupTitle}, com ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} op\xe7\xe3o`,
			other: () => `${t.number(e.groupCount)} op\xe7\xf5es`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selecionado`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestões`,
	selectedAnnouncement: (e) => `${e.optionText}, selecionado`
};
var Ae = {};
Ae = {
	buttonLabel: `Afișare sugestii`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} op\u{21B}iune`,
		other: () => `${t.number(e.optionCount)} op\u{21B}iuni`
	})} disponibile.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grup ${e.groupTitle} introdus, cu ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} op\u{21B}iune`,
			other: () => `${t.number(e.groupCount)} op\u{21B}iuni`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selectat`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestii`,
	selectedAnnouncement: (e) => `${e.optionText}, selectat`
};
var je = {};
je = {
	buttonLabel: `Показать предложения`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`,
		other: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{43E}\u{432}`
	})} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{412}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{43D}\u{430}\u{44F} \u{433}\u{440}\u{443}\u{43F}\u{43F}\u{430} ${e.groupTitle}, \u{441} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{43E}\u{43C}`,
			other: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{430}\u{43C}\u{438}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, выбранными`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Предложения`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{432}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43E}`
};
var Me = {};
Me = {
	buttonLabel: `Zobraziť návrhy`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} mo\u{17E}nos\u{165}`,
		other: () => `${t.number(e.optionCount)} mo\u{17E}nosti/-\xed`
	})} k dispoz\xedcii.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Zadan\xe1 skupina ${e.groupTitle}, s ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} mo\u{17E}nos\u{165}ou`,
			other: () => `${t.number(e.groupCount)} mo\u{17E}nos\u{165}ami`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, vybraté`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Návrhy`,
	selectedAnnouncement: (e) => `${e.optionText}, vybrat\xe9`
};
var Ne = {};
Ne = {
	buttonLabel: `Prikaži predloge`,
	countAnnouncement: (e, t) => `Na voljo je ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcija`,
		other: () => `${t.number(e.optionCount)} opcije`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Vnesena skupina ${e.groupTitle}, z ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opcija`,
			other: () => `${t.number(e.groupCount)} opcije`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, izbrano`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Predlogi`,
	selectedAnnouncement: (e) => `${e.optionText}, izbrano`
};
var Pe = {};
Pe = {
	buttonLabel: `Prikaži predloge`,
	countAnnouncement: (e, t) => `Dostupno jo\u{161}: ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcija`,
		other: () => `${t.number(e.optionCount)} opcije/a`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Unesena grupa ${e.groupTitle}, s ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opcijom`,
			other: () => `${t.number(e.groupCount)} optione/a`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, izabranih`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Predlozi`,
	selectedAnnouncement: (e) => `${e.optionText}, izabrano`
};
var Fe = {};
Fe = {
	buttonLabel: `Visa förslag`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} alternativ`,
		other: () => `${t.number(e.optionCount)} alternativ`
	})} tillg\xe4ngliga.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Ingick i gruppen ${e.groupTitle} med ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} alternativ`,
			other: () => `${t.number(e.groupCount)} alternativ`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, valda`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Förslag`,
	selectedAnnouncement: (e) => `${e.optionText}, valda`
};
var Ie = {};
Ie = {
	buttonLabel: `Önerileri göster`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} se\xe7enek`,
		other: () => `${t.number(e.optionCount)} se\xe7enekler`
	})} kullan\u{131}labilir.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Girilen grup ${e.groupTitle}, ile ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} se\xe7enek`,
			other: () => `${t.number(e.groupCount)} se\xe7enekler`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, seçildi`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Öneriler`,
	selectedAnnouncement: (e) => `${e.optionText}, se\xe7ildi`
};
var Le = {};
Le = {
	buttonLabel: `Показати пропозиції`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`,
		other: () => `${t.number(e.optionCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{438}(-\u{456}\u{432})`
	})} \u{434}\u{43E}\u{441}\u{442}\u{443}\u{43F}\u{43D}\u{43E}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{412}\u{432}\u{435}\u{434}\u{435}\u{43D}\u{430} \u{433}\u{440}\u{443}\u{43F}\u{430} ${e.groupTitle}, \u{437} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}`,
			other: () => `${t.number(e.groupCount)} \u{43F}\u{430}\u{440}\u{430}\u{43C}\u{435}\u{442}\u{440}\u{438}(-\u{456}\u{432})`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, вибрано`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Пропозиції`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{432}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{43E}`
};
var Re = {};
Re = {
	buttonLabel: `显示建议`,
	countAnnouncement: (e, t) => `\u{6709} ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{4E2A}\u{9009}\u{9879}`,
		other: () => `${t.number(e.optionCount)} \u{4E2A}\u{9009}\u{9879}`
	})}\u{53EF}\u{7528}\u{3002}`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{8FDB}\u{5165}\u{4E86} ${e.groupTitle} \u{7EC4}\u{FF0C}\u{5176}\u{4E2D}\u{6709} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{4E2A}\u{9009}\u{9879}`,
			other: () => `${t.number(e.groupCount)} \u{4E2A}\u{9009}\u{9879}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 已选择`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `建议`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{5DF2}\u{9009}\u{62E9}`
};
var ze = {};
ze = {
	buttonLabel: `顯示建議`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} \u{9078}\u{9805}`,
		other: () => `${t.number(e.optionCount)} \u{9078}\u{9805}`
	})} \u{53EF}\u{7528}\u{3002}`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `\u{8F38}\u{5165}\u{7684}\u{7FA4}\u{7D44} ${e.groupTitle}, \u{6709} ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} \u{9078}\u{9805}`,
			other: () => `${t.number(e.groupCount)} \u{9078}\u{9805}`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 已選取`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `建議`,
	selectedAnnouncement: (e) => `${e.optionText}, \u{5DF2}\u{9078}\u{53D6}`
};
var Be = {};
Be = {
	"ar-AE": J,
	"bg-BG": de,
	"cs-CZ": fe,
	"da-DK": pe,
	"de-DE": me,
	"el-GR": he,
	"en-US": Y,
	"es-ES": X,
	"et-EE": Z,
	"fi-FI": ge,
	"fr-FR": _e,
	"he-IL": Q,
	"hr-HR": ve,
	"hu-HU": ye,
	"it-IT": be,
	"ja-JP": xe,
	"ko-KR": Se,
	"lt-LT": Ce,
	"lv-LV": we,
	"nb-NO": Te,
	"nl-NL": Ee,
	"pl-PL": De,
	"pt-BR": Oe,
	"pt-PT": ke,
	"ro-RO": Ae,
	"ru-RU": je,
	"sk-SK": Me,
	"sl-SI": Ne,
	"sr-SP": Pe,
	"sv-SE": Fe,
	"tr-TR": Ie,
	"uk-UA": Le,
	"zh-CN": Re,
	"zh-TW": ze
};
var $ = e(W(), 1);
function Ve(e) {
	return e && e.__esModule ? e.default : e;
}
function He(e, n) {
	let { buttonRef: r, popoverRef: i, inputRef: c, listBoxRef: l, keyboardDelegate: ee, layoutDelegate: te, shouldFocusWrap: d, isReadOnly: m, isDisabled: h } = e, _ = (0, $.useRef)(null);
	r ??= _;
	let b = V(Ve(Be), `@react-aria/combobox`), { menuTriggerProps: C, menuProps: E } = F({
		type: `listbox`,
		isDisabled: h || m
	}, n, r);
	M.set(n, { id: E.id });
	let { collection: ne } = n, { disabledKeys: D } = n.selectionManager, k = (0, $.useMemo)(() => ee || new R({
		collection: ne,
		disabledKeys: D,
		ref: l,
		layoutDelegate: te
	}), [
		ee,
		te,
		ne,
		D,
		l
	]), { collectionProps: A } = oe({
		selectionManager: n.selectionManager,
		keyboardDelegate: k,
		disallowTypeAhead: !0,
		disallowEmptySelection: !0,
		shouldFocusWrap: d,
		ref: c,
		isVirtualized: !0
	}), re = g(), { keyboardProps: N } = u({ shortcuts: {
		Enter: (e) => {
			let t = n.isOpen;
			if (n.isOpen && l.current && n.selectionManager.focusedKey != null) {
				let r = n.collection.getItem(n.selectionManager.focusedKey);
				if (r?.props.href) {
					let i = l.current.querySelector(`[data-key="${CSS.escape(n.selectionManager.focusedKey.toString())}"]`);
					return i instanceof HTMLAnchorElement && re.open(i, e, r.props.href, r.props.routerOptions), n.close(), { shouldPreventDefault: t };
				}
				if (r?.props.onAction) return r.props.onAction(), n.close(), { shouldPreventDefault: t };
			}
			return n.commit(), { shouldPreventDefault: t };
		},
		Tab: () => {
			if (n.isOpen && l.current && n.selectionManager.focusedKey != null) {
				let e = n.collection.getItem(n.selectionManager.focusedKey);
				if (e?.props.href) return n.close(), { shouldPreventDefault: !1 };
				if (e?.props.onAction) return e.props.onAction(), n.close(), {
					shouldPreventDefault: !1,
					shouldContinuePropagation: !0
				};
			}
			return n.isOpen && n.commit(), {
				shouldPreventDefault: !1,
				shouldContinuePropagation: !0
			};
		},
		Escape: () => {
			let t = !1;
			return (!n.selectionManager.isEmpty || n.inputValue === `` || e.allowsCustomValue) && (t = !0), n.revert(), { shouldContinuePropagation: t };
		}
	} }), { keyboardProps: P } = u({
		shortcuts: {
			ArrowDown: () => (n.open(`first`, `manual`), { shouldPreventDefault: !1 }),
			ArrowUp: () => (n.open(`last`, `manual`), { shouldPreventDefault: !1 }),
			ArrowLeft: () => (n.selectionManager.setFocusedKey(null), { shouldPreventDefault: !1 }),
			ArrowRight: () => (n.selectionManager.setFocusedKey(null), { shouldPreventDefault: !1 })
		},
		allowRepeats: !0
	}), ae = (a) => {
		let o = t(r.current, a.relatedTarget), s = t(i.current, a.relatedTarget);
		o || s || (e.onBlur && e.onBlur(a), n.setFocused(!1));
	}, I = (t) => {
		n.isFocused || (e.onFocus && e.onFocus(t), n.setFocused(!0));
	}, W = Ue([n.selectionManager.selectedKeys, n.selectionManager.selectionMode]), { isInvalid: G, validationErrors: K, validationDetails: se } = n.displayValidation, { labelProps: q, inputProps: ce, descriptionProps: le, errorMessageProps: ue } = j({
		...e,
		isRequired: e.selectionMode === `multiple` ? e.isRequired && n.selectionManager.isEmpty : e.isRequired,
		onChange: n.setInputValue,
		onKeyDown: m ? e.onKeyDown : v(n.isOpen && A.onKeyDown, N.onKeyDown, P.onKeyDown, e.onKeyDown),
		onBlur: ae,
		value: n.inputValue,
		defaultValue: n.defaultInputValue,
		onFocus: I,
		autoComplete: `off`,
		validate: void 0,
		[O]: n,
		"aria-describedby": [W, e[`aria-describedby`]].filter(Boolean).join(` `) || void 0
	}, c);
	w(c, n.defaultValue, n.setValue);
	let J = (e) => {
		e.pointerType === `touch` && (c.current?.focus(), n.toggle(null, `manual`));
	}, de = (e) => {
		e.pointerType !== `touch` && (c.current?.focus(), n.toggle(e.pointerType === `keyboard` || e.pointerType === `virtual` ? `first` : null, `manual`));
	}, fe = y({
		id: C.id,
		"aria-label": b.format(`buttonLabel`),
		"aria-labelledby": e[`aria-labelledby`] || q.id
	}), pe = y({
		id: E.id,
		"aria-label": b.format(`listboxLabel`),
		"aria-labelledby": e[`aria-labelledby`] || q.id
	}), me = (0, $.useRef)(0), he = (e) => {
		if (h || m) return;
		if (e.timeStamp - me.current < 500) {
			e.preventDefault(), c.current?.focus();
			return;
		}
		let t = o(e).getBoundingClientRect(), r = e.changedTouches[0], i = Math.ceil(t.left + .5 * t.width), a = Math.ceil(t.top + .5 * t.height);
		r.clientX === i && r.clientY === a && (e.preventDefault(), c.current?.focus(), n.toggle(null, `manual`), me.current = e.timeStamp);
	}, Y = n.selectionManager.focusedKey != null && n.isOpen ? n.collection.getItem(n.selectionManager.focusedKey) : void 0, X = Y?.parentKey ?? null, Z = n.selectionManager.focusedKey ?? null, ge = (0, $.useRef)(X), _e = (0, $.useRef)(Z);
	(0, $.useEffect)(() => {
		if (x() && Y != null && Z != null && Z !== _e.current) {
			let e = n.selectionManager.isSelected(Z), t = X == null ? null : n.collection.getItem(X), r = t?.[`aria-label`] || (typeof t?.rendered == `string` ? t.rendered : ``) || ``, i = b.format(`focusAnnouncement`, {
				isGroupChange: (t && X !== ge.current) ?? !1,
				groupTitle: r,
				groupCount: t ? [...H(t, n.collection)].length : 0,
				optionText: Y[`aria-label`] || Y.textValue || ``,
				isSelected: e
			});
			S(i);
		}
		ge.current = X, _e.current = Z;
	});
	let Q = z(n.collection), ve = (0, $.useRef)(Q), ye = (0, $.useRef)(n.isOpen);
	(0, $.useEffect)(() => {
		let e = n.isOpen !== ye.current && (n.selectionManager.focusedKey == null || x());
		if (n.isOpen && (e || Q !== ve.current)) {
			let e = b.format(`countAnnouncement`, { optionCount: Q });
			S(e);
		}
		ve.current = Q, ye.current = n.isOpen;
	});
	let be = (0, $.useRef)(n.selectedKey);
	return (0, $.useEffect)(() => {
		if (x() && n.isFocused && n.selectedItem && n.selectedKey !== be.current) {
			let e = n.selectedItem[`aria-label`] || n.selectedItem.textValue || ``, t = b.format(`selectedAnnouncement`, { optionText: e });
			S(t);
		}
		be.current = n.selectedKey;
	}), (0, $.useEffect)(() => {
		if (n.isOpen) return L([c.current, i.current].filter((e) => e != null));
	}, [
		n.isOpen,
		c,
		i
	]), U(() => {
		!Y && c.current && a(s(c.current)) === c.current && T(c.current, null);
	}, [Y]), B(l, `react-aria-item-action`, n.isOpen ? () => {
		n.close();
	} : void 0), {
		labelProps: {
			...q,
			onClick: `htmlFor` in q && q.htmlFor || e.isDisabled ? void 0 : () => {
				c.current?.focus(), p(`keyboard`);
			}
		},
		buttonProps: {
			...C,
			...fe,
			excludeFromTabOrder: !0,
			preventFocusOnPress: !0,
			onPress: J,
			onPressStart: de,
			isDisabled: h || m
		},
		inputProps: f(ce, {
			role: `combobox`,
			"aria-expanded": C[`aria-expanded`],
			"aria-controls": n.isOpen ? E.id : void 0,
			"aria-autocomplete": `list`,
			"aria-activedescendant": Y ? ie(n, Y.key) : void 0,
			onTouchEnd: he,
			autoCorrect: `off`,
			spellCheck: `false`
		}),
		listBoxProps: f(E, pe, {
			onAction: void 0,
			autoFocus: n.focusStrategy || !0,
			shouldUseVirtualFocus: !0,
			shouldSelectOnPressUp: !0,
			shouldFocusOnHover: !0,
			linkBehavior: `selection`,
			UNSTABLE_itemBehavior: `action`
		}),
		valueProps: { id: W },
		descriptionProps: le,
		errorMessageProps: ue,
		isInvalid: G,
		validationErrors: K,
		validationDetails: se
	};
}
function Ue(e = []) {
	let t = m(), [n, r] = (0, $.useState)(!0), [i, a] = (0, $.useState)(e);
	return i.some((t, n) => !Object.is(t, e[n])) && (r(!0), a(e)), (0, $.useEffect)(() => {
		n && !document.getElementById(t) && r(!1);
	}, [
		t,
		n,
		i
	]), n ? t : void 0;
}
function We(e) {
	let { defaultFilter: t, menuTrigger: n = `input`, allowsEmptyCollection: r = !1, allowsCustomValue: i, shouldCloseOnBlur: a = !0, selectionMode: o = `single` } = e, [s, c] = (0, $.useState)(!1), [l, ee] = (0, $.useState)(!1), [te, u] = (0, $.useState)(null), d = (0, $.useRef)(!1), f = (0, $.useMemo)(() => e.defaultValue === void 0 ? o === `single` ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
		e.defaultValue,
		e.defaultSelectedKey,
		o
	]), p = (0, $.useMemo)(() => e.value === void 0 ? o === `single` ? e.selectedKey : void 0 : e.value, [
		e.value,
		e.selectedKey,
		o
	]), [m, h] = le(p, f, e.onChange), g = o === `single` && Array.isArray(m) ? m[0] : m, _ = (t) => {
		if (o === `single`) {
			let n = Array.isArray(t) ? t[0] ?? null : t;
			h(n), n !== g && e.onSelectionChange?.(n);
		} else {
			let e = [];
			Array.isArray(t) ? e = t : t != null && (e = [t]), h(e);
		}
	}, { collection: v, selectionManager: y, disabledKeys: b } = se({
		...e,
		items: e.items ?? e.defaultItems,
		selectionMode: o,
		disallowEmptySelection: o === `single`,
		allowDuplicateSelectionEvents: !0,
		selectedKeys: (0, $.useMemo)(() => Je(g), [g]),
		onSelectionChange: (t) => {
			if (t !== `all`) {
				if (o === `single`) {
					let n = t.values().next().value ?? null;
					n === g ? (e.onSelectionChange?.(n), R(), F()) : _(n);
				} else _([...t]);
			}
		}
	}), x = o === `single` ? y.firstSelectedKey : null, S = (0, $.useMemo)(() => [...y.selectedKeys].map((e) => v.getItem(e)).filter((e) => e != null), [y.selectedKeys, v]), [C, w] = le(e.inputValue, qe(e.defaultInputValue, x, v) || ``, e.onInputChange), [T] = (0, $.useState)(g), [E] = (0, $.useState)(C), D = v, O = (0, $.useMemo)(() => e.items != null || !t ? v : Ge(v, C, t), [
		v,
		C,
		t,
		e.items
	]), [k, A] = (0, $.useState)(O), j = (0, $.useRef)(`focus`), re = (t) => {
		e.onOpenChange && e.onOpenChange(t, t ? j.current : void 0), y.setFocused(t), t || y.setFocusedKey(null);
	}, M = ce({
		...e,
		onOpenChange: re,
		isOpen: void 0,
		defaultOpen: void 0
	}), N = (t = null, i) => {
		let a = i === `manual` || i === `focus` && n === `focus`;
		(r || O.size > 0 || a && D.size > 0 || e.items) && (a && !M.isOpen && e.items === void 0 && c(!0), j.current = i, u(t), M.open());
	}, ie = (t = null, i) => {
		let a = i === `manual` || i === `focus` && n === `focus`;
		(r || O.size > 0 || a && D.size > 0 || e.items || M.isOpen) && (a && !M.isOpen && e.items === void 0 && c(!0), M.isOpen || (j.current = i), ae(t));
	}, P = (0, $.useCallback)(() => {
		A(s ? D : O);
	}, [
		s,
		D,
		O
	]), ae = (0, $.useCallback)((e = null) => {
		M.isOpen && P(), u(e), M.toggle();
	}, [M, P]), F = (0, $.useCallback)(() => {
		M.isOpen && (P(), M.close());
	}, [M, P]), [I, L] = (0, $.useState)(C), R = () => {
		let e = x == null ? `` : v.getItem(x)?.textValue ?? ``;
		L(e), w(e);
	}, z = (0, $.useRef)(g), B = (0, $.useRef)(x == null ? `` : v.getItem(x)?.textValue ?? ``);
	(0, $.useEffect)(() => {
		l && (O.size > 0 || r) && !M.isOpen && C !== I && n !== `manual` && N(null, `input`), !s && !r && M.isOpen && O.size === 0 && (d.current = !0, F()), l && d.current && O.size > 0 && !M.isOpen && n !== `manual` && (d.current = !1, N(null, `input`)), g != null && g !== z.current && o === `single` && F(), C !== I && (y.setFocusedKey(null), c(!1), o === `single` && C === `` && (e.inputValue === void 0 || p === void 0) && _(null)), g !== z.current && (e.inputValue === void 0 || p === void 0) ? R() : I !== C && L(C);
		let t = x == null ? `` : v.getItem(x)?.textValue ?? ``;
		!l && x != null && e.inputValue === void 0 && x === z.current && B.current !== t && (L(t), w(t)), z.current = g, B.current = t;
	});
	let V = ne({
		...e,
		value: (0, $.useMemo)(() => Array.isArray(g) && g.length === 0 ? null : {
			inputValue: C,
			value: g,
			selectedKey: x
		}, [
			C,
			x,
			g
		])
	}), H = () => {
		d.current = !1, i && x == null ? oe() : U();
	}, oe = () => {
		o === `multiple` ? (L(C), F()) : (z.current = null, _(null), F());
	}, U = (t = !1) => {
		if (p !== void 0 && e.inputValue !== void 0) {
			let n = x == null ? `` : v.getItem(x)?.textValue ?? ``;
			(t || o === `multiple` || C !== n) && (e.onSelectionChange?.(x), e.onChange?.(g)), L(n), F();
		} else R(), F();
	}, W = () => {
		if (d.current = !1, i) {
			let e = x == null ? `` : v.getItem(x)?.textValue ?? ``;
			C === e ? U() : oe();
		} else U();
	}, G = () => {
		M.isOpen && y.focusedKey != null ? y.isSelected(y.focusedKey) && o === `single` ? U(!0) : y.select(y.focusedKey) : W();
	}, K = (0, $.useRef)([C, g]), q = (t) => {
		t ? (K.current = [C, g], n === `focus` && !e.isReadOnly && N(null, `focus`)) : (a && W(), (C !== K.current[0] || g !== K.current[1]) && V.commitValidation()), ee(t);
	}, ue = (0, $.useMemo)(() => M.isOpen ? s ? D : O : k, [
		M.isOpen,
		D,
		O,
		s,
		k
	]), J = e.defaultSelectedKey ?? (o === `single` ? T : null);
	return {
		...V,
		...M,
		focusStrategy: te,
		toggle: ie,
		open: N,
		close: W,
		selectionManager: y,
		value: g,
		defaultValue: f ?? T,
		setValue: _,
		selectedKey: x,
		selectedItems: S,
		defaultSelectedKey: J,
		setSelectedKey: _,
		disabledKeys: b,
		isFocused: l,
		setFocused: q,
		selectedItem: S[0] ?? null,
		collection: ue,
		inputValue: C,
		defaultInputValue: qe(e.defaultInputValue, J, v) ?? E,
		setInputValue: w,
		commit: G,
		revert: H
	};
}
function Ge(e, t, n) {
	return new K(Ke(e, e, t, n));
}
function Ke(e, t, n, r) {
	let i = [];
	for (let a of t) if (a.type === `section` && a.hasChildNodes) {
		let t = Ke(e, H(a, e), n, r);
		[...t].some((e) => e.type === `item`) && i.push({
			...a,
			childNodes: t
		});
	} else (a.type === `item` && r(a.textValue, n) || a.type !== `item`) && i.push({ ...a });
	return i;
}
function qe(e, t, n) {
	return e == null && t != null ? n.getItem(t)?.textValue ?? `` : e;
}
function Je(e) {
	if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
}
var Ye = (0, $.createContext)(null), Xe = (0, $.createContext)(null), Ze = c(function(e, t) {
	[e, t] = r(e, t, Ye);
	let { children: n, isDisabled: i = !1, isInvalid: a = !1, isRequired: o = !1, isReadOnly: s = !1 } = e, c = (0, $.useMemo)(() => $.createElement(N.Provider, { value: { items: e.items ?? e.defaultItems } }, typeof n == `function` ? n({
		isOpen: !1,
		isDisabled: i,
		isInvalid: a,
		isRequired: o,
		defaultChildren: null,
		isReadOnly: s
	}) : n), [
		n,
		i,
		a,
		o,
		s,
		e.items,
		e.defaultItems
	]);
	return $.createElement(G, { content: c }, (n) => $.createElement($e, {
		props: e,
		collection: n,
		comboBoxRef: t
	}));
}), Qe = [
	h,
	b,
	A,
	E,
	k,
	I
];
function $e({ props: e, collection: t, comboBoxRef: r }) {
	let { name: a, formValue: o = `key`, allowsCustomValue: s } = e;
	s && (o = `text`);
	let { validationBehavior: c } = d(D) || {}, u = e.validationBehavior ?? c ?? `native`, { contains: f } = ue({ sensitivity: `base` }), p = We({
		...e,
		defaultFilter: e.defaultFilter || f,
		items: e.items,
		children: void 0,
		collection: t,
		validationBehavior: u
	}), m = (0, $.useRef)(null), g = (0, $.useRef)(null), v = (0, $.useRef)(null), y = (0, $.useRef)(null), x = (0, $.useRef)(null), [S, w] = te(!e[`aria-label`] && !e[`aria-labelledby`]), [T, ne] = (0, $.useState)(`label`), { buttonProps: O, inputProps: j, listBoxProps: M, labelProps: ie, descriptionProps: F, errorMessageProps: L, valueProps: R, ...z } = He({
		...i(e),
		label: w,
		inputRef: g,
		buttonRef: m,
		listBoxRef: y,
		popoverRef: x,
		name: o === `text` ? a : void 0,
		validationBehavior: u,
		labelElementType: T
	}, p), [B, V] = (0, $.useState)(null), H = (0, $.useCallback)(() => {
		if (g.current && !v.current) {
			let e = m.current?.getBoundingClientRect(), t = g.current.getBoundingClientRect(), n = e ? Math.min(e.left, t.left) : t.left, r = e ? Math.max(e.right, t.right) : t.right;
			V(r - n + `px`);
		}
	}, [
		m,
		g,
		V
	]);
	q({
		ref: g,
		onResize: H
	});
	let oe = (0, $.useMemo)(() => ({ get current() {
		return v.current || g.current;
	} }), [v, g]), U = (0, $.useMemo)(() => ({
		isOpen: p.isOpen,
		isDisabled: e.isDisabled || !1,
		isInvalid: z.isInvalid || !1,
		isRequired: e.isRequired || !1,
		isReadOnly: e.isReadOnly || !1
	}), [
		p.isOpen,
		e.isDisabled,
		z.isInvalid,
		e.isRequired,
		e.isReadOnly
	]), W = l({
		...e,
		values: U,
		defaultClassName: `react-aria-ComboBox`
	}), G = n(e, { global: !0 });
	delete G.id;
	let K = [];
	if (a && o === `key`) {
		let t = Array.isArray(p.value) ? p.value : [p.value];
		t.length === 0 && (t = [null]), K = t.map((t, n) => $.createElement(`input`, {
			key: n,
			type: `hidden`,
			name: a,
			form: e.form,
			value: t ?? ``
		}));
	}
	return $.createElement(ee, { values: [
		[Xe, p],
		[h, {
			...ie,
			elementType: T,
			ref: S
		}],
		[b, {
			...O,
			ref: m,
			isPressed: p.isOpen
		}],
		[A, {
			...j,
			ref: g
		}],
		[E, {
			...j,
			ref: (0, $.useCallback)((e) => {
				g.current = e, e && ne(e.tagName.toLowerCase() === `input` ? `label` : `span`);
			}, []),
			value: p.inputValue,
			onChange: (e) => p.setInputValue(e)
		}],
		[ae, p],
		[P, {
			ref: x,
			triggerRef: oe,
			scrollRef: y,
			placement: `bottom start`,
			isNonModal: !0,
			trigger: `ComboBox`,
			style: { "--trigger-width": B },
			clearContexts: Qe
		}],
		[N, {
			...M,
			ref: y
		}],
		[re, p],
		[I, { slots: {
			description: F,
			errorMessage: L
		} }],
		[k, {
			ref: v,
			isInvalid: z.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[C, z],
		[et, R]
	] }, $.createElement(_.div, {
		...G,
		...W,
		ref: r,
		slot: e.slot || void 0,
		"data-focused": p.isFocused || void 0,
		"data-open": p.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-invalid": z.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, W.children, K));
}
var et = (0, $.createContext)(null);
export { Ze as t };

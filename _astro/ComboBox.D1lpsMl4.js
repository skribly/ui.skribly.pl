import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { At as c, H, Ht as ct, Jt as i, Mt as a, Pt as T, Rt as s, U as t, Ut as p, Vt as ee, Wt as te, X as ne, Yt as u, Zt as re, at as A, en as f, j, mt as m, qt as h, rn as g, tt as _, v, wt as y, x as b } from "./useOverflow.B66oVrUV.js";
import { r as x, t as S } from "./useFormReset.6gptUsZy.js";
import { c as ie, n as C } from "./Autocomplete.CTpFc7fG.js";
import { c as ae, i as w, o } from "./useFormValidation.Op5tptm0.js";
import { n as E } from "./Group.Bu8pTxgc.js";
import { n as oe, t as D } from "./useTextField.Cx9944x6.js";
import { n as se, o as O, r as k, s as ce } from "./ListBox.DpyfXM7Z.js";
import { d, i as le, l } from "./Dialog.DW1XNDfu.js";
import { n as M } from "./Text.h36NFjvb.js";
import { n as N } from "./ariaHideOutside.CksMZp_t.js";
import { a as ue, n as P } from "./useLoadMoreSentinel.BjxyiktT.js";
import { t as de } from "./useEvent.CgKw39Dc.js";
import { n as et } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { a as tt, d as nt } from "./useCollection.B72urF6F.js";
import { t as F } from "./useUpdateEffect.ENjwACy3.js";
import { n } from "./react-dom.D67QX-DD.js";
import { n as L } from "./CollectionBuilder.mMqKSd6C.js";
import { r as rt, t as it } from "./useListState.BlvwJQnC.js";
import { r as R, t as at } from "./useOverlayTriggerState.WnjWp6S5.js";
import { t as ot } from "./useControlledState.CEBVubR6.js";
import { t as st } from "./useFilter.DXmnHvr3.js";
var r = {};
r = {
	buttonLabel: `عرض المقترحات`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} خيار`,
		other: () => `${t.number(e.optionCount)} خيارات`
	})} متاحة.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `المجموعة المدخلة ${e.groupTitle}, مع ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} خيار`,
			other: () => `${t.number(e.groupCount)} خيارات`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, محدد`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `مقترحات`,
	selectedAnnouncement: (e) => `${e.optionText}، محدد`
};
var z = {};
z = {
	buttonLabel: `Покажи предложения`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} опция`,
		other: () => `${t.number(e.optionCount)} опции`
	})} на разположение.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Въведена група ${e.groupTitle}, с ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} опция`,
			other: () => `${t.number(e.groupCount)} опции`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, избрани`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Предложения`,
	selectedAnnouncement: (e) => `${e.optionText}, избрани`
};
var lt = {};
lt = {
	buttonLabel: `Zobrazit doporučení`,
	countAnnouncement: (e, t) => `K dispozici ${t.plural(e.optionCount, {
		one: () => `je ${t.number(e.optionCount)} možnost`,
		other: () => `jsou/je ${t.number(e.optionCount)} možnosti/-í`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Zadaná skupina „${e.groupTitle}“ ${t.plural(e.groupCount, {
			one: () => `s ${t.number(e.groupCount)} možností`,
			other: () => `se ${t.number(e.groupCount)} možnostmi`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: ` (vybráno)`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Návrhy`,
	selectedAnnouncement: (e) => `${e.optionText}, vybráno`
};
var B = {};
B = {
	buttonLabel: `Vis forslag`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} mulighed tilgængelig`,
		other: () => `${t.number(e.optionCount)} muligheder tilgængelige`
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
var V = {};
V = {
	buttonLabel: `Empfehlungen anzeigen`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} Option`,
		other: () => `${t.number(e.optionCount)} Optionen`
	})} verfügbar.`,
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
	selectedAnnouncement: (e) => `${e.optionText}, ausgewählt`
};
var I = {};
I = {
	buttonLabel: `Προβολή προτάσεων`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} επιλογή`,
		other: () => `${t.number(e.optionCount)} επιλογές `
	})} διαθέσιμες.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Εισαγμένη ομάδα ${e.groupTitle}, με ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} επιλογή`,
			other: () => `${t.number(e.groupCount)} επιλογές`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, επιλεγμένο`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Προτάσεις`,
	selectedAnnouncement: (e) => `${e.optionText}, επιλέχθηκε`
};
var U = {};
U = {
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
var W = {};
W = {
	buttonLabel: `Mostrar sugerencias`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opción`,
		other: () => `${t.number(e.optionCount)} opciones`
	})} disponible(s).`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Se ha unido al grupo ${e.groupTitle}, con ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opción`,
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
var G = {};
G = {
	buttonLabel: `Kuva soovitused`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} valik`,
		other: () => `${t.number(e.optionCount)} valikud`
	})} saadaval.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Sisestatud rühm ${e.groupTitle}, valikuga ${t.plural(e.groupCount, {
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
var K = {};
K = {
	buttonLabel: `Näytä ehdotukset`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} vaihtoehto`,
		other: () => `${t.number(e.optionCount)} vaihtoehtoa`
	})} saatavilla.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Siirtyi ryhmään ${e.groupTitle}, jossa ${t.plural(e.groupCount, {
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
var q = {};
q = {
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
	selectedAnnouncement: (e) => `${e.optionText}, sélectionné`
};
var J = {};
J = {
	buttonLabel: `הצג הצעות`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `אפשרות ${t.number(e.optionCount)}`,
		other: () => `${t.number(e.optionCount)} אפשרויות`
	})} במצב זמין.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `נכנס לקבוצה ${e.groupTitle}, עם ${t.plural(e.groupCount, {
			one: () => `אפשרות ${t.number(e.groupCount)}`,
			other: () => `${t.number(e.groupCount)} אפשרויות`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, נבחר`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `הצעות`,
	selectedAnnouncement: (e) => `${e.optionText}, נבחר`
};
var Y = {};
Y = {
	buttonLabel: `Prikaži prijedloge`,
	countAnnouncement: (e, t) => `Dostupno još: ${t.plural(e.optionCount, {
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
var X = {};
X = {
	buttonLabel: `Javaslatok megjelenítése`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} lehetőség`,
		other: () => `${t.number(e.optionCount)} lehetőség`
	})} áll rendelkezésre.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Belépett a(z) ${e.groupTitle} csoportba, amely ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} lehetőséget`,
			other: () => `${t.number(e.groupCount)} lehetőséget`
		})} tartalmaz. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, kijelölve`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Javaslatok`,
	selectedAnnouncement: (e) => `${e.optionText}, kijelölve`
};
var Z = {};
Z = {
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
var ut = {};
ut = {
	buttonLabel: `候補を表示`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} 個のオプション`,
		other: () => `${t.number(e.optionCount)} 個のオプション`
	})}を利用できます。`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `入力されたグループ ${e.groupTitle}、${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} 個のオプション`,
			other: () => `${t.number(e.groupCount)} 個のオプション`
		})}を含む。`,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `、選択済み`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `候補`,
	selectedAnnouncement: (e) => `${e.optionText}、選択済み`
};
var dt = {};
dt = {
	buttonLabel: `제안 사항 표시`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)}개 옵션`,
		other: () => `${t.number(e.optionCount)}개 옵션`
	})}을 사용할 수 있습니다.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `입력한 그룹 ${e.groupTitle}, ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)}개 옵션`,
			other: () => `${t.number(e.groupCount)}개 옵션`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 선택됨`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `제안`,
	selectedAnnouncement: (e) => `${e.optionText}, 선택됨`
};
var en = {};
en = {
	buttonLabel: `Rodyti pasiūlymus`,
	countAnnouncement: (e, t) => `Yra ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} parinktis`,
		other: () => `${t.number(e.optionCount)} parinktys (-ių)`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Įvesta grupė ${e.groupTitle}, su ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} parinktimi`,
			other: () => `${t.number(e.groupCount)} parinktimis (-ių)`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, pasirinkta`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Pasiūlymai`,
	selectedAnnouncement: (e) => `${e.optionText}, pasirinkta`
};
var tn = {};
tn = {
	buttonLabel: `Rādīt ieteikumus`,
	countAnnouncement: (e, t) => `Pieejamo opciju skaits: ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcija`,
		other: () => `${t.number(e.optionCount)} opcijas`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Ievadīta grupa ${e.groupTitle}, ar ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opciju`,
			other: () => `${t.number(e.groupCount)} opcijām`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, atlasīta`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Ieteikumi`,
	selectedAnnouncement: (e) => `${e.optionText}, atlasīta`
};
var nn = {};
nn = {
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
var Q = {};
Q = {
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
var rn = {};
rn = {
	buttonLabel: `Wyświetlaj sugestie`,
	countAnnouncement: (e, t) => `dostępna/dostępne(-nych) ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opcja`,
		other: () => `${t.number(e.optionCount)} opcje(-i)`
	})}.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Dołączono do grupy ${e.groupTitle}, z ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opcją`,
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
var an = {};
an = {
	buttonLabel: `Mostrar sugestões`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opção`,
		other: () => `${t.number(e.optionCount)} opções`
	})} disponível.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grupo inserido ${e.groupTitle}, com ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opção`,
			other: () => `${t.number(e.groupCount)} opções`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selecionado`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestões`,
	selectedAnnouncement: (e) => `${e.optionText}, selecionado`
};
var on = {};
on = {
	buttonLabel: `Apresentar sugestões`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opção`,
		other: () => `${t.number(e.optionCount)} opções`
	})} disponível.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grupo introduzido ${e.groupTitle}, com ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opção`,
			other: () => `${t.number(e.groupCount)} opções`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selecionado`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestões`,
	selectedAnnouncement: (e) => `${e.optionText}, selecionado`
};
var sn = {};
sn = {
	buttonLabel: `Afișare sugestii`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} opțiune`,
		other: () => `${t.number(e.optionCount)} opțiuni`
	})} disponibile.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Grup ${e.groupTitle} introdus, cu ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} opțiune`,
			other: () => `${t.number(e.groupCount)} opțiuni`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, selectat`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Sugestii`,
	selectedAnnouncement: (e) => `${e.optionText}, selectat`
};
var cn = {};
cn = {
	buttonLabel: `Показать предложения`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} параметр`,
		other: () => `${t.number(e.optionCount)} параметров`
	})} доступно.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Введенная группа ${e.groupTitle}, с ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} параметром`,
			other: () => `${t.number(e.groupCount)} параметрами`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, выбранными`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Предложения`,
	selectedAnnouncement: (e) => `${e.optionText}, выбрано`
};
var ln = {};
ln = {
	buttonLabel: `Zobraziť návrhy`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} možnosť`,
		other: () => `${t.number(e.optionCount)} možnosti/-í`
	})} k dispozícii.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Zadaná skupina ${e.groupTitle}, s ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} možnosťou`,
			other: () => `${t.number(e.groupCount)} možnosťami`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, vybraté`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Návrhy`,
	selectedAnnouncement: (e) => `${e.optionText}, vybraté`
};
var un = {};
un = {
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
var dn = {};
dn = {
	buttonLabel: `Prikaži predloge`,
	countAnnouncement: (e, t) => `Dostupno još: ${t.plural(e.optionCount, {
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
var er = {};
er = {
	buttonLabel: `Visa förslag`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} alternativ`,
		other: () => `${t.number(e.optionCount)} alternativ`
	})} tillgängliga.`,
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
var tr = {};
tr = {
	buttonLabel: `Önerileri göster`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} seçenek`,
		other: () => `${t.number(e.optionCount)} seçenekler`
	})} kullanılabilir.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Girilen grup ${e.groupTitle}, ile ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} seçenek`,
			other: () => `${t.number(e.groupCount)} seçenekler`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, seçildi`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Öneriler`,
	selectedAnnouncement: (e) => `${e.optionText}, seçildi`
};
var nr = {};
nr = {
	buttonLabel: `Показати пропозиції`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} параметр`,
		other: () => `${t.number(e.optionCount)} параметри(-ів)`
	})} доступно.`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `Введена група ${e.groupTitle}, з ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} параметр`,
			other: () => `${t.number(e.groupCount)} параметри(-ів)`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, вибрано`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `Пропозиції`,
	selectedAnnouncement: (e) => `${e.optionText}, вибрано`
};
var rr = {};
rr = {
	buttonLabel: `显示建议`,
	countAnnouncement: (e, t) => `有 ${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} 个选项`,
		other: () => `${t.number(e.optionCount)} 个选项`
	})}可用。`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `进入了 ${e.groupTitle} 组，其中有 ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} 个选项`,
			other: () => `${t.number(e.groupCount)} 个选项`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 已选择`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `建议`,
	selectedAnnouncement: (e) => `${e.optionText}, 已选择`
};
var ir = {};
ir = {
	buttonLabel: `顯示建議`,
	countAnnouncement: (e, t) => `${t.plural(e.optionCount, {
		one: () => `${t.number(e.optionCount)} 選項`,
		other: () => `${t.number(e.optionCount)} 選項`
	})} 可用。`,
	focusAnnouncement: (e, t) => `${t.select({
		true: () => `輸入的群組 ${e.groupTitle}, 有 ${t.plural(e.groupCount, {
			one: () => `${t.number(e.groupCount)} 選項`,
			other: () => `${t.number(e.groupCount)} 選項`
		})}. `,
		other: ``
	}, e.isGroupChange)}${e.optionText}${t.select({
		true: `, 已選取`,
		other: ``
	}, e.isSelected)}`,
	listboxLabel: `建議`,
	selectedAnnouncement: (e) => `${e.optionText}, 已選取`
};
var ar = {};
ar = {
	"ar-AE": r,
	"bg-BG": z,
	"cs-CZ": lt,
	"da-DK": B,
	"de-DE": V,
	"el-GR": I,
	"en-US": U,
	"es-ES": W,
	"et-EE": G,
	"fi-FI": K,
	"fr-FR": q,
	"he-IL": J,
	"hr-HR": Y,
	"hu-HU": X,
	"it-IT": Z,
	"ja-JP": ut,
	"ko-KR": dt,
	"lt-LT": en,
	"lv-LV": tn,
	"nb-NO": nn,
	"nl-NL": Q,
	"pl-PL": rn,
	"pt-BR": an,
	"pt-PT": on,
	"ro-RO": sn,
	"ru-RU": cn,
	"sk-SK": ln,
	"sl-SI": un,
	"sr-SP": dn,
	"sv-SE": er,
	"tr-TR": tr,
	"uk-UA": nr,
	"zh-CN": rr,
	"zh-TW": ir
};
var $ = e(n(), 1);
function or(e = []) {
	let t = f(), [n, r] = $.useState(!0), [i, a] = $.useState(e);
	return i.some((t, n) => !Object.is(t, e[n])) && (r(!0), a(e)), $.useEffect(() => {
		n && !document.getElementById(t) && r(!1);
	}, [
		t,
		n,
		i
	]), n ? t : void 0;
}
function sr(e, t, n, r) {
	let i = [];
	for (let a of t) if (a.type === `section` && a.hasChildNodes) {
		let t = sr(e, tt(a, e), n, r);
		[...t].some((e) => e.type === `item`) && i.push({
			...a,
			childNodes: t
		});
	} else (a.type === `item` && r(a.textValue, n) || a.type !== `item`) && i.push({ ...a });
	return i;
}
function cr(e, t, n) {
	return e == null && t != null ? n.getItem(t)?.textValue ?? `` : e;
}
var lr = $.createContext(null), ur = $.createContext(null), dr = t(function(e, t) {
	[e, t] = ct(e, t, lr);
	let { children: n, isDisabled: r = !1, isInvalid: i = !1, isRequired: a = !1, isReadOnly: T = !1 } = e, s = $.useMemo(() => $.createElement(k.Provider, { value: { items: e.items ?? e.defaultItems } }, typeof n == `function` ? n({
		isOpen: !1,
		isDisabled: r,
		isInvalid: i,
		isRequired: a,
		defaultChildren: null,
		isReadOnly: T
	}) : n), [
		n,
		r,
		i,
		a,
		T,
		e.items,
		e.defaultItems
	]);
	return $.createElement(L, { content: s }, (n) => $.createElement(ti, {
		props: e,
		collection: n,
		comboBoxRef: t
	}));
}), ei = [
	j,
	v,
	oe,
	C,
	E,
	M
];
function ti({ props: e, collection: t, comboBoxRef: n }) {
	let { name: r, formValue: f = `key`, allowsCustomValue: L } = e;
	L && (f = `text`);
	let { validationBehavior: ct } = u(w) || {}, z = e.validationBehavior ?? ct ?? `native`, { contains: lt } = st({ sensitivity: `base` }), B = function(e) {
		let { defaultFilter: t, menuTrigger: n = `input`, allowsEmptyCollection: r = !1, allowsCustomValue: i, shouldCloseOnBlur: a = !0, selectionMode: T = `single` } = e, [s, c] = $.useState(!1), [p, ee] = $.useState(!1), [te, ne] = $.useState(null), u = $.useRef(!1), re = $.useMemo(() => e.defaultValue === void 0 ? T === `single` ? e.defaultSelectedKey ?? null : [] : e.defaultValue, [
			e.defaultValue,
			e.defaultSelectedKey,
			T
		]), A = $.useMemo(() => e.value === void 0 ? T === `single` ? e.selectedKey : void 0 : e.value, [
			e.value,
			e.selectedKey,
			T
		]), [f, j] = ot(A, re, e.onChange), m = T === `single` && Array.isArray(f) ? f[0] : f, h = (t) => {
			if (T === `single`) {
				let n = Array.isArray(t) ? t[0] ?? null : t;
				j(n), n !== m && e.onSelectionChange?.(n);
			} else {
				let e = [];
				Array.isArray(t) ? e = t : t != null && (e = [t]), j(e);
			}
		}, { collection: g, selectionManager: _, disabledKeys: v } = it({
			...e,
			items: e.items ?? e.defaultItems,
			selectionMode: T,
			disallowEmptySelection: T === `single`,
			allowDuplicateSelectionEvents: !0,
			selectedKeys: $.useMemo(() => function(e) {
				if (e !== void 0) return e === null ? [] : Array.isArray(e) ? e : [e];
			}(m), [m]),
			onSelectionChange: (t) => {
				if (t !== `all`) {
					if (T === `single`) {
						let n = t.values().next().value ?? null;
						n === m ? (e.onSelectionChange?.(n), ue(), l()) : h(n);
					} else h([...t]);
				}
			}
		}), y = T === `single` ? _.firstSelectedKey : null, b = $.useMemo(() => [..._.selectedKeys].map((e) => g.getItem(e)).filter((e) => e != null), [_.selectedKeys, g]), [x, S] = ot(e.inputValue, cr(e.defaultInputValue, y, g) || ``, e.onInputChange), [ie] = $.useState(m), [C] = $.useState(x), w = g, o = $.useMemo(() => e.items != null || !t ? g : function(e, t, n) {
			return new rt(sr(e, e, t, n));
		}(g, x, t), [
			g,
			x,
			t,
			e.items
		]), [E, oe] = $.useState(o), D = $.useRef(`focus`), se = (t) => {
			e.onOpenChange && e.onOpenChange(t, t ? D.current : void 0), _.setFocused(t), t || _.setFocusedKey(null);
		}, O = at({
			...e,
			onOpenChange: se,
			isOpen: void 0,
			defaultOpen: void 0
		}), k = (t = null, i) => {
			let a = i === `manual` || i === `focus` && n === `focus`;
			(r || o.size > 0 || a && w.size > 0 || e.items) && (a && !O.isOpen && e.items === void 0 && c(!0), D.current = i, ne(t), O.open());
		}, ce = (t = null, i) => {
			let a = i === `manual` || i === `focus` && n === `focus`;
			(r || o.size > 0 || a && w.size > 0 || e.items || O.isOpen) && (a && !O.isOpen && e.items === void 0 && c(!0), O.isOpen || (D.current = i), le(t));
		}, d = $.useCallback(() => {
			oe(s ? w : o);
		}, [
			s,
			w,
			o
		]), le = $.useCallback((e = null) => {
			O.isOpen && d(), ne(e), O.toggle();
		}, [O, d]), l = $.useCallback(() => {
			O.isOpen && (d(), O.close());
		}, [O, d]), [M, N] = $.useState(x), ue = () => {
			let e = y == null ? `` : g.getItem(y)?.textValue ?? ``;
			N(e), S(e);
		}, P = $.useRef(m), de = $.useRef(y == null ? `` : g.getItem(y)?.textValue ?? ``);
		$.useEffect(() => {
			p && (o.size > 0 || r) && !O.isOpen && x !== M && n !== `manual` && k(null, `input`), !s && !r && O.isOpen && o.size === 0 && (u.current = !0, l()), p && u.current && o.size > 0 && !O.isOpen && n !== `manual` && (u.current = !1, k(null, `input`)), m != null && m !== P.current && T === `single` && l(), x !== M && (_.setFocusedKey(null), c(!1), T === `single` && x === `` && (e.inputValue === void 0 || A === void 0) && h(null)), m !== P.current && (e.inputValue === void 0 || A === void 0) ? ue() : M !== x && N(x);
			let t = y == null ? `` : g.getItem(y)?.textValue ?? ``;
			!p && y != null && e.inputValue === void 0 && y === P.current && de.current !== t && (N(t), S(t)), P.current = m, de.current = t;
		});
		let et = ae({
			...e,
			value: $.useMemo(() => Array.isArray(m) && m.length === 0 ? null : {
				inputValue: x,
				value: m,
				selectedKey: y
			}, [
				x,
				y,
				m
			])
		}), tt = () => {
			u.current = !1, i && y == null ? nt() : F();
		}, nt = () => {
			T === `multiple` ? N(x) : (P.current = null, h(null)), l();
		}, F = (t = !1) => {
			if (A !== void 0 && e.inputValue !== void 0) {
				let n = y == null ? `` : g.getItem(y)?.textValue ?? ``;
				(t || T === `multiple` || x !== n) && (e.onSelectionChange?.(y), e.onChange?.(m)), N(n), l();
			} else ue(), l();
		}, H = () => {
			if (u.current = !1, i) {
				let e = y == null ? `` : g.getItem(y)?.textValue ?? ``;
				x === e ? F() : nt();
			} else F();
		}, L = () => {
			O.isOpen && _.focusedKey != null ? _.isSelected(_.focusedKey) && T === `single` ? F(!0) : _.select(_.focusedKey) : H();
		}, R = $.useRef([x, m]), st = (t) => {
			t ? (R.current = [x, m], n === `focus` && !e.isReadOnly && k(null, `focus`)) : (a && H(), (x !== R.current[0] || m !== R.current[1]) && et.commitValidation()), ee(t);
		}, ct = $.useMemo(() => O.isOpen ? s ? w : o : E, [
			O.isOpen,
			w,
			o,
			s,
			E
		]), z = e.defaultSelectedKey ?? (T === `single` ? ie : null);
		return {
			...et,
			...O,
			focusStrategy: te,
			toggle: ce,
			open: k,
			close: H,
			selectionManager: _,
			value: m,
			defaultValue: re ?? ie,
			setValue: h,
			selectedKey: y,
			selectedItems: b,
			defaultSelectedKey: z,
			setSelectedKey: h,
			disabledKeys: v,
			isFocused: p,
			setFocused: st,
			selectedItem: b[0] ?? null,
			collection: ct,
			inputValue: x,
			defaultInputValue: cr(e.defaultInputValue, z, g) ?? C,
			setInputValue: S,
			commit: L,
			revert: tt
		};
	}({
		...e,
		defaultFilter: e.defaultFilter || lt,
		items: e.items,
		children: void 0,
		collection: t,
		validationBehavior: z
	}), V = $.useRef(null), I = $.useRef(null), U = $.useRef(null), W = $.useRef(null), G = $.useRef(null), [K, q] = te(!e[`aria-label`] && !e[`aria-labelledby`]), [J, Y] = $.useState(`label`), { buttonProps: X, inputProps: Z, listBoxProps: ut, labelProps: dt, descriptionProps: en, errorMessageProps: tn, valueProps: nn, ...Q } = function(e, t) {
		let { buttonRef: n, popoverRef: r, inputRef: i, listBoxRef: p, keyboardDelegate: ee, layoutDelegate: te, shouldFocusWrap: u, isReadOnly: f, isDisabled: j } = e, h = $.useRef(null);
		n ??= h;
		let v = et(function(e) {
			return e && e.__esModule ? e.default : e;
		}(ar), `@react-aria/combobox`), { menuTriggerProps: x, menuProps: C } = l({
			type: `listbox`,
			isDisabled: j || f
		}, t, n);
		O.set(t, { id: C.id });
		let { collection: ae } = t, { disabledKeys: w } = t.selectionManager, E = $.useMemo(() => ee || new ue({
			collection: ae,
			disabledKeys: w,
			ref: p,
			layoutDelegate: te
		}), [
			ee,
			te,
			ae,
			w,
			p
		]), { collectionProps: oe } = nt({
			selectionManager: t.selectionManager,
			keyboardDelegate: E,
			disallowTypeAhead: !0,
			disallowEmptySelection: !0,
			shouldFocusWrap: u,
			ref: i,
			isVirtualized: !0
		}), se = m(), { keyboardProps: k } = ne({ shortcuts: {
			Enter: (e) => {
				let n = t.isOpen;
				if (t.isOpen && p.current && t.selectionManager.focusedKey != null) {
					let r = t.collection.getItem(t.selectionManager.focusedKey);
					if (r?.props.href) {
						let i = p.current.querySelector(`[data-key="${CSS.escape(t.selectionManager.focusedKey.toString())}"]`);
						return i instanceof HTMLAnchorElement && se.open(i, e, r.props.href, r.props.routerOptions), t.close(), { shouldPreventDefault: n };
					}
					if (r?.props.onAction) return r.props.onAction(), t.close(), { shouldPreventDefault: n };
				}
				return t.commit(), { shouldPreventDefault: n };
			},
			Tab: () => {
				if (t.isOpen && p.current && t.selectionManager.focusedKey != null) {
					let e = t.collection.getItem(t.selectionManager.focusedKey);
					if (e?.props.href) return t.close(), { shouldPreventDefault: !1 };
					if (e?.props.onAction) return e.props.onAction(), t.close(), {
						shouldPreventDefault: !1,
						shouldContinuePropagation: !0
					};
				}
				return t.isOpen && t.commit(), {
					shouldPreventDefault: !1,
					shouldContinuePropagation: !0
				};
			},
			Escape: () => {
				let n = !1;
				return (!t.selectionManager.isEmpty || t.inputValue === `` || e.allowsCustomValue) && (n = !0), t.revert(), { shouldContinuePropagation: n };
			}
		} }), { keyboardProps: d } = ne({
			shortcuts: {
				ArrowDown: () => (t.open(`first`, `manual`), { shouldPreventDefault: !1 }),
				ArrowUp: () => (t.open(`last`, `manual`), { shouldPreventDefault: !1 }),
				ArrowLeft: () => (t.selectionManager.setFocusedKey(null), { shouldPreventDefault: !1 }),
				ArrowRight: () => (t.selectionManager.setFocusedKey(null), { shouldPreventDefault: !1 })
			},
			allowRepeats: !0
		}), le = (i) => {
			let a = c(n.current, i.relatedTarget), T = c(r.current, i.relatedTarget);
			a || T || (e.onBlur && e.onBlur(i), t.setFocused(!1));
		}, M = (n) => {
			t.isFocused || (e.onFocus && e.onFocus(n), t.setFocused(!0));
		}, H = or([t.selectionManager.selectedKeys, t.selectionManager.selectionMode]), { isInvalid: L, validationErrors: rt, validationDetails: it } = t.displayValidation, { labelProps: R, inputProps: at, descriptionProps: ot, errorMessageProps: st } = D({
			...e,
			isRequired: e.selectionMode === `multiple` ? e.isRequired && t.selectionManager.isEmpty : e.isRequired,
			onChange: t.setInputValue,
			onKeyDown: f ? e.onKeyDown : g(t.isOpen && oe.onKeyDown, k.onKeyDown, d.onKeyDown, e.onKeyDown),
			onBlur: le,
			value: t.inputValue,
			defaultValue: t.defaultInputValue,
			onFocus: M,
			autoComplete: `off`,
			validate: void 0,
			[o]: t,
			"aria-describedby": [H, e[`aria-describedby`]].filter(Boolean).join(` `) || void 0
		}, i);
		S(i, t.defaultValue, t.setValue);
		let ct = (e) => {
			e.pointerType === `touch` && (i.current?.focus(), t.toggle(null, `manual`));
		}, z = (e) => {
			e.pointerType !== `touch` && (i.current?.focus(), t.toggle(e.pointerType === `keyboard` || e.pointerType === `virtual` ? `first` : null, `manual`));
		}, lt = _({
			id: x.id,
			"aria-label": v.format(`buttonLabel`),
			"aria-labelledby": e[`aria-labelledby`] || R.id
		}), B = _({
			id: C.id,
			"aria-label": v.format(`listboxLabel`),
			"aria-labelledby": e[`aria-labelledby`] || R.id
		}), V = $.useRef(0), I = (e) => {
			if (j || f) return;
			if (e.timeStamp - V.current < 500) {
				e.preventDefault(), i.current?.focus();
				return;
			}
			let n = T(e).getBoundingClientRect(), r = e.changedTouches[0], a = Math.ceil(n.left + .5 * n.width), s = Math.ceil(n.top + .5 * n.height);
			r.clientX === a && r.clientY === s && (e.preventDefault(), i.current?.focus(), t.toggle(null, `manual`), V.current = e.timeStamp);
		}, U = t.selectionManager.focusedKey != null && t.isOpen ? t.collection.getItem(t.selectionManager.focusedKey) : void 0, W = U?.parentKey ?? null, G = t.selectionManager.focusedKey ?? null, K = $.useRef(W), q = $.useRef(G);
		$.useEffect(() => {
			if (y() && U != null && G != null && G !== q.current) {
				let e = t.selectionManager.isSelected(G), n = W == null ? null : t.collection.getItem(W), r = n?.[`aria-label`] || (typeof n?.rendered == `string` ? n.rendered : ``) || ``, i = v.format(`focusAnnouncement`, {
					isGroupChange: (n && W !== K.current) ?? !1,
					groupTitle: r,
					groupCount: n ? [...tt(n, t.collection)].length : 0,
					optionText: U[`aria-label`] || U.textValue || ``,
					isSelected: e
				});
				b(i);
			}
			K.current = W, q.current = G;
		});
		let J = P(t.collection), Y = $.useRef(J), X = $.useRef(t.isOpen);
		$.useEffect(() => {
			let e = t.isOpen !== X.current && (t.selectionManager.focusedKey == null || y());
			if (t.isOpen && (e || J !== Y.current)) {
				let e = v.format(`countAnnouncement`, { optionCount: J });
				b(e);
			}
			Y.current = J, X.current = t.isOpen;
		});
		let Z = $.useRef(t.selectedKey);
		return $.useEffect(() => {
			if (y() && t.isFocused && t.selectedItem && t.selectedKey !== Z.current) {
				let e = t.selectedItem[`aria-label`] || t.selectedItem.textValue || ``, n = v.format(`selectedAnnouncement`, { optionText: e });
				b(n);
			}
			Z.current = t.selectedKey;
		}), $.useEffect(() => {
			if (t.isOpen) return N([i.current, r.current].filter((e) => e != null));
		}, [
			t.isOpen,
			i,
			r
		]), F(() => {
			!U && i.current && a(s(i.current)) === i.current && ie(i.current, null);
		}, [U]), de(p, `react-aria-item-action`, t.isOpen ? () => {
			t.close();
		} : void 0), {
			labelProps: {
				...R,
				onClick: `htmlFor` in R && R.htmlFor || e.isDisabled ? void 0 : () => {
					i.current?.focus(), A(`keyboard`);
				}
			},
			buttonProps: {
				...x,
				...lt,
				excludeFromTabOrder: !0,
				preventFocusOnPress: !0,
				onPress: ct,
				onPressStart: z,
				isDisabled: j || f
			},
			inputProps: re(at, {
				role: `combobox`,
				"aria-expanded": x[`aria-expanded`],
				"aria-controls": t.isOpen ? C.id : void 0,
				"aria-autocomplete": `list`,
				"aria-activedescendant": U ? ce(t, U.key) : void 0,
				onTouchEnd: I,
				autoCorrect: `off`,
				spellCheck: `false`
			}),
			listBoxProps: re(C, B, {
				onAction: void 0,
				autoFocus: t.focusStrategy || !0,
				shouldUseVirtualFocus: !0,
				shouldSelectOnPressUp: !0,
				shouldFocusOnHover: !0,
				linkBehavior: `selection`,
				UNSTABLE_itemBehavior: `action`
			}),
			valueProps: { id: H },
			descriptionProps: ot,
			errorMessageProps: st,
			isInvalid: L,
			validationErrors: rt,
			validationDetails: it
		};
	}({
		...i(e),
		label: q,
		inputRef: I,
		buttonRef: V,
		listBoxRef: W,
		popoverRef: G,
		name: f === `text` ? r : void 0,
		validationBehavior: z,
		labelElementType: J
	}, B), [rn, an] = $.useState(null), on = $.useCallback(() => {
		if (I.current && !U.current) {
			let e = V.current?.getBoundingClientRect(), t = I.current.getBoundingClientRect(), n = e ? Math.min(e.left, t.left) : t.left, r = e ? Math.max(e.right, t.right) : t.right;
			an(r - n + `px`);
		}
	}, [
		V,
		I,
		an
	]);
	R({
		ref: I,
		onResize: on
	});
	let sn = $.useMemo(() => ({ get current() {
		return U.current || I.current;
	} }), [U, I]), cn = $.useMemo(() => ({
		isOpen: B.isOpen,
		isDisabled: e.isDisabled || !1,
		isInvalid: Q.isInvalid || !1,
		isRequired: e.isRequired || !1,
		isReadOnly: e.isReadOnly || !1
	}), [
		B.isOpen,
		e.isDisabled,
		Q.isInvalid,
		e.isRequired,
		e.isReadOnly
	]), ln = p({
		...e,
		values: cn,
		defaultClassName: `react-aria-ComboBox`
	}), un = H(e, { global: !0 });
	delete un.id;
	let dn = [];
	if (r && f === `key`) {
		let t = Array.isArray(B.value) ? B.value : [B.value];
		t.length === 0 && (t = [null]), dn = t.map((t, n) => $.createElement(`input`, {
			key: n,
			type: `hidden`,
			name: r,
			form: e.form,
			value: t ?? ``
		}));
	}
	return $.createElement(ee, { values: [
		[ur, B],
		[j, {
			...dt,
			elementType: J,
			ref: K
		}],
		[v, {
			...X,
			ref: V,
			isPressed: B.isOpen
		}],
		[oe, {
			...Z,
			ref: I
		}],
		[C, {
			...Z,
			ref: $.useCallback((e) => {
				I.current = e, e && Y(e.tagName.toLowerCase() === `input` ? `label` : `span`);
			}, []),
			value: B.inputValue,
			onChange: (e) => B.setInputValue(e)
		}],
		[le, B],
		[d, {
			ref: G,
			triggerRef: sn,
			scrollRef: W,
			placement: `bottom start`,
			isNonModal: !0,
			trigger: `ComboBox`,
			style: { "--trigger-width": rn },
			clearContexts: ei
		}],
		[k, {
			...ut,
			ref: W
		}],
		[se, B],
		[M, { slots: {
			description: en,
			errorMessage: tn
		} }],
		[E, {
			ref: U,
			isInvalid: Q.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[x, Q],
		[ni, nn]
	] }, $.createElement(h.div, {
		...un,
		...ln,
		ref: n,
		slot: e.slot || void 0,
		"data-focused": B.isFocused || void 0,
		"data-open": B.isOpen || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-invalid": Q.isInvalid || void 0,
		"data-required": e.isRequired || void 0
	}, ln.children, dn));
}
var ni = $.createContext(null);
export { dr as t };

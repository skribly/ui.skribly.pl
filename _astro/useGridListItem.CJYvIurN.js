import { r as e } from "./rolldown-runtime.BLXQ4ufn.js";
import { n as t } from "./react-dom.D67QX-DD.js";
import { $ as ne, $t as re, At as i, H as a, Mt as o, Pt as s, Q, Rt as y, Zt as u, ct as ee, en as d, ht as f, jt as p, rn as b, st as v, x } from "./useOverflow.B66oVrUV.js";
import { n as _ } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { h, l, m } from "./useCollection.B72urF6F.js";
import { t as g } from "./useUpdateEffect.ENjwACy3.js";
import { l as S, r as te } from "./useLoadMoreSentinel.BjxyiktT.js";
import { r as C } from "./FocusScope.DUyiifMt.js";
import { t as w } from "./useHasTabbableChild.Yx6JUUg3.js";
var T = new WeakMap();
function E(e, t) {
	let { id: n } = T.get(e) ?? {};
	if (!n) throw Error(`Unknown list`);
	return `${n}-${function(e) {
		return typeof e == `string` ? e.replace(/\s*/g, ``) : `` + e;
	}(t)}`;
}
var n = {};
n = {
	deselectedItem: (e) => `${e.item} غير المحدد`,
	longPressToSelect: `اضغط مطولًا للدخول إلى وضع التحديد.`,
	select: `تحديد`,
	selectedAll: `جميع العناصر المحددة.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `لم يتم تحديد عناصر`,
		one: () => `${t.number(e.count)} عنصر محدد`,
		other: () => `${t.number(e.count)} عنصر محدد`
	})}.`,
	selectedItem: (e) => `${e.item} المحدد`
};
var r = {};
r = {
	deselectedItem: (e) => `${e.item} не е избран.`,
	longPressToSelect: `Натиснете и задръжте за да влезете в избирателен режим.`,
	select: `Изберете`,
	selectedAll: `Всички елементи са избрани.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Няма избрани елементи`,
		one: () => `${t.number(e.count)} избран елемент`,
		other: () => `${t.number(e.count)} избрани елементи`
	})}.`,
	selectedItem: (e) => `${e.item} избран.`
};
var D = {};
D = {
	deselectedItem: (e) => `Položka ${e.item} není vybrána.`,
	longPressToSelect: `Dlouhým stisknutím přejdete do režimu výběru.`,
	select: `Vybrat`,
	selectedAll: `Vybrány všechny položky.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nevybrány žádné položky`,
		one: () => `Vybrána ${t.number(e.count)} položka`,
		other: () => `Vybráno ${t.number(e.count)} položek`
	})}.`,
	selectedItem: (e) => `Vybrána položka ${e.item}.`
};
var O = {};
O = {
	deselectedItem: (e) => `${e.item} ikke valgt.`,
	longPressToSelect: `Lav et langt tryk for at aktivere valgtilstand.`,
	select: `Vælg`,
	selectedAll: `Alle elementer valgt.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Ingen elementer valgt`,
		one: () => `${t.number(e.count)} element valgt`,
		other: () => `${t.number(e.count)} elementer valgt`
	})}.`,
	selectedItem: (e) => `${e.item} valgt.`
};
var k = {};
k = {
	deselectedItem: (e) => `${e.item} nicht ausgewählt.`,
	longPressToSelect: `Gedrückt halten, um Auswahlmodus zu öffnen.`,
	select: `Auswählen`,
	selectedAll: `Alle Elemente ausgewählt.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Keine Elemente ausgewählt`,
		one: () => `${t.number(e.count)} Element ausgewählt`,
		other: () => `${t.number(e.count)} Elemente ausgewählt`
	})}.`,
	selectedItem: (e) => `${e.item} ausgewählt.`
};
var A = {};
A = {
	deselectedItem: (e) => `Δεν επιλέχθηκε το στοιχείο ${e.item}.`,
	longPressToSelect: `Πατήστε παρατεταμένα για να μπείτε σε λειτουργία επιλογής.`,
	select: `Επιλογή`,
	selectedAll: `Επιλέχθηκαν όλα τα στοιχεία.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Δεν επιλέχθηκαν στοιχεία`,
		one: () => `Επιλέχθηκε ${t.number(e.count)} στοιχείο`,
		other: () => `Επιλέχθηκαν ${t.number(e.count)} στοιχεία`
	})}.`,
	selectedItem: (e) => `Επιλέχθηκε το στοιχείο ${e.item}.`
};
var j = {};
j = {
	deselectedItem: (e) => `${e.item} not selected.`,
	select: `Select`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `No items selected`,
		one: () => `${t.number(e.count)} item selected`,
		other: () => `${t.number(e.count)} items selected`
	})}.`,
	selectedAll: `All items selected.`,
	selectedItem: (e) => `${e.item} selected.`,
	longPressToSelect: `Long press to enter selection mode.`
};
var M = {};
M = {
	deselectedItem: (e) => `${e.item} no seleccionado.`,
	longPressToSelect: `Mantenga pulsado para abrir el modo de selección.`,
	select: `Seleccionar`,
	selectedAll: `Todos los elementos seleccionados.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Ningún elemento seleccionado`,
		one: () => `${t.number(e.count)} elemento seleccionado`,
		other: () => `${t.number(e.count)} elementos seleccionados`
	})}.`,
	selectedItem: (e) => `${e.item} seleccionado.`
};
var N = {};
N = {
	deselectedItem: (e) => `${e.item} pole valitud.`,
	longPressToSelect: `Valikurežiimi sisenemiseks vajutage pikalt.`,
	select: `Vali`,
	selectedAll: `Kõik üksused valitud.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Üksusi pole valitud`,
		one: () => `${t.number(e.count)} üksus valitud`,
		other: () => `${t.number(e.count)} üksust valitud`
	})}.`,
	selectedItem: (e) => `${e.item} valitud.`
};
var P = {};
P = {
	deselectedItem: (e) => `Kohdetta ${e.item} ei valittu.`,
	longPressToSelect: `Siirry valintatilaan painamalla pitkään.`,
	select: `Valitse`,
	selectedAll: `Kaikki kohteet valittu.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Ei yhtään kohdetta valittu`,
		one: () => `${t.number(e.count)} kohde valittu`,
		other: () => `${t.number(e.count)} kohdetta valittu`
	})}.`,
	selectedItem: (e) => `${e.item} valittu.`
};
var F = {};
F = {
	deselectedItem: (e) => `${e.item} non sélectionné.`,
	longPressToSelect: `Appuyez de manière prolongée pour passer en mode de sélection.`,
	select: `Sélectionner`,
	selectedAll: `Tous les éléments sélectionnés.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Aucun élément sélectionné`,
		one: () => `${t.number(e.count)} élément sélectionné`,
		other: () => `${t.number(e.count)} éléments sélectionnés`
	})}.`,
	selectedItem: (e) => `${e.item} sélectionné.`
};
var I = {};
I = {
	deselectedItem: (e) => `${e.item} לא נבחר.`,
	longPressToSelect: `הקשה ארוכה לכניסה למצב בחירה.`,
	select: `בחר`,
	selectedAll: `כל הפריטים נבחרו.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `לא נבחרו פריטים`,
		one: () => `פריט ${t.number(e.count)} נבחר`,
		other: () => `${t.number(e.count)} פריטים נבחרו`
	})}.`,
	selectedItem: (e) => `${e.item} נבחר.`
};
var L = {};
L = {
	deselectedItem: (e) => `Stavka ${e.item} nije odabrana.`,
	longPressToSelect: `Dugo pritisnite za ulazak u način odabira.`,
	select: `Odaberite`,
	selectedAll: `Odabrane su sve stavke.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nije odabrana nijedna stavka`,
		one: () => `Odabrana je ${t.number(e.count)} stavka`,
		other: () => `Odabrano je ${t.number(e.count)} stavki`
	})}.`,
	selectedItem: (e) => `Stavka ${e.item} je odabrana.`
};
var R = {};
R = {
	deselectedItem: (e) => `${e.item} nincs kijelölve.`,
	longPressToSelect: `Nyomja hosszan a kijelöléshez.`,
	select: `Kijelölés`,
	selectedAll: `Az összes elem kijelölve.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Egy elem sincs kijelölve`,
		one: () => `${t.number(e.count)} elem kijelölve`,
		other: () => `${t.number(e.count)} elem kijelölve`
	})}.`,
	selectedItem: (e) => `${e.item} kijelölve.`
};
var z = {};
z = {
	deselectedItem: (e) => `${e.item} non selezionato.`,
	longPressToSelect: `Premi a lungo per passare alla modalità di selezione.`,
	select: `Seleziona`,
	selectedAll: `Tutti gli elementi selezionati.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nessun elemento selezionato`,
		one: () => `${t.number(e.count)} elemento selezionato`,
		other: () => `${t.number(e.count)} elementi selezionati`
	})}.`,
	selectedItem: (e) => `${e.item} selezionato.`
};
var B = {};
B = {
	deselectedItem: (e) => `${e.item} が選択されていません。`,
	longPressToSelect: `長押しして選択モードを開きます。`,
	select: `選択`,
	selectedAll: `すべての項目を選択しました。`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `項目が選択されていません`,
		one: () => `${t.number(e.count)} 項目を選択しました`,
		other: () => `${t.number(e.count)} 項目を選択しました`
	})}。`,
	selectedItem: (e) => `${e.item} を選択しました。`
};
var V = {};
V = {
	deselectedItem: (e) => `${e.item}이(가) 선택되지 않았습니다.`,
	longPressToSelect: `선택 모드로 들어가려면 길게 누르십시오.`,
	select: `선택`,
	selectedAll: `모든 항목이 선택되었습니다.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `선택된 항목이 없습니다`,
		one: () => `${t.number(e.count)}개 항목이 선택되었습니다`,
		other: () => `${t.number(e.count)}개 항목이 선택되었습니다`
	})}.`,
	selectedItem: (e) => `${e.item}이(가) 선택되었습니다.`
};
var H = {};
H = {
	deselectedItem: (e) => `${e.item} nepasirinkta.`,
	longPressToSelect: `Norėdami įjungti pasirinkimo režimą, paspauskite ir palaikykite.`,
	select: `Pasirinkti`,
	selectedAll: `Pasirinkti visi elementai.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nepasirinktas nė vienas elementas`,
		one: () => `Pasirinktas ${t.number(e.count)} elementas`,
		other: () => `Pasirinkta elementų: ${t.number(e.count)}`
	})}.`,
	selectedItem: (e) => `Pasirinkta: ${e.item}.`
};
var U = {};
U = {
	deselectedItem: (e) => `Vienums ${e.item} nav atlasīts.`,
	longPressToSelect: `Ilgi turiet nospiestu. lai ieslēgtu atlases režīmu.`,
	select: `Atlasīt`,
	selectedAll: `Atlasīti visi vienumi.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nav atlasīts neviens vienums`,
		one: () => `Atlasīto vienumu skaits: ${t.number(e.count)}`,
		other: () => `Atlasīto vienumu skaits: ${t.number(e.count)}`
	})}.`,
	selectedItem: (e) => `Atlasīts vienums ${e.item}.`
};
var W = {};
W = {
	deselectedItem: (e) => `${e.item} er ikke valgt.`,
	longPressToSelect: `Bruk et langt trykk for å gå inn i valgmodus.`,
	select: `Velg`,
	selectedAll: `Alle elementer er valgt.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Ingen elementer er valgt`,
		one: () => `${t.number(e.count)} element er valgt`,
		other: () => `${t.number(e.count)} elementer er valgt`
	})}.`,
	selectedItem: (e) => `${e.item} er valgt.`
};
var G = {};
G = {
	deselectedItem: (e) => `${e.item} niet geselecteerd.`,
	longPressToSelect: `Druk lang om de selectiemodus te openen.`,
	select: `Selecteren`,
	selectedAll: `Alle items geselecteerd.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Geen items geselecteerd`,
		one: () => `${t.number(e.count)} item geselecteerd`,
		other: () => `${t.number(e.count)} items geselecteerd`
	})}.`,
	selectedItem: (e) => `${e.item} geselecteerd.`
};
var K = {};
K = {
	deselectedItem: (e) => `Nie zaznaczono ${e.item}.`,
	longPressToSelect: `Naciśnij i przytrzymaj, aby wejść do trybu wyboru.`,
	select: `Zaznacz`,
	selectedAll: `Wszystkie zaznaczone elementy.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nie zaznaczono żadnych elementów`,
		one: () => `${t.number(e.count)} zaznaczony element`,
		other: () => `${t.number(e.count)} zaznaczonych elementów`
	})}.`,
	selectedItem: (e) => `Zaznaczono ${e.item}.`
};
var q = {};
q = {
	deselectedItem: (e) => `${e.item} não selecionado.`,
	longPressToSelect: `Mantenha pressionado para entrar no modo de seleção.`,
	select: `Selecionar`,
	selectedAll: `Todos os itens selecionados.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nenhum item selecionado`,
		one: () => `${t.number(e.count)} item selecionado`,
		other: () => `${t.number(e.count)} itens selecionados`
	})}.`,
	selectedItem: (e) => `${e.item} selecionado.`
};
var J = {};
J = {
	deselectedItem: (e) => `${e.item} não selecionado.`,
	longPressToSelect: `Prima continuamente para entrar no modo de seleção.`,
	select: `Selecionar`,
	selectedAll: `Todos os itens selecionados.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nenhum item selecionado`,
		one: () => `${t.number(e.count)} item selecionado`,
		other: () => `${t.number(e.count)} itens selecionados`
	})}.`,
	selectedItem: (e) => `${e.item} selecionado.`
};
var Y = {};
Y = {
	deselectedItem: (e) => `${e.item} neselectat.`,
	longPressToSelect: `Apăsați lung pentru a intra în modul de selectare.`,
	select: `Selectare`,
	selectedAll: `Toate elementele selectate.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Niciun element selectat`,
		one: () => `${t.number(e.count)} element selectat`,
		other: () => `${t.number(e.count)} elemente selectate`
	})}.`,
	selectedItem: (e) => `${e.item} selectat.`
};
var X = {};
X = {
	deselectedItem: (e) => `${e.item} не выбрано.`,
	longPressToSelect: `Нажмите и удерживайте для входа в режим выбора.`,
	select: `Выбрать`,
	selectedAll: `Выбраны все элементы.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Нет выбранных элементов`,
		one: () => `${t.number(e.count)} элемент выбран`,
		other: () => `${t.number(e.count)} элементов выбрано`
	})}.`,
	selectedItem: (e) => `${e.item} выбрано.`
};
var Z = {};
Z = {
	deselectedItem: (e) => `Nevybraté položky: ${e.item}.`,
	longPressToSelect: `Dlhším stlačením prejdite do režimu výberu.`,
	select: `Vybrať`,
	selectedAll: `Všetky vybraté položky.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Žiadne vybraté položky`,
		one: () => `${t.number(e.count)} vybratá položka`,
		other: () => `Počet vybratých položiek:${t.number(e.count)}`
	})}.`,
	selectedItem: (e) => `Vybraté položky: ${e.item}.`
};
var ie = {};
ie = {
	deselectedItem: (e) => `Element ${e.item} ni izbran.`,
	longPressToSelect: `Za izbirni način pritisnite in dlje časa držite.`,
	select: `Izberite`,
	selectedAll: `Vsi elementi so izbrani.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Noben element ni izbran`,
		one: () => `${t.number(e.count)} element je izbran`,
		other: () => `${t.number(e.count)} elementov je izbranih`
	})}.`,
	selectedItem: (e) => `Element ${e.item} je izbran.`
};
var ae = {};
ae = {
	deselectedItem: (e) => `${e.item} nije izabrano.`,
	longPressToSelect: `Dugo pritisnite za ulazak u režim biranja.`,
	select: `Izaberite`,
	selectedAll: `Izabrane su sve stavke.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Nije izabrana nijedna stavka`,
		one: () => `Izabrana je ${t.number(e.count)} stavka`,
		other: () => `Izabrano je ${t.number(e.count)} stavki`
	})}.`,
	selectedItem: (e) => `${e.item} je izabrano.`
};
var oe = {};
oe = {
	deselectedItem: (e) => `${e.item} ej markerat.`,
	longPressToSelect: `Tryck länge när du vill öppna väljarläge.`,
	select: `Markera`,
	selectedAll: `Alla markerade objekt.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Inga markerade objekt`,
		one: () => `${t.number(e.count)} markerat objekt`,
		other: () => `${t.number(e.count)} markerade objekt`
	})}.`,
	selectedItem: (e) => `${e.item} markerat.`
};
var se = {};
se = {
	deselectedItem: (e) => `${e.item} seçilmedi.`,
	longPressToSelect: `Seçim moduna girmek için uzun basın.`,
	select: `Seç`,
	selectedAll: `Tüm ögeler seçildi.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Hiçbir öge seçilmedi`,
		one: () => `${t.number(e.count)} öge seçildi`,
		other: () => `${t.number(e.count)} öge seçildi`
	})}.`,
	selectedItem: (e) => `${e.item} seçildi.`
};
var ce = {};
ce = {
	deselectedItem: (e) => `${e.item} не вибрано.`,
	longPressToSelect: `Виконайте довге натиснення, щоб перейти в режим вибору.`,
	select: `Вибрати`,
	selectedAll: `Усі елементи вибрано.`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `Жодних елементів не вибрано`,
		one: () => `${t.number(e.count)} елемент вибрано`,
		other: () => `Вибрано елементів: ${t.number(e.count)}`
	})}.`,
	selectedItem: (e) => `${e.item} вибрано.`
};
var le = {};
le = {
	deselectedItem: (e) => `未选择 ${e.item}。`,
	longPressToSelect: `长按以进入选择模式。`,
	select: `选择`,
	selectedAll: `已选择所有项目。`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `未选择项目`,
		one: () => `已选择 ${t.number(e.count)} 个项目`,
		other: () => `已选择 ${t.number(e.count)} 个项目`
	})}。`,
	selectedItem: (e) => `已选择 ${e.item}。`
};
var ue = {};
ue = {
	deselectedItem: (e) => `未選取「${e.item}」。`,
	longPressToSelect: `長按以進入選擇模式。`,
	select: `選取`,
	selectedAll: `已選取所有項目。`,
	selectedCount: (e, t) => `${t.plural(e.count, {
		"=0": `未選取任何項目`,
		one: () => `已選取 ${t.number(e.count)} 個項目`,
		other: () => `已選取 ${t.number(e.count)} 個項目`
	})}。`,
	selectedItem: (e) => `已選取「${e.item}」。`
};
var c = {};
c = {
	"ar-AE": n,
	"bg-BG": r,
	"cs-CZ": D,
	"da-DK": O,
	"de-DE": k,
	"el-GR": A,
	"en-US": j,
	"es-ES": M,
	"et-EE": N,
	"fi-FI": P,
	"fr-FR": F,
	"he-IL": I,
	"hr-HR": L,
	"hu-HU": R,
	"it-IT": z,
	"ja-JP": B,
	"ko-KR": V,
	"lt-LT": H,
	"lv-LV": U,
	"nb-NO": W,
	"nl-NL": G,
	"pl-PL": K,
	"pt-BR": q,
	"pt-PT": J,
	"ro-RO": Y,
	"ru-RU": X,
	"sk-SK": Z,
	"sl-SI": ie,
	"sr-SP": ae,
	"sv-SE": oe,
	"tr-TR": se,
	"uk-UA": ce,
	"zh-CN": le,
	"zh-TW": ue
};
var $ = e(t(), 1);
function de(e, t) {
	let { getRowText: n = (e) => t.collection.getTextValue?.(e) ?? t.collection.getItem(e)?.textValue } = e, r = _(function(e) {
		return e && e.__esModule ? e.default : e;
	}(c), `@react-aria/grid`), i = t.selectionManager.rawSelection, a = $.useRef(i), o = $.useCallback(() => {
		if (!t.selectionManager.isFocused || i === a.current) {
			a.current = i;
			return;
		}
		let e = et(i, a.current), o = et(a.current, i), s = t.selectionManager.selectionBehavior === `replace`, Q = [];
		if (t.selectionManager.selectedKeys.size === 1 && s) {
			let e = t.selectionManager.selectedKeys.keys().next().value;
			if (e != null && t.collection.getItem(e)) {
				let t = n(e);
				t && Q.push(r.format(`selectedItem`, { item: t }));
			}
		} else if (e.size === 1 && o.size === 0) {
			let t = e.keys().next().value;
			if (t != null) {
				let e = n(t);
				e && Q.push(r.format(`selectedItem`, { item: e }));
			}
		} else if (o.size === 1 && e.size === 0) {
			let e = o.keys().next().value;
			if (e != null && t.collection.getItem(e)) {
				let t = n(e);
				t && Q.push(r.format(`deselectedItem`, { item: t }));
			}
		}
		t.selectionManager.selectionMode === `multiple` && (Q.length === 0 || i === `all` || i.size > 1 || a.current === `all` || a.current?.size > 1) && Q.push(i === `all` ? r.format(`selectedAll`) : r.format(`selectedCount`, { count: i.size })), Q.length > 0 && x(Q.join(` `)), a.current = i;
	}, [
		i,
		t.selectionManager.selectedKeys,
		t.selectionManager.isFocused,
		t.selectionManager.selectionBehavior,
		t.selectionManager.selectionMode,
		t.collection,
		n,
		r
	]);
	g(() => {
		if (t.selectionManager.isFocused) o();
		else {
			let e = requestAnimationFrame(o);
			return () => cancelAnimationFrame(e);
		}
	}, [i, t.selectionManager.isFocused]);
}
function et(e, t) {
	let n = new Set();
	if (e === `all` || t === `all`) return n;
	for (let r of e.keys()) t.has(r) || n.add(r);
	return n;
}
function tt(e) {
	let t = _(function(e) {
		return e && e.__esModule ? e.default : e;
	}(c), `@react-aria/grid`), n = v(), r = (n === `pointer` || n === `virtual` || n == null) && typeof window < `u` && `ontouchstart` in window, i = $.useMemo(() => {
		let n = e.selectionManager.selectionMode, i = e.selectionManager.selectionBehavior, a;
		return r && (a = t.format(`longPressToSelect`)), i === `replace` && n !== `none` && e.hasItemActions ? a : void 0;
	}, [
		e.selectionManager.selectionMode,
		e.selectionManager.selectionBehavior,
		e.hasItemActions,
		t,
		r
	]);
	return m(i);
}
function nt(e, t, n) {
	let { isVirtualized: r, keyboardDelegate: i, layoutDelegate: o, onAction: s, disallowTypeAhead: Q, linkBehavior: y = `action`, keyboardNavigationBehavior: ee = `arrow`, escapeKeyBehavior: f = `clearSelection`, shouldSelectOnPressUp: p } = e;
	!e[`aria-label`] && !e[`aria-labelledby`] && console.warn(`An aria-label or aria-labelledby prop is required for accessibility.`);
	let { listProps: b } = te({
		selectionManager: t.selectionManager,
		collection: t.collection,
		disabledKeys: t.disabledKeys,
		ref: n,
		keyboardDelegate: i,
		layoutDelegate: o,
		isVirtualized: r,
		selectOnFocus: t.selectionManager.selectionBehavior === `replace`,
		shouldFocusWrap: e.shouldFocusWrap,
		linkBehavior: y,
		disallowTypeAhead: Q,
		autoFocus: e.autoFocus,
		escapeKeyBehavior: f,
		UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry
	}), v = d(e.id);
	T.set(t, {
		id: v,
		onAction: s,
		linkBehavior: y,
		keyboardNavigationBehavior: ee,
		shouldSelectOnPressUp: p
	});
	let x = tt({
		selectionManager: t.selectionManager,
		hasItemActions: !!s
	}), _ = w(n, { isDisabled: t.collection.size !== 0 }), h = a(e, { labelable: !0 }), l = u(h, {
		role: `grid`,
		id: v,
		"aria-multiselectable": t.selectionManager.selectionMode === `multiple` ? `true` : void 0
	}, t.collection.size === 0 ? { tabIndex: _ ? -1 : 0 } : b, x);
	return r && (l[`aria-rowcount`] = t.collection.size, l[`aria-colcount`] = 1), de({}, t), { gridProps: l };
}
var rt = {
	expand: {
		ltr: `ArrowRight`,
		rtl: `ArrowLeft`
	},
	collapse: {
		ltr: `ArrowLeft`,
		rtl: `ArrowRight`
	}
};
function it(e, t, n) {
	let { node: r, isVirtualized: a, focusMode: d = `row`, allowsArrowNavigation: v } = e, { direction: x } = ne(), { onAction: _, linkBehavior: m, keyboardNavigationBehavior: g, shouldSelectOnPressUp: te } = T.get(t), w = re(), D = $.useRef(null), O = () => {
		if (n.current !== null) {
			if (d === `child`) {
				if (p(n.current) && n.current !== o(y(n.current))) return;
				let e = C(n.current, { tabbable: !0 }).firstChild();
				if (e) {
					Q(e), h(e, { containingElement: S(e) });
					return;
				}
			}
			(D.current != null && r.key !== D.current || !p(n.current)) && Q(n.current);
		}
	}, k = {}, A = e.hasChildItems, j = t.selectionManager.isLink(r.key);
	if (r != null && `expandedKeys` in t) {
		let e = t.collection.getChildren?.(r.key);
		A ||= [...e ?? []].length > 1, _ == null && !j && t.selectionManager.selectionMode === `none` && A && (_ = () => t.toggleKey(r.key));
		let n = A ? t.expandedKeys.has(r.key) : void 0, i = 1, a = r.index;
		if (r.level >= 0 && r?.parentKey != null) {
			let e = t.collection.getItem(r.parentKey);
			if (e) {
				let n = function(e, t) {
					let n = t.getChildren?.(e.key), r = n ? Array.from(n) : [], i = r.length > 0 ? r[0] : null, a = [];
					for (; i;) a.push(i), i = i.nextKey == null ? null : t.getItem(i.nextKey);
					return a;
				}(e, t.collection);
				i = [...n].filter((e) => e.type === `item`).length, a > 0 && n[0].type !== `item` && --a;
			}
		} else i = [...t.collection].filter((e) => e.level === 0 && e.type === `item`).length;
		k = {
			"aria-expanded": n,
			"aria-level": r.level + 1,
			"aria-posinset": a + 1,
			"aria-setsize": i
		};
	}
	let { itemProps: M, ...N } = l({
		selectionManager: t.selectionManager,
		key: r.key,
		ref: n,
		isVirtualized: a,
		shouldSelectOnPressUp: e.shouldSelectOnPressUp || te,
		onAction: _ || r.props?.onAction ? b(r.props?.onAction, _ ? () => _(r.key) : void 0) : void 0,
		focus: O,
		linkBehavior: m
	}), P = (e) => {
		let a = o(y(n.current));
		if (!i(e.currentTarget, s(e)) || !n.current || !a) return;
		let u = C(n.current);
		if (u.currentNode = a, !at(e, t, r, A, x, a, n.current, v)) switch (e.key) {
			case `ArrowLeft`:
				if (g === `arrow`) {
					let t = x === `rtl` ? u.nextNode() : u.previousNode();
					if (t) e.preventDefault(), e.stopPropagation(), Q(t), h(t, { containingElement: S(n.current) });
					else if (e.preventDefault(), e.stopPropagation(), x === `rtl`) Q(n.current), h(n.current, { containingElement: S(n.current) });
					else {
						u.currentNode = n.current;
						let e = ot(u);
						e && (Q(e), h(e, { containingElement: S(n.current) }));
					}
				}
				break;
			case `ArrowRight`:
				if (g === `arrow`) {
					let t = x === `rtl` ? u.previousNode() : u.nextNode();
					if (t) e.preventDefault(), e.stopPropagation(), Q(t), h(t, { containingElement: S(n.current) });
					else if (e.preventDefault(), e.stopPropagation(), x === `ltr`) Q(n.current), h(n.current, { containingElement: S(n.current) });
					else {
						u.currentNode = n.current;
						let e = ot(u);
						e && (Q(e), h(e, { containingElement: S(n.current) }));
					}
				}
				break;
			case `ArrowUp`:
			case `ArrowDown`: !e.altKey && i(n.current, s(e)) && (e.stopPropagation(), e.preventDefault(), n.current.parentElement?.dispatchEvent(new KeyboardEvent(e.nativeEvent.type, e.nativeEvent)));
		}
	}, F = (e) => {
		D.current = r.key, s(e) === n.current ? d === `child` && e.relatedTarget && i(n.current, e.relatedTarget) || requestAnimationFrame(() => {
			d === `child` && o(y(n.current)) === n.current && O();
		}) : ee() || t.selectionManager.setFocusedKey(r.key);
	}, I = (e) => {
		let a = o(y(n.current));
		if (i(e.currentTarget, s(e)) && n.current && a) {
			if (g === `tab`) {
				if (s(e) !== n.current && e.key !== `Tab`) {
					e.stopPropagation();
					return;
				}
				if (at(e, t, r, A, x, a, n.current, v)) return;
			}
			if (e.key === `Tab` && g === `tab`) {
				let t = C(n.current, { tabbable: !0 });
				t.currentNode = a, (e.shiftKey ? t.previousNode() : t.nextNode()) && e.stopPropagation();
			}
		}
	}, L = f(r.props), R = N.hasAction ? L : {}, z = u(M, R, {
		role: `row`,
		onKeyDownCapture: g === `arrow` || v ? P : void 0,
		onFocus: F,
		"aria-label": r[`aria-label`] || r.textValue || void 0,
		"aria-selected": t.selectionManager.canSelectItem(r.key) ? t.selectionManager.isSelected(r.key) : void 0,
		"aria-disabled": t.selectionManager.isDisabled(r.key) || void 0,
		"aria-labelledby": w && (r[`aria-label`] || r.textValue) ? `${E(t, r.key)} ${w}` : void 0,
		id: E(t, r.key)
	});
	d === `child` && v && g === `tab` && (z.tabIndex = -1);
	let B = z.onKeyDown;
	if (z.onKeyDown = (e) => {
		I(e), e.isPropagationStopped() || B?.(e);
	}, a) {
		let { collection: e } = t;
		z[`aria-rowindex`] = [...e].find((e) => e.type === `section`) ? [...e.getKeys()].filter((t) => e.getItem(t)?.type !== `section`).findIndex((e) => e === r.key) + 1 : r.index + 1;
	}
	let V = {
		role: `gridcell`,
		"aria-colindex": 1
	};
	return {
		rowProps: { ...u(z, k) },
		gridCellProps: V,
		descriptionProps: { id: w },
		...N
	};
}
function at(e, t, n, r, i, a, o, s) {
	if (!(`expandedKeys` in t) || !s && a !== o) return !1;
	if (e.key === rt.expand[i] && t.selectionManager.focusedKey === n.key && r && !t.expandedKeys.has(n.key)) return t.toggleKey(n.key), e.stopPropagation(), !0;
	if (e.key === rt.collapse[i] && t.selectionManager.focusedKey === n.key) {
		if (r && t.expandedKeys.has(n.key)) return t.toggleKey(n.key), e.stopPropagation(), !0;
		if (!t.expandedKeys.has(n.key) && n.parentKey && t.collection.getItem(n.parentKey)?.type === `item`) return t.selectionManager.setFocusedKey(n.parentKey), e.stopPropagation(), !0;
	}
	return !1;
}
function ot(e) {
	let t = null, n = null;
	do
		(n = e.lastChild()) && (t = n);
	while (n);
	return t;
}
export { c as a, de as i, nt as n, E as o, tt as r, it as t };

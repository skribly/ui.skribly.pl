import { n as e, r as t } from "./rolldown-runtime.XKyaHtl9.js";
import { $ as n, $t as r, At as i, Ct as a, D as o, E as s, F as c, Gt as l, H as u, Ht as d, I as f, Jt as p, L as m, M as h, Mt as g, N as _, P as v, Pt as y, T as b, Tt as x, Ut as S, Vt as C, Wt as w, X as T, Xt as E, Yt as D, Z as O, Zt as k, _ as A, d as j, en as M, g as N, it as P, j as F, k as I, kt as L, nn as R, qt as z, tt as B, v as ee, x as te, y as V } from "./useOverflow.7j_41BBS.js";
import { n as ne, t as re } from "./react-dom.B9zIfLd2.js";
import { a as ie } from "./doc.Z6XjBBHr.js";
import { t as H } from "./Button.Uy4gpDi2.js";
import { t as ae } from "./Checkbox.BBwk2V0Z.js";
import { n as oe } from "./Checkbox.2tVSRwZE.js";
import { a as se, c as ce, d as le, f as ue, l as de, m as fe, n as U, o as pe, p as W, r as me, s as he, t as ge, u as _e } from "./styles.DP1Vu3kA.js";
import { n as ve, r as ye, t as be } from "./TagGroup.DdD0ajV0.js";
import { i as xe, n as Se, r as Ce, t as we } from "./useLocalizedStringFormatter.zx84KaCG.js";
import { r as Te, t as Ee } from "./useFormReset.B-_g8wwV.js";
import { t as De } from "./useMove.Dh-hH97Y.js";
import { n as Oe, t as ke } from "./VisuallyHidden.CyBsnN3z.js";
import { t as Ae } from "./useControlledState.DijOhE0s.js";
import { n as je, t as Me } from "./Group.DnvAwul0.js";
import { n as Ne, r as Pe } from "./useTextField.CN1Fkbz1.js";
import { n as Fe, t as Ie } from "./Text.diwsWZcL.js";
import { a as Le, i as Re, n as ze, o as Be, r as Ve, s as He, t as Ue } from "./NumberField.pVGT6f2d.js";
import { c as We, i as Ge, n as Ke, o as qe, t as Je } from "./useFormValidation.B_U_AIbJ.js";
import { a as Ye, c as Xe, i as Ze, l as Qe, n as $e, o as et, r as tt, s as nt, t as rt } from "./Range.A7psvdSV.js";
import { n as it, t as at } from "./SearchField.B8OXZ_7t.js";
import { i as ot, t as st } from "./ListBox.B4StHPdN.js";
import { d as ct, i as lt, n as ut, r as dt, t as ft, u as pt, v as mt, y as ht } from "./Dialog.DONF57wZ.js";
import { n as gt, r as _t, t as vt } from "./useDateFormatter.FRl4ELjX.js";
import { t as yt } from "./useUpdateEffect.xGlqOFQC.js";
import { l as bt } from "./useLoadMoreSentinel.WZa2iP3F.js";
import { h as xt, m as St } from "./useCollection.Bt84NdY_.js";
import { i as Ct, r as wt } from "./FocusScope.B2Y9HiZ4.js";
import { t as Tt } from "./useEvent.DQu36jy-.js";
import { t as Et } from "./useFilter.C_Mta515.js";
import { t as Dt } from "./useOverlayTriggerState.pfFp3TQR.js";
import { t as Ot } from "./DropZone.CgJ8TTaw.js";
import { t as kt } from "./FileTrigger.DuhVUR9e.js";
import { x as At } from "./useDrop.SVmqNfvZ.js";
import { t as jt } from "./FormActions.4rmnDGve.js";
import { t as Mt } from "./FormErrorSummary.Bx9Gi0Nm.js";
import { n as Nt, t as Pt } from "./TextField.ToMg1mXk.js";
import { t as Ft } from "./TextField.Dt3ATGPU.js";
import { t as It } from "./IconButton.gfmKMcDm.js";
import { a as Lt, i as Rt, n as zt, r as Bt, t as Vt } from "./Select.Ccv10mWo.js";
import { n as Ht, t as Ut } from "./RadioGroup.ChUlIH1I.js";
import { t as Wt } from "./ComboBox.Coam8YkB.js";
import { t as Gt } from "./NudgeButtons.CjWycnCJ.js";
import { n as Kt, r as qt } from "./GridList.BiNGren5.js";
import { t as Jt } from "./Segmented.ClV-Vr7m.js";
import { n as Yt, t as Xt } from "./Switch.BxEV2wYw.js";
import { t as Zt } from "./Textarea.Cct87v9W.js";
import { n as Qt, t as $t } from "./Switch.BxBfn-6C.js";
var en = {};
en = {
	dateRange: (e) => `${e.startDate} \u{625}\u{644}\u{649} ${e.endDate}`,
	dateSelected: (e) => `${e.date} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}`,
	finishRangeSelectionPrompt: `انقر لإنهاء عملية تحديد نطاق التاريخ`,
	maximumDate: `آخر تاريخ متاح`,
	minimumDate: `أول تاريخ متاح`,
	next: `التالي`,
	previous: `السابق`,
	selectedDateDescription: (e) => `\u{62A}\u{627}\u{631}\u{64A}\u{62E} \u{645}\u{62D}\u{62F}\u{62F}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{627}\u{644}\u{645}\u{62F}\u{649} \u{627}\u{644}\u{632}\u{645}\u{646}\u{64A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.dateRange}`,
	startRangeSelectionPrompt: `انقر لبدء عملية تحديد نطاق التاريخ`,
	todayDate: (e) => `\u{627}\u{644}\u{64A}\u{648}\u{645}\u{60C} ${e.date}`,
	todayDateSelected: (e) => `\u{627}\u{644}\u{64A}\u{648}\u{645}\u{60C} ${e.date} \u{645}\u{62D}\u{62F}\u{62F}`
};
var tn = {};
tn = {
	dateRange: (e) => `${e.startDate} \u{434}\u{43E} ${e.endDate}`,
	dateSelected: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{43E} \u{435} ${e.date}`,
	finishRangeSelectionPrompt: `Натиснете, за да довършите избора на времеви интервал`,
	maximumDate: `Последна налична дата`,
	minimumDate: `Първа налична дата`,
	next: `Напред`,
	previous: `Назад`,
	selectedDateDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.dateRange}`,
	startRangeSelectionPrompt: `Натиснете, за да пристъпите към избора на времеви интервал`,
	todayDate: (e) => `\u{414}\u{43D}\u{435}\u{441}, ${e.date}`,
	todayDateSelected: (e) => `\u{414}\u{43D}\u{435}\u{441}, ${e.date} \u{441}\u{430} \u{438}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{438}`
};
var nn = {};
nn = {
	dateRange: (e) => `${e.startDate} a\u{17E} ${e.endDate}`,
	dateSelected: (e) => `Vybr\xe1no ${e.date}`,
	finishRangeSelectionPrompt: `Kliknutím dokončíte výběr rozsahu dat`,
	maximumDate: `Poslední dostupné datum`,
	minimumDate: `První dostupné datum`,
	next: `Další`,
	previous: `Předchozí`,
	selectedDateDescription: (e) => `Vybran\xe9 datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybran\xe9 obdob\xed: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknutím zahájíte výběr rozsahu dat`,
	todayDate: (e) => `Dnes, ${e.date}`,
	todayDateSelected: (e) => `Dnes, vybr\xe1no ${e.date}`
};
var rn = {};
rn = {
	dateRange: (e) => `${e.startDate} til ${e.endDate}`,
	dateSelected: (e) => `${e.date} valgt`,
	finishRangeSelectionPrompt: `Klik for at fuldføre valg af datoområde`,
	maximumDate: `Sidste ledige dato`,
	minimumDate: `Første ledige dato`,
	next: `Næste`,
	previous: `Forrige`,
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt interval: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klik for at starte valg af datoområde`,
	todayDate: (e) => `I dag, ${e.date}`,
	todayDateSelected: (e) => `I dag, ${e.date} valgt`
};
var an = {};
an = {
	dateRange: (e) => `${e.startDate} bis ${e.endDate}`,
	dateSelected: (e) => `${e.date} ausgew\xe4hlt`,
	finishRangeSelectionPrompt: `Klicken, um die Auswahl des Datumsbereichs zu beenden`,
	maximumDate: `Letztes verfügbares Datum`,
	minimumDate: `Erstes verfügbares Datum`,
	next: `Weiter`,
	previous: `Zurück`,
	selectedDateDescription: (e) => `Ausgew\xe4hltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgew\xe4hlter Bereich: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klicken, um die Auswahl des Datumsbereichs zu beginnen`,
	todayDate: (e) => `Heute, ${e.date}`,
	todayDateSelected: (e) => `Heute, ${e.date} ausgew\xe4hlt`
};
var on = {};
on = {
	dateRange: (e) => `${e.startDate} \u{3AD}\u{3C9}\u{3C2} ${e.endDate}`,
	dateSelected: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3AD}\u{3C7}\u{3B8}\u{3B7}\u{3BA}\u{3B5} ${e.date}`,
	finishRangeSelectionPrompt: `Κάντε κλικ για να ολοκληρώσετε την επιλογή εύρους ημερομηνιών`,
	maximumDate: `Τελευταία διαθέσιμη ημερομηνία`,
	minimumDate: `Πρώτη διαθέσιμη ημερομηνία`,
	next: `Επόμενο`,
	previous: `Προηγούμενο`,
	selectedDateDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3B7}\u{3BC}\u{3B5}\u{3C1}\u{3BF}\u{3BC}\u{3B7}\u{3BD}\u{3AF}\u{3B1}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3BF} \u{3B5}\u{3CD}\u{3C1}\u{3BF}\u{3C2}: ${e.dateRange}`,
	startRangeSelectionPrompt: `Κάντε κλικ για να ξεκινήσετε την επιλογή εύρους ημερομηνιών`,
	todayDate: (e) => `\u{3A3}\u{3AE}\u{3BC}\u{3B5}\u{3C1}\u{3B1}, ${e.date}`,
	todayDateSelected: (e) => `\u{3A3}\u{3AE}\u{3BC}\u{3B5}\u{3C1}\u{3B1}, \u{3B5}\u{3C0}\u{3B9}\u{3BB}\u{3AD}\u{3C7}\u{3C4}\u{3B7}\u{3BA}\u{3B5} ${e.date}`
};
var sn = {};
sn = {
	previous: `Previous`,
	next: `Next`,
	selectedDateDescription: (e) => `Selected Date: ${e.date}`,
	selectedRangeDescription: (e) => `Selected Range: ${e.dateRange}`,
	todayDate: (e) => `Today, ${e.date}`,
	todayDateSelected: (e) => `Today, ${e.date} selected`,
	dateSelected: (e) => `${e.date} selected`,
	startRangeSelectionPrompt: `Click to start selecting date range`,
	finishRangeSelectionPrompt: `Click to finish selecting date range`,
	minimumDate: `First available date`,
	maximumDate: `Last available date`,
	dateRange: (e) => `${e.startDate} to ${e.endDate}`
};
var cn = {};
cn = {
	dateRange: (e) => `${e.startDate} a ${e.endDate}`,
	dateSelected: (e) => `${e.date} seleccionado`,
	finishRangeSelectionPrompt: `Haga clic para terminar de seleccionar rango de fechas`,
	maximumDate: `Última fecha disponible`,
	minimumDate: `Primera fecha disponible`,
	next: `Siguiente`,
	previous: `Anterior`,
	selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo seleccionado: ${e.dateRange}`,
	startRangeSelectionPrompt: `Haga clic para comenzar a seleccionar un rango de fechas`,
	todayDate: (e) => `Hoy, ${e.date}`,
	todayDateSelected: (e) => `Hoy, ${e.date} seleccionado`
};
var ln = {};
ln = {
	dateRange: (e) => `${e.startDate} kuni ${e.endDate}`,
	dateSelected: (e) => `${e.date} valitud`,
	finishRangeSelectionPrompt: `Klõpsake kuupäevavahemiku valimise lõpetamiseks`,
	maximumDate: `Viimane saadaolev kuupäev`,
	minimumDate: `Esimene saadaolev kuupäev`,
	next: `Järgmine`,
	previous: `Eelmine`,
	selectedDateDescription: (e) => `Valitud kuup\xe4ev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klõpsake kuupäevavahemiku valimiseks`,
	todayDate: (e) => `T\xe4na, ${e.date}`,
	todayDateSelected: (e) => `T\xe4na, ${e.date} valitud`
};
var un = {};
un = {
	dateRange: (e) => `${e.startDate} \u{2013} ${e.endDate}`,
	dateSelected: (e) => `${e.date} valittu`,
	finishRangeSelectionPrompt: `Lopeta päivämääräalueen valinta napsauttamalla tätä.`,
	maximumDate: `Viimeinen varattavissa oleva päivämäärä`,
	minimumDate: `Ensimmäinen varattavissa oleva päivämäärä`,
	next: `Seuraava`,
	previous: `Edellinen`,
	selectedDateDescription: (e) => `Valittu p\xe4iv\xe4m\xe4\xe4r\xe4: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikav\xe4li: ${e.dateRange}`,
	startRangeSelectionPrompt: `Aloita päivämääräalueen valinta napsauttamalla tätä.`,
	todayDate: (e) => `T\xe4n\xe4\xe4n, ${e.date}`,
	todayDateSelected: (e) => `T\xe4n\xe4\xe4n, ${e.date} valittu`
};
var dn = {};
dn = {
	dateRange: (e) => `${e.startDate} \xe0 ${e.endDate}`,
	dateSelected: (e) => `${e.date} s\xe9lectionn\xe9`,
	finishRangeSelectionPrompt: `Cliquer pour finir de sélectionner la plage de dates`,
	maximumDate: `Dernière date disponible`,
	minimumDate: `Première date disponible`,
	next: `Suivant`,
	previous: `Précédent`,
	selectedDateDescription: (e) => `Date s\xe9lectionn\xe9e\xa0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage s\xe9lectionn\xe9e\xa0: ${e.dateRange}`,
	startRangeSelectionPrompt: `Cliquer pour commencer à sélectionner la plage de dates`,
	todayDate: (e) => `Aujourd'hui, ${e.date}`,
	todayDateSelected: (e) => `Aujourd\u{2019}hui, ${e.date} s\xe9lectionn\xe9`
};
var fn = {};
fn = {
	dateRange: (e) => `${e.startDate} \u{5E2}\u{5D3} ${e.endDate}`,
	dateSelected: (e) => `${e.date} \u{5E0}\u{5D1}\u{5D7}\u{5E8}`,
	finishRangeSelectionPrompt: `חץ כדי לסיים את בחירת טווח התאריכים`,
	maximumDate: `תאריך פנוי אחרון`,
	minimumDate: `תאריך פנוי ראשון`,
	next: `הבא`,
	previous: `הקודם`,
	selectedDateDescription: (e) => `\u{5EA}\u{5D0}\u{5E8}\u{5D9}\u{5DA} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{5D8}\u{5D5}\u{5D5}\u{5D7} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.dateRange}`,
	startRangeSelectionPrompt: `לחץ כדי להתחיל בבחירת טווח התאריכים`,
	todayDate: (e) => `\u{5D4}\u{5D9}\u{5D5}\u{5DD}, ${e.date}`,
	todayDateSelected: (e) => `\u{5D4}\u{5D9}\u{5D5}\u{5DD}, ${e.date} \u{5E0}\u{5D1}\u{5D7}\u{5E8}`
};
var pn = {};
pn = {
	dateRange: (e) => `${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `${e.date} odabran`,
	finishRangeSelectionPrompt: `Kliknite da dovršite raspon odabranih datuma`,
	maximumDate: `Posljednji raspoloživi datum`,
	minimumDate: `Prvi raspoloživi datum`,
	next: `Sljedeći`,
	previous: `Prethodni`,
	selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Odabrani raspon: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknite da započnete raspon odabranih datuma`,
	todayDate: (e) => `Danas, ${e.date}`,
	todayDateSelected: (e) => `Danas, odabran ${e.date}`
};
var mn = {};
mn = {
	dateRange: (e) => `${e.startDate}\u{2013}${e.endDate}`,
	dateSelected: (e) => `${e.date} kiv\xe1lasztva`,
	finishRangeSelectionPrompt: `Kattintson a dátumtartomány kijelölésének befejezéséhez`,
	maximumDate: `Utolsó elérhető dátum`,
	minimumDate: `Az első elérhető dátum`,
	next: `Következő`,
	previous: `Előző`,
	selectedDateDescription: (e) => `Kijel\xf6lt d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijel\xf6lt tartom\xe1ny: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kattintson a dátumtartomány kijelölésének indításához`,
	todayDate: (e) => `Ma, ${e.date}`,
	todayDateSelected: (e) => `Ma, ${e.date} kijel\xf6lve`
};
var hn = {};
hn = {
	dateRange: (e) => `Da ${e.startDate} a ${e.endDate}`,
	dateSelected: (e) => `${e.date} selezionata`,
	finishRangeSelectionPrompt: `Fai clic per completare la selezione dell’intervallo di date`,
	maximumDate: `Ultima data disponibile`,
	minimumDate: `Prima data disponibile`,
	next: `Successivo`,
	previous: `Precedente`,
	selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
	selectedRangeDescription: (e) => `Intervallo selezionato: ${e.dateRange}`,
	startRangeSelectionPrompt: `Fai clic per selezionare l’intervallo di date`,
	todayDate: (e) => `Oggi, ${e.date}`,
	todayDateSelected: (e) => `Oggi, ${e.date} selezionata`
};
var gn = {};
gn = {
	dateRange: (e) => `${e.startDate} \u{304B}\u{3089} ${e.endDate}`,
	dateSelected: (e) => `${e.date} \u{3092}\u{9078}\u{629E}`,
	finishRangeSelectionPrompt: `クリックして日付範囲の選択を終了`,
	maximumDate: `最終利用可能日`,
	minimumDate: `最初の利用可能日`,
	next: `次へ`,
	previous: `前へ`,
	selectedDateDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{65E5}\u{4ED8} : ${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{629E}\u{7BC4}\u{56F2} : ${e.dateRange}`,
	startRangeSelectionPrompt: `クリックして日付範囲の選択を開始`,
	todayDate: (e) => `\u{672C}\u{65E5}\u{3001}${e.date}`,
	todayDateSelected: (e) => `\u{672C}\u{65E5}\u{3001}${e.date} \u{3092}\u{9078}\u{629E}`
};
var _n = {};
_n = {
	dateRange: (e) => `${e.startDate} ~ ${e.endDate}`,
	dateSelected: (e) => `${e.date} \u{C120}\u{D0DD}\u{B428}`,
	finishRangeSelectionPrompt: `날짜 범위 선택을 완료하려면 클릭하십시오.`,
	maximumDate: `마지막으로 사용 가능한 일자`,
	minimumDate: `처음으로 사용 가능한 일자`,
	next: `다음`,
	previous: `이전`,
	selectedDateDescription: (e) => `\u{C120}\u{D0DD} \u{C77C}\u{C790}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{C120}\u{D0DD} \u{BC94}\u{C704}: ${e.dateRange}`,
	startRangeSelectionPrompt: `날짜 범위 선택을 시작하려면 클릭하십시오.`,
	todayDate: (e) => `\u{C624}\u{B298}, ${e.date}`,
	todayDateSelected: (e) => `\u{C624}\u{B298}, ${e.date} \u{C120}\u{D0DD}\u{B428}`
};
var vn = {};
vn = {
	dateRange: (e) => `Nuo ${e.startDate} iki ${e.endDate}`,
	dateSelected: (e) => `Pasirinkta ${e.date}`,
	finishRangeSelectionPrompt: `Spustelėkite, kad baigtumėte pasirinkti datų intervalą`,
	maximumDate: `Paskutinė galima data`,
	minimumDate: `Pirmoji galima data`,
	next: `Paskesnis`,
	previous: `Ankstesnis`,
	selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
	selectedRangeDescription: (e) => `Pasirinktas intervalas: ${e.dateRange}`,
	startRangeSelectionPrompt: `Spustelėkite, kad pradėtumėte pasirinkti datų intervalą`,
	todayDate: (e) => `\u{160}iandien, ${e.date}`,
	todayDateSelected: (e) => `\u{160}iandien, pasirinkta ${e.date}`
};
var yn = {};
yn = {
	dateRange: (e) => `No ${e.startDate} l\u{12B}dz ${e.endDate}`,
	dateSelected: (e) => `Atlas\u{12B}ts: ${e.date}`,
	finishRangeSelectionPrompt: `Noklikšķiniet, lai pabeigtu datumu diapazona atlasi`,
	maximumDate: `Pēdējais pieejamais datums`,
	minimumDate: `Pirmais pieejamais datums`,
	next: `Tālāk`,
	previous: `Atpakaļ`,
	selectedDateDescription: (e) => `Atlas\u{12B}tais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlas\u{12B}tais diapazons: ${e.dateRange}`,
	startRangeSelectionPrompt: `Noklikšķiniet, lai sāktu datumu diapazona atlasi`,
	todayDate: (e) => `\u{160}odien, ${e.date}`,
	todayDateSelected: (e) => `Atlas\u{12B}ta \u{161}odiena, ${e.date}`
};
var bn = {};
bn = {
	dateRange: (e) => `${e.startDate} til ${e.endDate}`,
	dateSelected: (e) => `${e.date} valgt`,
	finishRangeSelectionPrompt: `Klikk for å fullføre valg av datoområde`,
	maximumDate: `Siste tilgjengelige dato`,
	minimumDate: `Første tilgjengelige dato`,
	next: `Neste`,
	previous: `Forrige`,
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt omr\xe5de: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klikk for å starte valg av datoområde`,
	todayDate: (e) => `I dag, ${e.date}`,
	todayDateSelected: (e) => `I dag, ${e.date} valgt`
};
var xn = {};
xn = {
	dateRange: (e) => `${e.startDate} tot ${e.endDate}`,
	dateSelected: (e) => `${e.date} geselecteerd`,
	finishRangeSelectionPrompt: `Klik om de selectie van het datumbereik te voltooien`,
	maximumDate: `Laatste beschikbare datum`,
	minimumDate: `Eerste beschikbare datum`,
	next: `Volgende`,
	previous: `Vorige`,
	selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
	selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klik om het datumbereik te selecteren`,
	todayDate: (e) => `Vandaag, ${e.date}`,
	todayDateSelected: (e) => `Vandaag, ${e.date} geselecteerd`
};
var Sn = {};
Sn = {
	dateRange: (e) => `${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `Wybrano ${e.date}`,
	finishRangeSelectionPrompt: `Kliknij, aby zakończyć wybór zakresu dat`,
	maximumDate: `Ostatnia dostępna data`,
	minimumDate: `Pierwsza dostępna data`,
	next: `Dalej`,
	previous: `Wstecz`,
	selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
	selectedRangeDescription: (e) => `Wybrany zakres: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknij, aby rozpocząć wybór zakresu dat`,
	todayDate: (e) => `Dzisiaj, ${e.date}`,
	todayDateSelected: (e) => `Dzisiaj wybrano ${e.date}`
};
var Cn = {};
Cn = {
	dateRange: (e) => `${e.startDate} a ${e.endDate}`,
	dateSelected: (e) => `${e.date} selecionado`,
	finishRangeSelectionPrompt: `Clique para concluir a seleção do intervalo de datas`,
	maximumDate: `Última data disponível`,
	minimumDate: `Primeira data disponível`,
	next: `Próximo`,
	previous: `Anterior`,
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.dateRange}`,
	startRangeSelectionPrompt: `Clique para iniciar a seleção do intervalo de datas`,
	todayDate: (e) => `Hoje, ${e.date}`,
	todayDateSelected: (e) => `Hoje, ${e.date} selecionado`
};
var wn = {};
wn = {
	dateRange: (e) => `${e.startDate} a ${e.endDate}`,
	dateSelected: (e) => `${e.date} selecionado`,
	finishRangeSelectionPrompt: `Clique para terminar de selecionar o intervalo de datas`,
	maximumDate: `Última data disponível`,
	minimumDate: `Primeira data disponível`,
	next: `Próximo`,
	previous: `Anterior`,
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.dateRange}`,
	startRangeSelectionPrompt: `Clique para começar a selecionar o intervalo de datas`,
	todayDate: (e) => `Hoje, ${e.date}`,
	todayDateSelected: (e) => `Hoje, ${e.date} selecionado`
};
var Tn = {};
Tn = {
	dateRange: (e) => `De la ${e.startDate} p\xe2n\u{103} la ${e.endDate}`,
	dateSelected: (e) => `${e.date} selectat\u{103}`,
	finishRangeSelectionPrompt: `Apăsaţi pentru a finaliza selecţia razei pentru dată`,
	maximumDate: `Ultima dată disponibilă`,
	minimumDate: `Prima dată disponibilă`,
	next: `Următorul`,
	previous: `Înainte`,
	selectedDateDescription: (e) => `Dat\u{103} selectat\u{103}: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: ${e.dateRange}`,
	startRangeSelectionPrompt: `Apăsaţi pentru a începe selecţia razei pentru dată`,
	todayDate: (e) => `Ast\u{103}zi, ${e.date}`,
	todayDateSelected: (e) => `Azi, ${e.date} selectat\u{103}`
};
var En = {};
En = {
	dateRange: (e) => `\u{421} ${e.startDate} \u{43F}\u{43E} ${e.endDate}`,
	dateSelected: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43E} ${e.date}`,
	finishRangeSelectionPrompt: `Щелкните, чтобы завершить выбор диапазона дат`,
	maximumDate: `Последняя доступная дата`,
	minimumDate: `Первая доступная дата`,
	next: `Далее`,
	previous: `Назад`,
	selectedDateDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{430}\u{44F} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{44B}\u{439} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.dateRange}`,
	startRangeSelectionPrompt: `Щелкните, чтобы начать выбор диапазона дат`,
	todayDate: (e) => `\u{421}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}, ${e.date}`,
	todayDateSelected: (e) => `\u{421}\u{435}\u{433}\u{43E}\u{434}\u{43D}\u{44F}, \u{432}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43E} ${e.date}`
};
var Dn = {};
Dn = {
	dateRange: (e) => `Od ${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `Vybrat\xfd d\xe1tum ${e.date}`,
	finishRangeSelectionPrompt: `Kliknutím dokončíte výber rozsahu dátumov`,
	maximumDate: `Posledný dostupný dátum`,
	minimumDate: `Prvý dostupný dátum`,
	next: `Nasledujúce`,
	previous: `Predchádzajúce`,
	selectedDateDescription: (e) => `Vybrat\xfd d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrat\xfd rozsah: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknutím spustíte výber rozsahu dátumov`,
	todayDate: (e) => `Dnes ${e.date}`,
	todayDateSelected: (e) => `Vybrat\xfd dne\u{161}n\xfd d\xe1tum ${e.date}`
};
var On = {};
On = {
	dateRange: (e) => `${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `${e.date} izbrano`,
	finishRangeSelectionPrompt: `Kliknite za dokončanje izbire datumskega obsega`,
	maximumDate: `Zadnji razpoložljivi datum`,
	minimumDate: `Prvi razpoložljivi datum`,
	next: `Naprej`,
	previous: `Nazaj`,
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano obmo\u{10D}je: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknite za začetek izbire datumskega obsega`,
	todayDate: (e) => `Danes, ${e.date}`,
	todayDateSelected: (e) => `Danes, ${e.date} izbrano`
};
var kn = {};
kn = {
	dateRange: (e) => `${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `${e.date} izabran`,
	finishRangeSelectionPrompt: `Kliknite da dovršite opseg izabranih datuma`,
	maximumDate: `Zadnji raspoloživi datum`,
	minimumDate: `Prvi raspoloživi datum`,
	next: `Sledeći`,
	previous: `Prethodni`,
	selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izabrani period: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknite da započnete opseg izabranih datuma`,
	todayDate: (e) => `Danas, ${e.date}`,
	todayDateSelected: (e) => `Danas, izabran ${e.date}`
};
var An = {};
An = {
	dateRange: (e) => `${e.startDate} till ${e.endDate}`,
	dateSelected: (e) => `${e.date} har valts`,
	finishRangeSelectionPrompt: `Klicka för att avsluta val av datumintervall`,
	maximumDate: `Sista tillgängliga datum`,
	minimumDate: `Första tillgängliga datum`,
	next: `Nästa`,
	previous: `Föregående`,
	selectedDateDescription: (e) => `Valt datum: ${e.date}`,
	selectedRangeDescription: (e) => `Valt intervall: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klicka för att välja datumintervall`,
	todayDate: (e) => `Idag, ${e.date}`,
	todayDateSelected: (e) => `Idag, ${e.date} har valts`
};
var jn = {};
jn = {
	dateRange: (e) => `${e.startDate} - ${e.endDate}`,
	dateSelected: (e) => `${e.date} se\xe7ildi`,
	finishRangeSelectionPrompt: `Tarih aralığı seçimini tamamlamak için tıklayın`,
	maximumDate: `Son müsait tarih`,
	minimumDate: `İlk müsait tarih`,
	next: `Sonraki`,
	previous: `Önceki`,
	selectedDateDescription: (e) => `Se\xe7ilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Se\xe7ilen Aral\u{131}k: ${e.dateRange}`,
	startRangeSelectionPrompt: `Tarih aralığı seçimini başlatmak için tıklayın`,
	todayDate: (e) => `Bug\xfcn, ${e.date}`,
	todayDateSelected: (e) => `Bug\xfcn, ${e.date} se\xe7ildi`
};
var Mn = {};
Mn = {
	dateRange: (e) => `${e.startDate} \u{2014} ${e.endDate}`,
	dateSelected: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{43E} ${e.date}`,
	finishRangeSelectionPrompt: `Натисніть, щоб завершити вибір діапазону дат`,
	maximumDate: `Остання доступна дата`,
	minimumDate: `Перша доступна дата`,
	next: `Наступний`,
	previous: `Попередній`,
	selectedDateDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{434}\u{456}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.dateRange}`,
	startRangeSelectionPrompt: `Натисніть, щоб почати вибір діапазону дат`,
	todayDate: (e) => `\u{421}\u{44C}\u{43E}\u{433}\u{43E}\u{434}\u{43D}\u{456}, ${e.date}`,
	todayDateSelected: (e) => `\u{421}\u{44C}\u{43E}\u{433}\u{43E}\u{434}\u{43D}\u{456}, \u{432}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{43E} ${e.date}`
};
var Nn = {};
Nn = {
	dateRange: (e) => `${e.startDate} \u{81F3} ${e.endDate}`,
	dateSelected: (e) => `\u{5DF2}\u{9009}\u{62E9} ${e.date}`,
	finishRangeSelectionPrompt: `单击以完成选择日期范围`,
	maximumDate: `最后一个可用日期`,
	minimumDate: `第一个可用日期`,
	next: `下一页`,
	previous: `上一页`,
	selectedDateDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{8303}\u{56F4}\u{FF1A}${e.dateRange}`,
	startRangeSelectionPrompt: `单击以开始选择日期范围`,
	todayDate: (e) => `\u{4ECA}\u{5929}\u{FF0C}\u{5373} ${e.date}`,
	todayDateSelected: (e) => `\u{5DF2}\u{9009}\u{62E9}\u{4ECA}\u{5929}\u{FF0C}\u{5373} ${e.date}`
};
var Pn = {};
Pn = {
	dateRange: (e) => `${e.startDate} \u{81F3} ${e.endDate}`,
	dateSelected: (e) => `\u{5DF2}\u{9078}\u{53D6} ${e.date}`,
	finishRangeSelectionPrompt: `按一下以完成選取日期範圍`,
	maximumDate: `最後一個可用日期`,
	minimumDate: `第一個可用日期`,
	next: `下一頁`,
	previous: `上一頁`,
	selectedDateDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{7BC4}\u{570D}\u{FF1A}${e.dateRange}`,
	startRangeSelectionPrompt: `按一下以開始選取日期範圍`,
	todayDate: (e) => `\u{4ECA}\u{5929}\u{FF0C}${e.date}`,
	todayDateSelected: (e) => `\u{5DF2}\u{9078}\u{53D6}\u{4ECA}\u{5929}\u{FF0C}${e.date}`
};
var Fn = {};
Fn = {
	"ar-AE": en,
	"bg-BG": tn,
	"cs-CZ": nn,
	"da-DK": rn,
	"de-DE": an,
	"el-GR": on,
	"en-US": sn,
	"es-ES": cn,
	"et-EE": ln,
	"fi-FI": un,
	"fr-FR": dn,
	"he-IL": fn,
	"hr-HR": pn,
	"hu-HU": mn,
	"it-IT": hn,
	"ja-JP": gn,
	"ko-KR": _n,
	"lt-LT": vn,
	"lv-LV": yn,
	"nb-NO": bn,
	"nl-NL": xn,
	"pl-PL": Sn,
	"pt-BR": Cn,
	"pt-PT": wn,
	"ro-RO": Tn,
	"ru-RU": En,
	"sk-SK": Dn,
	"sl-SI": On,
	"sr-SP": kn,
	"sv-SE": An,
	"tr-TR": jn,
	"uk-UA": Mn,
	"zh-CN": Nn,
	"zh-TW": Pn
};
function In(e, t) {
	return e - t * Math.floor(e / t);
}
var Ln = 1721426;
function Rn(e, t, n, r) {
	t = Bn(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : zn(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function zn(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function Bn(e, t) {
	return e === `BC` ? 1 - t : t;
}
function Vn(e) {
	let t = `AD`;
	return e <= 0 && (t = `BC`, e = 1 - e), [t, e];
}
var Hn = {
	standard: [
		31,
		28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	],
	leapyear: [
		31,
		29,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	]
}, G = class {
	fromJulianDay(e) {
		let t = e, n = t - Ln, r = Math.floor(n / 146097), i = In(n, 146097), a = Math.floor(i / 36524), o = In(i, 36524), s = Math.floor(o / 1461), c = In(o, 1461), l = Math.floor(c / 365), [u, d] = Vn(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - Rn(u, d, 1, 1), p = 2;
		t < Rn(u, d, 3, 1) ? p = 0 : zn(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new Y(u, d, m, t - Rn(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return Rn(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return Hn[zn(e.year) ? `leapyear` : `standard`][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return zn(e.year) ? 366 : 365;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getYearsInEra(e) {
		return 9999;
	}
	getEras() {
		return [`BC`, `AD`];
	}
	isInverseEra(e) {
		return e.era === `BC`;
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === `BC` ? `AD` : `BC`, e.year = 1 - e.year);
	}
	constructor() {
		this.identifier = `gregory`;
	}
}, Un = {
	"001": 1,
	AD: 1,
	AE: 6,
	AF: 6,
	AI: 1,
	AL: 1,
	AM: 1,
	AN: 1,
	AR: 1,
	AT: 1,
	AU: 1,
	AX: 1,
	AZ: 1,
	BA: 1,
	BE: 1,
	BG: 1,
	BH: 6,
	BM: 1,
	BN: 1,
	BY: 1,
	CH: 1,
	CL: 1,
	CM: 1,
	CN: 1,
	CR: 1,
	CY: 1,
	CZ: 1,
	DE: 1,
	DJ: 6,
	DK: 1,
	DZ: 6,
	EC: 1,
	EE: 1,
	EG: 6,
	ES: 1,
	FI: 1,
	FJ: 1,
	FO: 1,
	FR: 1,
	GB: 1,
	GE: 1,
	GF: 1,
	GP: 1,
	GR: 1,
	HR: 1,
	HU: 1,
	IE: 1,
	IQ: 6,
	IR: 6,
	IS: 1,
	IT: 1,
	JO: 6,
	KG: 1,
	KW: 6,
	KZ: 1,
	LB: 1,
	LI: 1,
	LK: 1,
	LT: 1,
	LU: 1,
	LV: 1,
	LY: 6,
	MC: 1,
	MD: 1,
	ME: 1,
	MK: 1,
	MN: 1,
	MQ: 1,
	MV: 5,
	MY: 1,
	NL: 1,
	NO: 1,
	NZ: 1,
	OM: 6,
	PL: 1,
	QA: 6,
	RE: 1,
	RO: 1,
	RS: 1,
	RU: 1,
	SD: 6,
	SE: 1,
	SI: 1,
	SK: 1,
	SM: 1,
	SY: 6,
	TJ: 1,
	TM: 1,
	TR: 1,
	UA: 1,
	UY: 1,
	UZ: 1,
	VA: 1,
	VN: 1,
	XK: 1
};
function K(e, t) {
	return t = J(t, e.calendar), e.era === t.era && e.year === t.year && e.month === t.month && e.day === t.day;
}
function Wn(e, t) {
	return t = J(t, e.calendar), e = ar(e), t = ar(t), e.era === t.era && e.year === t.year && e.month === t.month;
}
function Gn(e, t) {
	return Kn(e.calendar, t.calendar) && K(e, t);
}
function Kn(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function qn(e, t) {
	return K(e, Zn(t));
}
var Jn = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function Yn(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? Jn[n] : pr(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function Xn(e) {
	return Dr(Date.now(), e);
}
function Zn(e) {
	return q(Xn(e));
}
function Qn(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function $n(e, t) {
	return er(e) - er(t);
}
function er(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var tr = null, nr = !1;
function rr() {
	return tr ??= new Intl.DateTimeFormat().resolvedOptions().timeZone, tr;
}
function ir() {
	return nr;
}
function ar(e) {
	return e.subtract({ days: e.day - 1 });
}
function or(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
function sr(e) {
	return ar(e.subtract({ months: e.month - 1 }));
}
function cr(e, t, n) {
	let r = Yn(e, t, n);
	return e.subtract({ days: r });
}
function lr(e, t, n) {
	return cr(e, t, n).add({ days: 6 });
}
var ur = new Map(), dr = new Map();
function fr(e) {
	if (Intl.Locale) {
		let t = ur.get(e);
		return t || (t = new Intl.Locale(e).maximize().region, t && ur.set(e, t)), t;
	}
	let t = e.split(`-`)[1];
	return t === `u` ? void 0 : t;
}
function pr(e) {
	let t = dr.get(e);
	if (!t) {
		if (Intl.Locale) {
			let n = new Intl.Locale(e);
			if (`getWeekInfo` in n && (t = n.getWeekInfo(), t)) return dr.set(e, t), t.firstDay;
		}
		let n = fr(e);
		if (e.includes(`-fw-`)) {
			let n = e.split(`-fw-`)[1].split(`-`)[0];
			t = n === `mon` ? { firstDay: 1 } : n === `tue` ? { firstDay: 2 } : n === `wed` ? { firstDay: 3 } : n === `thu` ? { firstDay: 4 } : n === `fri` ? { firstDay: 5 } : n === `sat` ? { firstDay: 6 } : { firstDay: 0 };
		} else t = e.includes(`-ca-iso8601`) ? { firstDay: 1 } : { firstDay: n && Un[n] || 0 };
		dr.set(e, t);
	}
	return t.firstDay;
}
function mr(e, t, n) {
	let r = e.calendar.getDaysInMonth(e);
	return Math.ceil((Yn(ar(e), t, n) + r) / 7);
}
function hr(e, t) {
	return e && t ? e.compare(t) <= 0 ? e : t : e || t;
}
function gr(e, t) {
	return e && t ? e.compare(t) >= 0 ? e : t : e || t;
}
function _r(e) {
	return e = J(e, new G()), vr(Bn(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function vr(e, t, n, r, i, a, o) {
	let s = new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function yr(e, t) {
	if (t === `UTC`) return 0;
	if (e > 0 && t === rr() && !ir()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = xr(e, t);
	return vr(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var br = new Map();
function xr(e, t) {
	let n = br.get(t);
	n || (n = new Intl.DateTimeFormat(`en-US`, {
		timeZone: t,
		hour12: !1,
		era: `short`,
		year: `numeric`,
		month: `numeric`,
		day: `numeric`,
		hour: `numeric`,
		minute: `numeric`,
		second: `numeric`
	}), br.set(t, n));
	let r = n.formatToParts(new Date(e)), i = {};
	for (let e of r) e.type !== `literal` && (i[e.type] = e.value);
	return {
		year: i.era === `BC` || i.era === `B` ? -i.year + 1 : +i.year,
		month: +i.month,
		day: +i.day,
		hour: i.hour === `24` ? 0 : +i.hour,
		minute: +i.minute,
		second: +i.second
	};
}
var Sr = 864e5;
function Cr(e, t, n, r) {
	return (n === r ? [n] : [n, r]).filter((n) => wr(e, t, n));
}
function wr(e, t, n) {
	let r = xr(n, t);
	return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
}
function Tr(e, t, n = `compatible`) {
	let r = Or(e);
	if (t === `UTC`) return _r(r);
	if (t === rr() && n === `compatible` && !ir()) {
		r = J(r, new G());
		let e = new Date(), t = Bn(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = _r(r), a = yr(i - Sr, t), o = yr(i + Sr, t), s = Cr(r, t, i - a, i - o);
	if (s.length === 1) return s[0];
	if (s.length > 1) switch (n) {
		case `compatible`:
		case `earlier`: return s[0];
		case `later`: return s[s.length - 1];
		case `reject`: throw RangeError(`Multiple possible absolute times found`);
	}
	switch (n) {
		case `earlier`: return Math.min(i - a, i - o);
		case `compatible`:
		case `later`: return Math.max(i - a, i - o);
		case `reject`: throw RangeError(`No such absolute time found`);
	}
}
function Er(e, t, n = `compatible`) {
	return new Date(Tr(e, t, n));
}
function Dr(e, t) {
	let n = yr(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new _i(i < 1 ? `BC` : `AD`, i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function q(e) {
	return new Y(e.calendar, e.era, e.year, e.month, e.day);
}
function Or(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if (`timeZone` in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if (`hour` in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new gi(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function J(e, t) {
	if (Kn(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, zr(r), r;
}
function kr(e, t, n) {
	return e instanceof _i ? e.timeZone === t ? e : jr(e, t) : Dr(Tr(e, t, n), t);
}
function Ar(e) {
	let t = _r(e) - e.offset;
	return new Date(t);
}
function jr(e, t) {
	return J(Dr(_r(e) - e.offset, t), e.calendar);
}
function Mr(e) {
	return jr(e, rr());
}
var Nr = 36e5;
function Pr(e, t) {
	let n = e.copy(), r = `hour` in n ? qr(n, t) : 0;
	Fr(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, Ir(n), Rr(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, Lr(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function Fr(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function Ir(e) {
	for (; e.month < 1;) Fr(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, Fr(e, 1);
}
function Lr(e) {
	for (; e.day < 1;) e.month--, Ir(e), e.day += e.calendar.getDaysInMonth(e);
	for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, Ir(e);
}
function Rr(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function zr(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), Rr(e);
}
function Br(e) {
	let t = {};
	for (let n in e) typeof e[n] == `number` && (t[n] = -e[n]);
	return t;
}
function Vr(e, t) {
	return Pr(e, Br(t));
}
function Hr(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), zr(n), n;
}
function Ur(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), Gr(n), n;
}
function Wr(e) {
	e.second += Math.floor(e.millisecond / 1e3), e.millisecond = Kr(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = Kr(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = Kr(e.minute, 60);
	let t = Math.floor(e.hour / 24);
	return e.hour = Kr(e.hour, 24), t;
}
function Gr(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 999)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function Kr(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function qr(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, Wr(e);
}
function Jr(e, t) {
	let n = e.copy();
	return qr(n, t), n;
}
function Yr(e, t) {
	return Jr(e, Br(t));
}
function Xr(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case `era`: {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error(`Invalid era: ` + e.era);
			a = Qr(a, n, 0, t.length - 1, r?.round), i.era = t[a], zr(i);
			break;
		}
		case `year`:
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = Qr(e.year, n, -1 / 0, 9999, r?.round), i.year === -1 / 0 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case `month`:
			i.month = Qr(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case `day`:
			i.day = Qr(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error(`Unsupported field ` + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), zr(i), i;
}
function Zr(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case `hour`: {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = Qr(t, n, a, o, r?.round);
			break;
		}
		case `minute`:
			i.minute = Qr(e.minute, n, 0, 59, r?.round);
			break;
		case `second`:
			i.second = Qr(e.second, n, 0, 59, r?.round);
			break;
		case `millisecond`:
			i.millisecond = Qr(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error(`Unsupported field ` + t);
	}
	return i;
}
function Qr(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function $r(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? Tr(Pr(Or(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : _r(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, J(Dr(n, e.timeZone), e.calendar);
}
function ei(e, t) {
	return $r(e, Br(t));
}
function ti(e, t, n, r) {
	switch (t) {
		case `hour`: {
			let t = 0, i = 23;
			if (r?.hourCycle === 12) {
				let n = e.hour >= 12;
				t = n ? 12 : 0, i = n ? 23 : 11;
			}
			let a = Or(e), o = J(Ur(a, { hour: t }), new G()), s = [Tr(o, e.timeZone, `earlier`), Tr(o, e.timeZone, `later`)].filter((t) => Dr(t, e.timeZone).day === o.day)[0], c = J(Ur(a, { hour: i }), new G()), l = [Tr(c, e.timeZone, `earlier`), Tr(c, e.timeZone, `later`)].filter((t) => Dr(t, e.timeZone).day === c.day).pop(), u = _r(e) - e.offset, d = Math.floor(u / Nr), f = u % Nr;
			return u = Qr(d, n, Math.floor(s / Nr), Math.floor(l / Nr), r?.round) * Nr + f, J(Dr(u, e.timeZone), e.calendar);
		}
		case `minute`:
		case `second`:
		case `millisecond`: return Zr(e, t, n, r);
		case `era`:
		case `year`:
		case `month`:
		case `day`: return J(Dr(Tr(Xr(Or(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
		default: throw Error(`Unsupported field ` + t);
	}
}
function ni(e, t, n) {
	let r = Or(e), i = Ur(Hr(r, t), t);
	return i.compare(r) === 0 ? e : J(Dr(Tr(i, e.timeZone, n), e.timeZone), e.calendar);
}
var ri = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/, ii = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?$/, ai = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
function oi(e) {
	let t = e.match(ri);
	if (!t) throw ai.test(e) ? Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`) : Error(`Invalid ISO 8601 date string: ` + e);
	let n = new Y(ci(t[1], 0, 9999), ci(t[2], 1, 12), 1);
	return n.day = ci(t[3], 1, n.calendar.getDaysInMonth(n)), n;
}
function si(e) {
	let t = e.match(ii);
	if (!t) throw ai.test(e) ? Error(`Invalid ISO 8601 date time string: ${e}. Use parseAbsolute() instead.`) : Error(`Invalid ISO 8601 date time string: ` + e);
	let n = ci(t[1], -9999, 9999), r = new gi(n < 1 ? `BC` : `AD`, n < 1 ? -n + 1 : n, ci(t[2], 1, 12), 1, t[4] ? ci(t[4], 0, 23) : 0, t[5] ? ci(t[5], 0, 59) : 0, t[6] ? ci(t[6], 0, 59) : 0, t[7] ? ci(t[7], 0, 1 / 0) * 1e3 : 0);
	return r.day = ci(t[3], 0, r.calendar.getDaysInMonth(r)), r;
}
function ci(e, t, n) {
	let r = Number(e);
	if (r < t || r > n) throw RangeError(`Value out of range: ${t} <= ${r} <= ${n}`);
	return r;
}
function li(e) {
	return `${String(e.hour).padStart(2, `0`)}:${String(e.minute).padStart(2, `0`)}:${String(e.second).padStart(2, `0`)}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ``}`;
}
function ui(e) {
	let t = J(e, new G()), n;
	return n = t.era === `BC` ? t.year === 1 ? `0000` : `-` + String(Math.abs(1 - t.year)).padStart(6, `00`) : String(t.year).padStart(4, `0`), `${n}-${String(t.month).padStart(2, `0`)}-${String(t.day).padStart(2, `0`)}`;
}
function di(e) {
	return `${ui(e)}T${li(e)}`;
}
function fi(e) {
	let t = Math.sign(e) < 0 ? `-` : `+`;
	e = Math.abs(e);
	let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`;
	return i !== 0 && (a += `:${String(i).padStart(2, `0`)}`), a;
}
function pi(e) {
	return `${di(e)}${fi(e.offset)}[${e.timeZone}]`;
}
function mi(e) {
	let t = typeof e[0] == `object` ? e.shift() : new G(), n;
	if (typeof e[0] == `string`) n = e.shift();
	else {
		let e = t.getEras();
		n = e[e.length - 1];
	}
	let r = e.shift(), i = e.shift(), a = e.shift();
	return [
		t,
		n,
		r,
		i,
		a
	];
}
var Y = class e {
	constructor(...e) {
		let [t, n, r, i, a] = mi(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, zr(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return Pr(this, e);
	}
	subtract(e) {
		return Vr(this, e);
	}
	set(e) {
		return Hr(this, e);
	}
	cycle(e, t, n) {
		return Xr(this, e, t, n);
	}
	toDate(e) {
		return Er(this, e);
	}
	toString() {
		return ui(this);
	}
	compare(e) {
		return Qn(this, e);
	}
}, hi = class e {
	constructor(e = 0, t = 0, n = 0, r = 0) {
		this.hour = e, this.minute = t, this.second = n, this.millisecond = r, Gr(this);
	}
	copy() {
		return new e(this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return Jr(this, e);
	}
	subtract(e) {
		return Yr(this, e);
	}
	set(e) {
		return Ur(this, e);
	}
	cycle(e, t, n) {
		return Zr(this, e, t, n);
	}
	toString() {
		return li(this);
	}
	compare(e) {
		return $n(this, e);
	}
}, gi = class e {
	constructor(...e) {
		let [t, n, r, i, a] = mi(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, zr(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return Pr(this, e);
	}
	subtract(e) {
		return Vr(this, e);
	}
	set(e) {
		return Hr(Ur(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case `era`:
			case `year`:
			case `month`:
			case `day`: return Xr(this, e, t, n);
			default: return Zr(this, e, t, n);
		}
	}
	toDate(e, t) {
		return Er(this, e, t);
	}
	toString() {
		return di(this);
	}
	compare(e) {
		let t = Qn(this, e);
		return t === 0 ? $n(this, Or(e)) : t;
	}
}, _i = class e {
	constructor(...e) {
		let [t, n, r, i, a] = mi(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, zr(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return $r(this, e);
	}
	subtract(e) {
		return ei(this, e);
	}
	set(e, t) {
		return ni(this, e, t);
	}
	cycle(e, t, n) {
		return ti(this, e, t, n);
	}
	toDate() {
		return Ar(this);
	}
	toString() {
		return pi(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - kr(e, this.timeZone).toDate().getTime();
	}
}, vi = [
	[
		1868,
		9,
		8
	],
	[
		1912,
		7,
		30
	],
	[
		1926,
		12,
		25
	],
	[
		1989,
		1,
		8
	],
	[
		2019,
		5,
		1
	]
], yi = [
	[
		1912,
		7,
		29
	],
	[
		1926,
		12,
		24
	],
	[
		1989,
		1,
		7
	],
	[
		2019,
		4,
		30
	]
], bi = [
	1867,
	1911,
	1925,
	1988,
	2018
], xi = [
	`meiji`,
	`taisho`,
	`showa`,
	`heisei`,
	`reiwa`
];
function Si(e) {
	let t = vi.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? vi.length - 1 : t === 0 ? 0 : t - 1;
}
function Ci(e) {
	let t = bi[xi.indexOf(e.era)];
	if (!t) throw Error(`Unknown era: ` + e.era);
	return new Y(e.year + t, e.month, e.day);
}
var wi = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = Si(t);
		return new Y(this, xi[n], t.year - bi[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(Ci(e));
	}
	balanceDate(e) {
		let t = Ci(e), n = Si(t);
		xi[n] !== e.era && (e.era = xi[n], e.year = t.year - bi[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = xi.indexOf(e.era), n = yi[t];
		if (n != null) {
			let [r, i, a] = n, o = r - bi[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = vi[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return xi;
	}
	getYearsInEra(e) {
		let t = xi.indexOf(e.era), n = vi[t], r = vi[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(Ci(e));
	}
	getMinimumMonthInYear(e) {
		let t = Ti(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = Ti(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = `japanese`;
	}
};
function Ti(e) {
	if (e.year === 1) return vi[xi.indexOf(e.era)];
}
var Ei = -543, Di = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = Bn(t.era, t.year);
		return new Y(this, n - Ei, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(Oi(e));
	}
	getEras() {
		return [`BE`];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(Oi(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = `buddhist`;
	}
};
function Oi(e) {
	let [t, n] = Vn(e.year + Ei);
	return new Y(t, n, e.month, e.day);
}
var ki = 1911;
function Ai(e) {
	return e.era === `minguo` ? e.year + ki : 1 - e.year + ki;
}
function ji(e) {
	let t = e - ki;
	return t > 0 ? [`minguo`, t] : [`before_minguo`, 1 - t];
}
var Mi = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = ji(Bn(t.era, t.year));
		return new Y(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(Ni(e));
	}
	getEras() {
		return [`before_minguo`, `minguo`];
	}
	balanceDate(e) {
		let [t, n] = ji(Ai(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === `before_minguo`;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(Ni(e));
	}
	getYearsInEra(e) {
		return e.era === `before_minguo` ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = `roc`;
	}
};
function Ni(e) {
	let [t, n] = Vn(Ai(e));
	return new Y(t, n, e.month, e.day);
}
var Pi = 1948320, Fi = [
	0,
	31,
	62,
	93,
	124,
	155,
	186,
	216,
	246,
	276,
	306,
	336
], Ii = class {
	fromJulianDay(e) {
		let t = e - Pi, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - Fi[i] + 1;
		return new Y(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += Fi[e.month - 1], t += e.day, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || In(25 * e.year + 11, 33) < 8 ? 30 : 29;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 31;
	}
	getEras() {
		return [`AP`];
	}
	getYearsInEra() {
		return 9377;
	}
	constructor() {
		this.identifier = `persian`;
	}
}, Li = 78, Ri = 80, zi = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - Li, r = e - Rn(t.era, t.year, 1, 1), i;
		r < Ri ? (n--, i = zn(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = zn(t.year) ? 31 : 30, r -= Ri);
		let a, o;
		if (r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new Y(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = Vn(e.year + Li), r, i;
		return zn(n) ? (r = 31, i = Rn(t, n, 3, 21)) : (r = 30, i = Rn(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1, i);
	}
	getDaysInMonth(e) {
		return e.month === 1 && zn(e.year + Li) || e.month >= 2 && e.month <= 6 ? 31 : 30;
	}
	getYearsInEra() {
		return 9919;
	}
	getEras() {
		return [`saka`];
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = `indian`;
	}
}, Bi = 1948440, Vi = 1948439, Hi = 1300, Ui = 1600, Wi = 460322;
function Gi(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function Ki(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + Gi(t, r, 1, 1))) / 29.5) + 1);
	return new Y(e, r, i, n - Gi(t, r, i, 1) + 1);
}
function qi(e) {
	return (14 + 11 * e) % 30 < 11;
}
var Ji = class {
	fromJulianDay(e) {
		return Ki(this, Bi, e);
	}
	toJulianDay(e) {
		return Gi(Bi, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && qi(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return qi(e.year) ? 355 : 354;
	}
	getMaximumMonthsInYear() {
		return 12;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9665;
	}
	getEras() {
		return [`AH`];
	}
	constructor() {
		this.identifier = `islamic-civil`;
	}
}, Yi = class extends Ji {
	fromJulianDay(e) {
		return Ki(this, Vi, e);
	}
	toJulianDay(e) {
		return Gi(Vi, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = `islamic-tbla`;
	}
}, Xi = `qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=`, Zi, Qi;
function $i(e) {
	return Wi + Qi[e - Hi];
}
function ea(e, t) {
	let n = e - Hi, r = 1 << 11 - (t - 1);
	return (Zi[n] & r) === 0 ? 29 : 30;
}
function ta(e, t) {
	let n = $i(e);
	for (let r = 1; r < t; r++) n += ea(e, r);
	return n;
}
function na(e) {
	return Qi[e + 1 - Hi] - Qi[e - Hi];
}
var ra = class extends Ji {
	constructor() {
		if (super(), this.identifier = `islamic-umalqura`, Zi ||= new Uint16Array(Uint8Array.from(atob(Xi), (e) => e.charCodeAt(0)).buffer), !Qi) {
			Qi = new Uint32Array(301);
			let e = 0;
			for (let t = Hi; t <= Ui; t++) {
				Qi[t - Hi] = e;
				for (let n = 1; n <= 12; n++) e += ea(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - Bi, n = $i(Hi), r = $i(Ui);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - $i(e) + 1;
				let i = na(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = ea(e, n);
					for (n = 1; r > t;) r -= t, n++, t = ea(e, n);
					break;
				}
			}
			return new Y(this, e, n, t - ta(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < Hi || e.year > Ui ? super.toJulianDay(e) : Bi + ta(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < Hi || e.year > Ui ? super.getDaysInMonth(e) : ea(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < Hi || e.year > Ui ? super.getDaysInYear(e) : na(e.year);
	}
}, ia = 347997, aa = 25920, oa = 765433;
function sa(e) {
	return In(e * 7 + 1, 19) < 7;
}
function ca(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return In(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function la(e) {
	let t = ca(e - 1), n = ca(e);
	return ca(e + 1) - n === 356 ? 2 : +(n - t === 382);
}
function ua(e) {
	return ca(e) + la(e);
}
function da(e) {
	return ua(e + 1) - ua(e);
}
function fa(e) {
	let t = da(e);
	switch (t > 380 && (t -= 30), t) {
		case 353: return 0;
		case 354: return 1;
		case 355: return 2;
	}
}
function pa(e, t) {
	if (t >= 6 && !sa(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = fa(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? sa(e) ? 30 : 0 : 30;
}
var ma = class {
	fromJulianDay(e) {
		let t = e - ia, n = t * aa / oa, r = Math.floor((19 * n + 234) / 235) + 1, i = ua(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = ua(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += pa(r, o), o++;
		o--, s -= pa(r, o);
		let c = a - s;
		return new Y(this, r, o, c);
	}
	toJulianDay(e) {
		let t = ua(e.year);
		for (let n = 1; n < e.month; n++) t += pa(e.year, n);
		return t + e.day + ia;
	}
	getDaysInMonth(e) {
		return pa(e.year, e.month);
	}
	getMonthsInYear(e) {
		return sa(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return da(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra() {
		return 9999;
	}
	getEras() {
		return [`AM`];
	}
	balanceYearMonth(e, t) {
		t.year !== e.year && (sa(t.year) && !sa(e.year) && t.month > 6 ? e.month-- : !sa(t.year) && sa(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = `hebrew`;
	}
}, ha = 1723856, ga = 1824665, _a = 5500;
function va(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function ya(e, t) {
	let n = Math.floor(4 * (t - e) / 1461);
	t >= va(e, n + 1, 1, 1) && n++;
	let r = 1 + Math.floor((t - va(e, n, 1, 1)) / 30), i = t + 1 - va(e, n, r, 1);
	return [
		n,
		r,
		i
	];
}
function ba(e) {
	return Math.floor(e % 4 / 3);
}
function xa(e, t) {
	return t % 13 == 0 ? ba(e) + 5 : 30;
}
var Sa = class {
	fromJulianDay(e) {
		let [t, n, r] = ya(ha, e), i = `AM`;
		return t <= 0 && (i = `AA`, t += _a), new Y(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === `AA` && (t -= _a), va(ha, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return xa(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + ba(e.year);
	}
	getMaximumMonthsInYear() {
		return 13;
	}
	getMaximumDaysInMonth() {
		return 30;
	}
	getYearsInEra(e) {
		return e.era === `AA` ? 9999 : 9991;
	}
	getEras() {
		return [`AA`, `AM`];
	}
	constructor() {
		this.identifier = `ethiopic`;
	}
}, Ca = class extends Sa {
	fromJulianDay(e) {
		let [t, n, r] = ya(ha, e);
		return t += _a, new Y(this, `AA`, t, n, r);
	}
	getEras() {
		return [`AA`];
	}
	getYearsInEra() {
		return 9999;
	}
	constructor(...e) {
		super(...e), this.identifier = `ethioaa`;
	}
}, wa = class extends Sa {
	fromJulianDay(e) {
		let [t, n, r] = ya(ga, e), i = `CE`;
		return t <= 0 && (i = `BCE`, t = 1 - t), new Y(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === `BCE` && (t = 1 - t), va(ga, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === `BCE` && (t = 1 - t), xa(t, e.month);
	}
	isInverseEra(e) {
		return e.era === `BCE`;
	}
	balanceDate(e) {
		e.year <= 0 && (e.era = e.era === `BCE` ? `CE` : `BCE`, e.year = 1 - e.year);
	}
	getEras() {
		return [`BCE`, `CE`];
	}
	getYearsInEra(e) {
		return e.era === `BCE` ? 9999 : 9715;
	}
	constructor(...e) {
		super(...e), this.identifier = `coptic`;
	}
};
function Ta(e) {
	switch (e) {
		case `buddhist`: return new Di();
		case `ethiopic`: return new Sa();
		case `ethioaa`: return new Ca();
		case `coptic`: return new wa();
		case `hebrew`: return new ma();
		case `indian`: return new zi();
		case `islamic-civil`: return new Ji();
		case `islamic-tbla`: return new Yi();
		case `islamic-umalqura`: return new ra();
		case `japanese`: return new wi();
		case `persian`: return new Ii();
		case `roc`: return new Mi();
		default: return new G();
	}
}
var X = t(ne(), 1);
function Ea(e) {
	return e && e.__esModule ? e.default : e;
}
var Da = new WeakMap();
function Oa(e) {
	return e?.calendar.identifier === `gregory` && e.era === `BC` ? `short` : void 0;
}
function ka(e) {
	let t = Se(Ea(Fn), `@react-aria/calendar`), r, i;
	`highlightedRange` in e ? {start: r, end: i} = e.highlightedRange || {} : (r = Array.isArray(e.value) ? e.value[0] : e.value ?? void 0, i = Array.isArray(e.value) ? e.value.at(-1) : e.value ?? void 0);
	let a = vt({
		weekday: `long`,
		month: `long`,
		year: `numeric`,
		day: `numeric`,
		era: Oa(r) || Oa(i),
		timeZone: e.timeZone
	}), { locale: o } = n(), s = (0, X.useMemo)(() => new Intl.ListFormat(o), [o]), c = `anchorDate` in e ? e.anchorDate : null;
	return (0, X.useMemo)(() => {
		if (!c && r && i) {
			if (K(r, i)) {
				let n = a.format(r.toDate(e.timeZone));
				return t.format(`selectedDateDescription`, { date: n });
			}
			if (`highlightedRange` in e) {
				let n = ja(a, t, r, i, e.timeZone);
				return t.format(`selectedRangeDescription`, { dateRange: n });
			}
			if (Array.isArray(e.value)) {
				let n = e.value.map((t) => a.format(t.toDate(e.timeZone))), r = s.format(n);
				return t.format(`selectedDateDescription`, { date: r });
			}
		}
		return ``;
	}, [
		r,
		i,
		c,
		e,
		t,
		a,
		s
	]);
}
function Aa(e, t, n, r) {
	let i = Se(Ea(Fn), `@react-aria/calendar`), a = Oa(e) || Oa(t), o = vt({
		month: `long`,
		year: `numeric`,
		era: a,
		calendar: e.calendar.identifier,
		timeZone: n
	}), s = vt({
		month: `long`,
		year: `numeric`,
		day: `numeric`,
		era: a,
		calendar: e.calendar.identifier,
		timeZone: n
	});
	return (0, X.useMemo)(() => {
		if (K(e, ar(e))) {
			let a = e, s = t;
			if (e.calendar.getFormattableMonth && (a = e.calendar.getFormattableMonth(e)), t.calendar.getFormattableMonth && (s = t.calendar.getFormattableMonth(t)), K(t, or(e))) return o.format(a.toDate(n));
			if (K(t, or(t))) return r ? ja(o, i, a, s, n) : o.formatRange(a.toDate(n), s.toDate(n));
		}
		return r ? ja(s, i, e, t, n) : s.formatRange(e.toDate(n), t.toDate(n));
	}, [
		e,
		t,
		o,
		s,
		i,
		n,
		r
	]);
}
function ja(e, t, n, r, i) {
	let a = e.formatRangeToParts(n.toDate(i), r.toDate(i)), o = -1;
	for (let e = 0; e < a.length; e++) {
		let t = a[e];
		if (t.source === `shared` && t.type === `literal`) o = e;
		else if (t.source === `endRange`) break;
	}
	let s = ``, c = ``;
	for (let e = 0; e < a.length; e++) e < o ? s += a[e].value : e > o && (c += a[e].value);
	return t.format(`dateRange`, {
		startDate: s,
		endDate: c
	});
}
function Ma(e) {
	return e && e.__esModule ? e.default : e;
}
function Na(e, t) {
	let n = Se(Ma(Fn), `@react-aria/calendar`), i = u(e), a = Aa(t.visibleRange.start, t.visibleRange.end, t.timeZone, !1), o = Aa(t.visibleRange.start, t.visibleRange.end, t.timeZone, !0);
	yt(() => {
		t.isFocused || te(o);
	}, [o]);
	let s = ka(t);
	yt(() => {
		s && te(s, `polite`, 4e3);
	}, [s]);
	let c = r([
		!!e.errorMessage,
		e.isInvalid,
		e.validationState
	]);
	Da.set(t, {
		ariaLabel: e[`aria-label`],
		ariaLabelledBy: e[`aria-labelledby`],
		errorMessageId: c,
		selectedDateDescription: s
	});
	let [l, d] = (0, X.useState)(!1), f = e.isDisabled || t.isNextVisibleRangeInvalid();
	f && l && (d(!1), t.setFocused(!0));
	let [p, m] = (0, X.useState)(!1), h = e.isDisabled || t.isPreviousVisibleRangeInvalid();
	h && p && (m(!1), t.setFocused(!0));
	let g = B({
		id: e.id,
		"aria-label": [e[`aria-label`], o].filter(Boolean).join(`, `),
		"aria-labelledby": e[`aria-labelledby`]
	});
	return {
		calendarProps: k(i, g, {
			role: `application`,
			"aria-details": e[`aria-details`] || void 0,
			"aria-describedby": e[`aria-describedby`] || void 0
		}),
		nextButtonProps: {
			onPress: () => t.focusNextPage(),
			"aria-label": n.format(`next`),
			isDisabled: f,
			onFocusChange: d
		},
		prevButtonProps: {
			onPress: () => t.focusPreviousPage(),
			"aria-label": n.format(`previous`),
			isDisabled: h,
			onFocusChange: m
		},
		errorMessageProps: { id: c },
		title: a
	};
}
function Pa(e, t) {
	return Na(e, t);
}
function Fa(e, t) {
	let { startDate: r = t.visibleRange.start, endDate: i = t.visibleRange.end, firstDayOfWeek: a } = e, { direction: o } = n(), { keyboardProps: s } = T({ shortcuts: {
		End: () => {
			t.focusSectionEnd();
		},
		Home: () => {
			t.focusSectionStart();
		},
		Escape: () => (`setAnchorDate` in t && t.setAnchorDate(null), !1)
	} }), { keyboardProps: c } = T({
		shortcuts: {
			Enter: () => {
				t.selectFocusedDate();
			},
			" ": () => {
				t.selectFocusedDate();
			},
			PageUp: () => {
				t.focusPreviousSection();
			},
			"Shift+PageUp": () => {
				t.focusPreviousSection(!0);
			},
			PageDown: () => {
				t.focusNextSection();
			},
			"Shift+PageDown": () => {
				t.focusNextSection(!0);
			},
			ArrowLeft: () => {
				o === `rtl` ? t.focusNextDay() : t.focusPreviousDay();
			},
			ArrowUp: () => {
				t.focusPreviousRow();
			},
			ArrowRight: () => {
				o === `rtl` ? t.focusPreviousDay() : t.focusNextDay();
			},
			ArrowDown: () => {
				t.focusNextRow();
			}
		},
		allowRepeats: !0
	}), l = Aa(r, i, t.timeZone, !0), { ariaLabel: u, ariaLabelledBy: d } = Da.get(t), f = B({
		"aria-label": [u, l].filter(Boolean).join(`, `),
		"aria-labelledby": d
	}), p = vt({
		weekday: e.weekdayStyle || `narrow`,
		timeZone: t.timeZone
	}), { locale: m } = n(), h = (0, X.useMemo)(() => {
		let e = t.visibleDuration.days && t.visibleDuration.days < 7, n = e ? r : cr(Zn(t.timeZone), m, a), i = e ? t.visibleDuration.days : 7;
		return [...Array(i).keys()].map((e) => {
			let r = n.add({ days: e }).toDate(t.timeZone);
			return p.format(r);
		});
	}, [
		m,
		t.timeZone,
		p,
		a,
		r,
		t.visibleDuration.days
	]), g = t.getWeeksInMonth(r);
	return {
		gridProps: k(f, {
			role: `grid`,
			"aria-readonly": t.isReadOnly || void 0,
			"aria-disabled": t.isDisabled || void 0,
			"aria-multiselectable": `highlightedRange` in t || t.selectionMode === `multiple` || void 0,
			onFocus: () => t.setFocused(!0),
			onBlur: () => t.setFocused(!1)
		}, s, c),
		headerProps: { "aria-hidden": !0 },
		weekDays: h,
		weeksInMonth: g
	};
}
function Ia(e) {
	return e && e.__esModule ? e.default : e;
}
function La(e, t, n) {
	let { date: r, isDisabled: i } = e, { errorMessageId: a, selectedDateDescription: o } = Da.get(t), s = Se(Ia(Fn), `@react-aria/calendar`), c = vt({
		weekday: `long`,
		day: `numeric`,
		month: `long`,
		year: `numeric`,
		era: Oa(r),
		timeZone: t.timeZone
	}), l = t.isCellFocused(r) && !e.isOutsideMonth;
	i = i || t.isCellDisabled(r) || !!e.isOutsideMonth;
	let u = t.isCellUnavailable(r), d = !i && !u, p = t.isSelected(r) && d, m = !1;
	t.isValueInvalid && (`highlightedRange` in t ? m = !t.anchorDate && t.highlightedRange != null && r.compare(t.highlightedRange.start) >= 0 && r.compare(t.highlightedRange.end) <= 0 : Array.isArray(t.value) ? m = t.value.some((e) => K(e, r)) : t.value && (m = K(t.value, r))), m && !i && (p = !0), r = _t(r, Gn);
	let h = (0, X.useMemo)(() => r.toDate(t.timeZone), [r, t.timeZone]), _ = qn(r, t.timeZone), v = (0, X.useMemo)(() => {
		let e = ``;
		return `highlightedRange` in t && t.value && !t.anchorDate && (K(r, t.value.start) || K(r, t.value.end)) && (e = o + `, `), e += c.format(h), _ ? e = s.format(p ? `todayDateSelected` : `todayDate`, { date: e }) : p && (e = s.format(`dateSelected`, { date: e })), t.minValue && K(r, t.minValue) ? e += `, ` + s.format(`minimumDate`) : t.maxValue && K(r, t.maxValue) && (e += `, ` + s.format(`maximumDate`)), e;
	}, [
		c,
		h,
		s,
		p,
		_,
		r,
		t,
		o
	]), b = ``;
	`anchorDate` in t && l && !t.isReadOnly && d && (b = t.anchorDate ? s.format(`finishRangeSelectionPrompt`) : s.format(`startRangeSelectionPrompt`));
	let x = St(b), S = (0, X.useRef)(!1), C = (0, X.useRef)(!1), w = (0, X.useRef)(void 0), { pressProps: T, isPressed: E } = f({
		shouldCancelOnPointerExit: `anchorDate` in t && !!t.anchorDate,
		preventFocusOnPress: !0,
		isDisabled: !d || t.isReadOnly,
		onPressStart(e) {
			if (t.isReadOnly) t.setFocusedDate(r), t.setFocused(!0);
			else if (`highlightedRange` in t && !t.anchorDate && (e.pointerType === `mouse` || e.pointerType === `touch`)) {
				if (t.highlightedRange && !m) {
					if (K(r, t.highlightedRange.start)) {
						t.setAnchorDate(t.highlightedRange.end), t.setFocusedDate(r), t.setFocused(!0), t.setDragging(!0), C.current = !0;
						return;
					}
					if (K(r, t.highlightedRange.end)) {
						t.setAnchorDate(t.highlightedRange.start), t.setFocusedDate(r), t.setFocused(!0), t.setDragging(!0), C.current = !0;
						return;
					}
				}
				let n = () => {
					t.setDragging(!0), w.current = void 0, t.selectDate(r), t.setFocusedDate(r), t.setFocused(!0), S.current = !0;
				};
				e.pointerType === `touch` ? w.current = setTimeout(n, 200) : n();
			}
		},
		onPressEnd() {
			C.current = !1, S.current = !1, clearTimeout(w.current), w.current = void 0;
		},
		onPress() {
			!(`anchorDate` in t) && !t.isReadOnly && (t.selectDate(r), t.setFocusedDate(r), t.setFocused(!0));
		},
		onPressUp(e) {
			t.isReadOnly || (`anchorDate` in t && w.current && (t.selectDate(r), t.setFocusedDate(r), t.setFocused(!0)), `anchorDate` in t && (C.current ? t.setAnchorDate(r) : t.anchorDate && !S.current ? (t.selectDate(r), t.setFocusedDate(r), t.setFocused(!0)) : e.pointerType === `keyboard` && !t.anchorDate ? (t.selectDate(r), t.focusNearestAvailableDate(r)) : e.pointerType === `virtual` && (t.selectDate(r), t.setFocusedDate(r), t.setFocused(!0))));
		}
	}), D;
	i || (D = K(r, t.focusedDate) ? 0 : -1), (0, X.useEffect)(() => {
		l && n.current && (L(n.current), P() !== `pointer` && g() === n.current && xt(n.current, { containingElement: bt(n.current) }));
	}, [l, n]);
	let O = vt({
		day: `numeric`,
		timeZone: t.timeZone,
		calendar: r.calendar.identifier
	}), A = (0, X.useMemo)(() => O.formatToParts(h).find((e) => e.type === `day`).value, [O, h]);
	return {
		cellProps: {
			role: `gridcell`,
			"aria-disabled": !d || void 0,
			"aria-selected": p || void 0,
			"aria-invalid": m || void 0
		},
		buttonProps: k(T, {
			onFocus() {
				i || (t.setFocusedDate(r), t.setFocused(!0));
			},
			tabIndex: D,
			role: `button`,
			"aria-disabled": !d || void 0,
			"aria-label": v,
			"aria-invalid": m || void 0,
			"aria-describedby": [m ? a : void 0, x[`aria-describedby`]].filter(Boolean).join(` `) || void 0,
			onPointerEnter(e) {
				`highlightDate` in t && (e.pointerType !== `touch` || t.isDragging) && d && t.highlightDate(r);
			},
			onPointerDown(e) {
				let t = y(e);
				t instanceof HTMLElement && `releasePointerCapture` in t && (`hasPointerCapture` in t ? t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId) : t.releasePointerCapture(e.pointerId));
			},
			onContextMenu(e) {
				e.preventDefault();
			}
		}),
		isPressed: E,
		isFocused: l,
		isSelected: p,
		isDisabled: i,
		isUnavailable: u,
		isOutsideVisibleRange: r.compare(t.visibleRange.start) < 0 || r.compare(t.visibleRange.end) > 0,
		isInvalid: m,
		formattedDate: A
	};
}
function Ra(e, t, n) {
	return t != null && e.compare(t) < 0 || n != null && e.compare(n) > 0;
}
function za(e, t, n, r, i) {
	let a = {};
	for (let e in t) a[e] = Math.floor(t[e] / 2), a[e] > 0 && t[e] % 2 == 0 && a[e]--;
	return Ha(e, Ba(e, t, n).subtract(a), t, n, r, i);
}
function Ba(e, t, n, r, i) {
	let a = e;
	return t.years ? a = sr(e) : t.months ? a = ar(e) : (t.weeks || t.days && t.days > 7) && (a = cr(e, n)), Ha(e, a, t, n, r, i);
}
function Va(e, t, n, r, i) {
	let a = { ...t };
	return a.days ? a.days-- : a.weeks ? a.weeks-- : a.months ? a.months-- : a.years && a.years--, Ha(e, Ba(e, t, n).subtract(a), t, n, r, i);
}
function Ha(e, t, n, r, i, a) {
	if (i && e.compare(i) >= 0) {
		let e = gr(t, Ba(q(i), n, r));
		e && (t = e);
	}
	if (a && e.compare(a) <= 0) {
		let e = hr(t, Va(q(a), n, r));
		e && (t = e);
	}
	return t;
}
function Ua(e, t, n) {
	if (t) {
		let n = gr(e, q(t));
		n && (e = n);
	}
	if (n) {
		let t = hr(e, q(n));
		t && (e = t);
	}
	return e;
}
function Wa(e, t, n) {
	if (!n) return e;
	for (; e.compare(t) >= 0 && n(e);) e = e.subtract({ days: 1 });
	return e.compare(t) >= 0 ? e : null;
}
function Ga(e, t) {
	return e === t || e.days === t.days && e.weeks === t.weeks && e.months === t.months && e.years === t.years;
}
function Ka(e) {
	let t = (0, X.useMemo)(() => new gt(e.locale), [e.locale]), n = (0, X.useMemo)(() => t.resolvedOptions(), [t]), { locale: r, createCalendar: i, visibleDuration: a = { months: 1 }, minValue: o, maxValue: s, selectionAlignment: c, isDateUnavailable: l, pageBehavior: u = `visible`, selectionMode: d = `single`, firstDayOfWeek: f, weeksInMonth: p } = e, m = (0, X.useMemo)(() => i(n.calendar), [i, n.calendar]), [h, g] = Ae(e.value, e.defaultValue ?? null, e.onChange), _ = (0, X.useMemo)(() => Array.isArray(h) ? h.map((e) => J(q(e), m)) : h ? J(q(h), m) : null, [h, m]), v = (0, X.useMemo)(() => {
		let e = Array.isArray(h) ? h[0] : h;
		return e && `timeZone` in e ? e.timeZone : n.timeZone;
	}, [h, n.timeZone]), y = (0, X.useMemo)(() => e.focusedValue ? Ua(J(q(e.focusedValue), m), o, s) : void 0, [
		e.focusedValue,
		m,
		o,
		s
	]), b = (0, X.useMemo)(() => e.defaultFocusedValue ? Ua(J(q(e.defaultFocusedValue), m), o, s) : Ua(_ ? Array.isArray(_) ? _[0] : _ : J(Zn(v), m), o, s), [
		e.defaultFocusedValue,
		_,
		v,
		m,
		o,
		s
	]), [x, S] = Ae(y, b, e.onFocusChange), C = () => {
		switch (c) {
			case `start`: return Ba(x, a, r, o, s);
			case `end`: return Va(x, a, r, o, s);
			default: return za(x, a, r, o, s);
		}
	}, [w, T] = (0, X.useState)(C), [E, D] = (0, X.useState)(e.autoFocus || !1), [O, k] = (0, X.useState)(a);
	Ga(a, O) || (k(a), T(C()));
	let A = (0, X.useMemo)(() => {
		let e = { ...a };
		return e.days ? e.days-- : e.days = -1, w.add(e);
	}, [w, a]), [j, M] = (0, X.useState)(m);
	if (!Kn(m, j)) {
		let e = J(x, m);
		T(za(e, a, r, o, s)), S(e), M(m);
	}
	Ra(x, o, s) ? S(Ua(x, o, s)) : x.compare(w) < 0 ? T(Va(x, a, r, o, s)) : x.compare(A) > 0 && T(Ba(x, a, r, o, s));
	function N(e) {
		e = Ua(e, o, s), S(e);
	}
	function P(e) {
		let t = Ua(e, o, s), n = Wa(t, o ?? hr(t, w), l);
		if (!n) return null;
		let r = Array.isArray(h) ? h[0] : h, i = J(n, r?.calendar || new G());
		return r && `hour` in r ? r.set(i) : i;
	}
	function F(t) {
		if (!e.isDisabled && !e.isReadOnly) {
			if (t === null) {
				g(d === `multiple` ? [] : null);
				return;
			}
			if (Array.isArray(t)) g(t.map(P).filter(Boolean));
			else {
				let e = P(t);
				e && g(e);
			}
		}
	}
	let I = (0, X.useMemo)(() => _ ? Array.isArray(_) ? _.some((e) => l?.(e) || Ra(e, o, s)) : l?.(_) || Ra(_, o, s) : !1, [
		_,
		l,
		o,
		s
	]), L = e.isInvalid || e.validationState === `invalid` || I, R = L ? `invalid` : null, z = (0, X.useMemo)(() => u === `visible` ? a : qa(a), [u, a]);
	return {
		isDisabled: e.isDisabled ?? !1,
		isReadOnly: e.isReadOnly ?? !1,
		value: _,
		setValue: F,
		selectionMode: d,
		visibleDuration: a,
		visibleRange: {
			start: w,
			end: A
		},
		minValue: o,
		maxValue: s,
		focusedDate: x,
		timeZone: v,
		validationState: R,
		isValueInvalid: L,
		setFocusedDate(e) {
			N(e);
		},
		focusNextDay() {
			N(x.add({ days: 1 }));
		},
		focusPreviousDay() {
			N(x.subtract({ days: 1 }));
		},
		focusNextRow() {
			a.days ? this.focusNextPage() : (a.weeks || a.months || a.years) && N(x.add({ weeks: 1 }));
		},
		focusPreviousRow() {
			a.days ? this.focusPreviousPage() : (a.weeks || a.months || a.years) && N(x.subtract({ weeks: 1 }));
		},
		focusNextPage() {
			let e = w.add(z);
			S(Ua(x.add(z), o, s)), T(Ba(Ha(x, e, z, r, o, s), z, r));
		},
		focusPreviousPage() {
			let e = w.subtract(z);
			S(Ua(x.subtract(z), o, s)), T(Ba(Ha(x, e, z, r, o, s), z, r));
		},
		focusSectionStart() {
			a.days ? N(w) : a.weeks ? N(cr(x, r)) : (a.months || a.years) && N(ar(x));
		},
		focusSectionEnd() {
			a.days ? N(A) : a.weeks ? N(lr(x, r)) : (a.months || a.years) && N(or(x));
		},
		focusNextSection(e) {
			!e && !a.days ? N(x.add(qa(a))) : a.days ? this.focusNextPage() : a.weeks ? N(x.add({ months: 1 })) : (a.months || a.years) && N(x.add({ years: 1 }));
		},
		focusPreviousSection(e) {
			!e && !a.days ? N(x.subtract(qa(a))) : a.days ? this.focusPreviousPage() : a.weeks ? N(x.subtract({ months: 1 })) : (a.months || a.years) && N(x.subtract({ years: 1 }));
		},
		selectFocusedDate() {
			l && l(x) || this.selectDate(x);
		},
		selectDate(t) {
			if (!(e.isDisabled || e.isReadOnly)) {
				if (d === `multiple` && t != null) {
					let e = P(t);
					if (!e) return;
					let n = [];
					Array.isArray(h) ? n = h : h != null && (n = [h]);
					let r = n.findIndex((t) => K(t, e)), i = r >= 0 ? n.slice(0, r).concat(n.slice(r + 1)) : [...n, e];
					g(i);
				} else F(t);
			}
		},
		isFocused: E,
		setFocused: D,
		isInvalid(e) {
			return Ra(e, o, s);
		},
		isSelected(e) {
			return !_ || this.isCellDisabled(e) || this.isCellUnavailable(e) ? !1 : Array.isArray(_) ? _.some((t) => K(t, e)) : K(e, _);
		},
		isCellFocused(e) {
			return E && x && K(e, x);
		},
		isCellDisabled(t) {
			return e.isDisabled || t.compare(w) < 0 || t.compare(A) > 0 || this.isInvalid(t);
		},
		isCellUnavailable(t) {
			return e.isDateUnavailable ? e.isDateUnavailable(t) : !1;
		},
		isPreviousVisibleRangeInvalid() {
			let e = w.subtract({ days: 1 });
			return K(e, w) || this.isInvalid(e);
		},
		isNextVisibleRangeInvalid() {
			let e = A.add({ days: 1 });
			return K(e, A) || this.isInvalid(e);
		},
		getDatesInWeek(e, t = w) {
			let n = t.add({ weeks: e }), i = [], o = a.days && a.days < 7 ? a.days : 7;
			if (o === 7) {
				n = cr(n, r, f);
				let e = Yn(n, r, f);
				for (let t = 0; t < e; t++) i.push(null);
			}
			for (; i.length < o;) {
				i.push(n);
				let e = n.add({ days: 1 });
				if (K(n, e)) break;
				n = e;
			}
			for (; i.length < o;) i.push(null);
			return i;
		},
		getWeeksInMonth(e = w) {
			let t = p || mr(e, r, f);
			return (a.weeks || a.days) && (t = a.weeks ?? 0, a.days && (t += Math.ceil(a.days / 7))), t;
		}
	};
}
function qa(e) {
	let t = { ...e };
	for (let n in e) t[n] = 1;
	return t;
}
var Ja = t(re(), 1), Ya = (0, X.createContext)(null), Xa = (0, X.createContext)(null), Za = (0, X.createContext)(null), Qa = (0, X.createContext)(null), $a = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, Ya);
	let { locale: r } = n(), i = Ka({
		...e,
		locale: r,
		createCalendar: e.createCalendar || Ta
	}), { calendarProps: a, prevButtonProps: o, nextButtonProps: s, errorMessageProps: c, title: l } = Pa(e, i), f = S({
		...e,
		values: {
			state: i,
			isDisabled: e.isDisabled || !1,
			isInvalid: i.isValueInvalid
		},
		defaultClassName: `react-aria-Calendar`
	}), p = u(e, { global: !0 });
	return X.createElement(z.div, {
		...k(p, f, a),
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": i.isValueInvalid || void 0
	}, X.createElement(C, { values: [
		[ee, { slots: {
			previous: o,
			next: s
		} }],
		[ht, {
			"aria-hidden": !0,
			level: 2,
			children: l
		}],
		[Za, i],
		[Ya, e],
		[Fe, { slots: { errorMessage: c } }]
	] }, X.createElement(ke, null, X.createElement(`h2`, null, a[`aria-label`])), f.children, X.createElement(ke, null, X.createElement(`button`, {
		"aria-label": s[`aria-label`],
		disabled: s.isDisabled,
		onClick: () => i.focusNextPage(),
		tabIndex: -1
	}))));
}), eo = (0, X.createContext)(null), to = (0, X.forwardRef)(function(e, t) {
	let n = (0, X.useContext)(Za), r = (0, X.useContext)(Qa), i = D(Ya), a = D(Xa), o = n ?? r, s = o.visibleRange.start;
	e.offset && (s = s.add(e.offset));
	let c = i?.firstDayOfWeek ?? a?.firstDayOfWeek, { gridProps: l, headerProps: d, weekDays: f, weeksInMonth: p } = Fa({
		startDate: s,
		endDate: or(s),
		weekdayStyle: e.weekdayStyle,
		firstDayOfWeek: c
	}, o), m = u(e, { global: !0 });
	return X.createElement(eo.Provider, { value: {
		headerProps: d,
		weekDays: f,
		startDate: s,
		weeksInMonth: p
	} }, X.createElement(z.table, {
		render: e.render,
		...k(m, l),
		ref: t,
		style: e.style,
		cellPadding: 0,
		className: e.className ?? `react-aria-CalendarGrid`
	}, typeof e.children == `function` ? X.createElement(X.Fragment, null, X.createElement(ro, null, (e) => X.createElement(ao, null, e)), X.createElement(so, null, e.children)) : e.children));
});
function no(e, t) {
	let { children: n, style: r, className: i } = e, { headerProps: a, weekDays: o } = (0, X.useContext)(eo), s = u(e, { global: !0 });
	return X.createElement(z.thead, {
		render: e.render,
		...k(s, a),
		ref: t,
		style: r,
		className: i ?? `react-aria-CalendarGridHeader`
	}, X.createElement(`tr`, null, o.map((e, t) => X.cloneElement(n(e), { key: t }))));
}
var ro = (0, X.forwardRef)(no);
function io(e, t) {
	let { children: n, style: r, className: i } = e, a = u(e, { global: !0 });
	return X.createElement(z.th, {
		render: e.render,
		...a,
		ref: t,
		style: r,
		className: i || `react-aria-CalendarHeaderCell`
	}, n);
}
var ao = (0, X.forwardRef)(io);
function oo(e, t) {
	let { children: n, style: r, className: i } = e, a = (0, X.useContext)(Za), o = (0, X.useContext)(Qa), s = a ?? o, { startDate: c, weeksInMonth: l } = (0, X.useContext)(eo), d = u(e, { global: !0 });
	return X.createElement(z.tbody, {
		render: e.render,
		...d,
		ref: t,
		style: r,
		className: i ?? `react-aria-CalendarGridBody`
	}, [...Array(l).keys()].map((e) => X.createElement(`tr`, { key: e }, s.getDatesInWeek(e, c).map((e, t) => e ? X.cloneElement(n(e), { key: t }) : X.createElement(`td`, { key: t })))));
}
var so = (0, X.forwardRef)(oo), co = (0, X.forwardRef)(function({ date: e, ...t }, n) {
	let r = (0, X.useContext)(Za), i = (0, X.useContext)(Qa), a = r ?? i, { startDate: o } = (0, X.useContext)(eo) ?? { startDate: a.visibleRange.start }, s = a.visibleDuration.days || a.visibleDuration.weeks ? !1 : !Wn(o, e), c = qn(e, a.timeZone), l = (0, X.useRef)(null), { cellProps: d, buttonProps: f, ...p } = La({
		date: e,
		isOutsideMonth: s
	}, a, l), { hoverProps: m, isHovered: h } = _({
		...t,
		isDisabled: p.isDisabled || p.isUnavailable
	}), { focusProps: g, isFocusVisible: y } = v();
	y &&= p.isFocused;
	let b = !1, x = !1;
	`highlightedRange` in a && a.highlightedRange && (b = K(e, a.highlightedRange.start), x = K(e, a.highlightedRange.end));
	let C = S({
		...t,
		defaultChildren: p.formattedDate,
		defaultClassName: `react-aria-CalendarCell`,
		values: {
			date: e,
			isHovered: h,
			isOutsideMonth: s,
			isFocusVisible: y,
			isSelectionStart: b,
			isSelectionEnd: x,
			isToday: c,
			...p
		}
	}), w = {
		"data-focused": p.isFocused || void 0,
		"data-hovered": h || void 0,
		"data-pressed": p.isPressed || void 0,
		"data-unavailable": p.isUnavailable || void 0,
		"data-disabled": p.isDisabled || void 0,
		"data-focus-visible": y || void 0,
		"data-outside-visible-range": p.isOutsideVisibleRange || void 0,
		"data-outside-month": s || void 0,
		"data-selected": p.isSelected || void 0,
		"data-selection-start": b || void 0,
		"data-selection-end": x || void 0,
		"data-invalid": p.isInvalid || void 0,
		"data-today": c || void 0
	}, T = u(t, { global: !0 });
	return X.createElement(`td`, {
		...d,
		ref: n
	}, X.createElement(z.div, {
		...k(T, f, g, m, w, C),
		ref: l
	}));
}), lo = (0, X.createContext)(null), uo = (0, X.forwardRef)(function(e, t) {
	let { state: n, thumbProps: r, inputXRef: i, inputYRef: a, xInputProps: o, yInputProps: s, isDisabled: c = !1 } = (0, X.useContext)(lo), { focusProps: l, isFocused: d, isFocusVisible: f } = v(), { hoverProps: p, isHovered: m } = _(e), h = S({
		...e,
		defaultClassName: `react-aria-ColorThumb`,
		defaultStyle: {
			...r.style,
			backgroundColor: n.getDisplayColor().toString()
		},
		values: {
			color: n.getDisplayColor(),
			isHovered: m,
			isDragging: n.isDragging,
			isFocused: d,
			isFocusVisible: f,
			isDisabled: c
		}
	}), g = u(e, { global: !0 });
	return delete g.id, X.createElement(z.div, {
		...k(r, p, g),
		...h,
		ref: t,
		"data-hovered": m || void 0,
		"data-dragging": n.isDragging || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": f || void 0,
		"data-disabled": c || void 0
	}, X.createElement(`input`, {
		ref: i,
		...o,
		...l
	}), s && X.createElement(`input`, {
		ref: a,
		...s,
		...l
	}), h.children);
}), fo = {};
fo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `أداة انتقاء اللون`,
	colorSwatch: `تغيير الألوان`,
	transparent: `شفاف`,
	twoDimensionalSlider: `مُنزلق 2D`
};
var po = {};
po = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Средство за избиране на цвят`,
	colorSwatch: `цветна мостра`,
	transparent: `прозрачен`,
	twoDimensionalSlider: `2D плъзгач`
};
var mo = {};
mo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Výběr barvy`,
	colorSwatch: `barevný vzorek`,
	transparent: `průhledný`,
	twoDimensionalSlider: `2D posuvník`
};
var ho = {};
ho = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Farvevælger`,
	colorSwatch: `farveprøve`,
	transparent: `gennemsigtig`,
	twoDimensionalSlider: `2D-skyder`
};
var go = {};
go = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Farbwähler`,
	colorSwatch: `Farbfeld`,
	transparent: `transparent`,
	twoDimensionalSlider: `2D-Schieberegler`
};
var _o = {};
_o = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Επιλογέας χρωμάτων`,
	colorSwatch: `χρωματικό δείγμα`,
	transparent: `διαφανές`,
	twoDimensionalSlider: `Ρυθμιστικό 2D`
};
var vo = {};
vo = {
	colorPicker: `Color picker`,
	twoDimensionalSlider: `2D slider`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorSwatch: `color swatch`,
	transparent: `transparent`
};
var yo = {};
yo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selector de color`,
	colorSwatch: `muestra de color`,
	transparent: `transparente`,
	twoDimensionalSlider: `Regulador 2D`
};
var bo = {};
bo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Värvivalija`,
	colorSwatch: `värvinäidis`,
	transparent: `läbipaistev`,
	twoDimensionalSlider: `2D-liugur`
};
var xo = {};
xo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Värimuokkain`,
	colorSwatch: `värimalli`,
	transparent: `läpinäkyvä`,
	twoDimensionalSlider: `2D-liukusäädin`
};
var So = {};
So = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}\xa0: ${e.value}`,
	colorPicker: `Sélecteur de couleurs`,
	colorSwatch: `Échantillon de couleurs`,
	transparent: `Transparent`,
	twoDimensionalSlider: `Curseur\xA02D`
};
var Co = {};
Co = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `בוחר הצבעים`,
	colorSwatch: `דוגמית צבע`,
	transparent: `שקוף`,
	twoDimensionalSlider: `מחוון דו מימדי`
};
var wo = {};
wo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Odabir boje`,
	colorSwatch: `uzorak boje`,
	transparent: `transparentno`,
	twoDimensionalSlider: `2D klizač`
};
var To = {};
To = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Színválasztó`,
	colorSwatch: `színtár`,
	transparent: `átlátszó`,
	twoDimensionalSlider: `2D-csúszka`
};
var Eo = {};
Eo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selettore colore`,
	colorSwatch: `campione di colore`,
	transparent: `trasparente`,
	twoDimensionalSlider: `Cursore 2D`
};
var Do = {};
Do = {
	colorInputLabel: (e) => `${e.label}\u{3001}${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name} : ${e.value}`,
	colorPicker: `カラーピッカー`,
	colorSwatch: `カラースウォッチ`,
	transparent: `透明`,
	twoDimensionalSlider: `2D スライダー`
};
var Oo = {};
Oo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `색상 피커`,
	colorSwatch: `색상 견본`,
	transparent: `투명도`,
	twoDimensionalSlider: `2D 슬라이더`
};
var ko = {};
ko = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Spalvų parinkiklis`,
	colorSwatch: `spalvų pavyzdys`,
	transparent: `skaidrus`,
	twoDimensionalSlider: `2D slankiklis`
};
var Ao = {};
Ao = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Krāsu atlasītājs`,
	colorSwatch: `krāsu paraugs`,
	transparent: `caurspīdīgs`,
	twoDimensionalSlider: `2D slīdnis`
};
var jo = {};
jo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Fargevelger`,
	colorSwatch: `fargekart`,
	transparent: `gjennomsiktig`,
	twoDimensionalSlider: `2D-glidebryter`
};
var Mo = {};
Mo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Kleurkiezer`,
	colorSwatch: `kleurstaal`,
	transparent: `transparant`,
	twoDimensionalSlider: `2D-schuifregelaar`
};
var No = {};
No = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Próbnik kolorów`,
	colorSwatch: `próbka koloru`,
	transparent: `przezroczysty`,
	twoDimensionalSlider: `Suwak 2D`
};
var Po = {};
Po = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Seletor de cores`,
	colorSwatch: `amostra de cores`,
	transparent: `transparente`,
	twoDimensionalSlider: `Controle deslizante 2D`
};
var Fo = {};
Fo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Seletor de cores`,
	colorSwatch: `amostra de cor`,
	transparent: `transparente`,
	twoDimensionalSlider: `Controle deslizante 2D`
};
var Io = {};
Io = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selector de culori`,
	colorSwatch: `specimen de culoare`,
	transparent: `transparent`,
	twoDimensionalSlider: `Glisor 2D`
};
var Lo = {};
Lo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Палитра цветов`,
	colorSwatch: `цветовой образец`,
	transparent: `прозрачный`,
	twoDimensionalSlider: `Ползунок 2D`
};
var Ro = {};
Ro = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Výber farieb`,
	colorSwatch: `vzorkovník farieb`,
	transparent: `transparentný`,
	twoDimensionalSlider: `2D jazdec`
};
var zo = {};
zo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Izbirnik barv`,
	colorSwatch: `barvna paleta`,
	transparent: `prozorno`,
	twoDimensionalSlider: `2D drsnik`
};
var Bo = {};
Bo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Birač boja`,
	colorSwatch: `Uzorak boje`,
	transparent: `providno`,
	twoDimensionalSlider: `2D klizač`
};
var Vo = {};
Vo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Färgväljaren`,
	colorSwatch: `färgruta`,
	transparent: `genomskinlig`,
	twoDimensionalSlider: `2D-reglage`
};
var Ho = {};
Ho = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Renk Seçici`,
	colorSwatch: `renk örneği`,
	transparent: `saydam`,
	twoDimensionalSlider: `2D sürgü`
};
var Uo = {};
Uo = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Палітра кольорів`,
	colorSwatch: `зразок кольору`,
	transparent: `прозорий`,
	twoDimensionalSlider: `Повзунок 2D`
};
var Wo = {};
Wo = {
	colorInputLabel: (e) => `${e.label}\u{3001}${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}\u{FF1A}${e.value}`,
	colorPicker: `拾色器`,
	colorSwatch: `颜色色板`,
	transparent: `透明`,
	twoDimensionalSlider: `2D 滑块`
};
var Go = {};
Go = {
	colorInputLabel: (e) => `${e.label}\u{FF0C}${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}\u{FF1A}${e.value}`,
	colorPicker: `檢色器`,
	colorSwatch: `色票`,
	transparent: `透明`,
	twoDimensionalSlider: `2D 滑桿`
};
var Ko = {};
Ko = {
	"ar-AE": fo,
	"bg-BG": po,
	"cs-CZ": mo,
	"da-DK": ho,
	"de-DE": go,
	"el-GR": _o,
	"en-US": vo,
	"es-ES": yo,
	"et-EE": bo,
	"fi-FI": xo,
	"fr-FR": So,
	"he-IL": Co,
	"hr-HR": wo,
	"hu-HU": To,
	"it-IT": Eo,
	"ja-JP": Do,
	"ko-KR": Oo,
	"lt-LT": ko,
	"lv-LV": Ao,
	"nb-NO": jo,
	"nl-NL": Mo,
	"pl-PL": No,
	"pt-BR": Po,
	"pt-PT": Fo,
	"ro-RO": Io,
	"ru-RU": Lo,
	"sk-SK": Ro,
	"sl-SI": zo,
	"sr-SP": Bo,
	"sv-SE": Vo,
	"tr-TR": Ho,
	"uk-UA": Uo,
	"zh-CN": Wo,
	"zh-TW": Go
};
var qo = {};
qo = {
	alpha: `ألفا`,
	black: `أسود`,
	blue: `أزرق`,
	"blue purple": `أرجواني مزرق`,
	brightness: `السطوع`,
	brown: `بني`,
	"brown yellow": `أصفر بني`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `سماوي`,
	"cyan blue": `أزرق سماوي`,
	dark: `داكن`,
	gray: `رمادي`,
	grayish: `مائل للرمادي`,
	green: `أخضر`,
	"green cyan": `سماوي مخضر`,
	hue: `درجة اللون`,
	light: `فاتح`,
	lightness: `الإضاءة`,
	magenta: `أرجواني`,
	"magenta pink": `أرجواني وردي`,
	orange: `برتقالي`,
	"orange yellow": `أصفر برتقالي`,
	pale: `باهت`,
	pink: `وردي`,
	"pink red": `أحمر وردي`,
	purple: `أرجواني`,
	"purple magenta": `بنفسجي`,
	red: `أحمر`,
	"red orange": `برتقالي محمر`,
	saturation: `التشبع`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{634}\u{641}\u{627}\u{641}`,
	"very dark": `داكن جدًا`,
	"very light": `فاتح جدًا`,
	vibrant: `ساطع`,
	white: `أبيض`,
	yellow: `أصفر`,
	"yellow green": `أخضر مصفر`
};
var Jo = {};
Jo = {
	alpha: `Алфа`,
	black: `черно`,
	blue: `Синьо`,
	"blue purple": `синьо лилаво`,
	brightness: `Яркост`,
	brown: `кафяво`,
	"brown yellow": `кафяво жълто`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `циан`,
	"cyan blue": `циан синьо`,
	dark: `тъмно`,
	gray: `сиво`,
	grayish: `сивкав`,
	green: `Зелено`,
	"green cyan": `зелен циан`,
	hue: `Оттенък`,
	light: `светло`,
	lightness: `Лекота`,
	magenta: `магента`,
	"magenta pink": `магента розово`,
	orange: `оранжево`,
	"orange yellow": `оранжево жълто`,
	pale: `бледо`,
	pink: `розово`,
	"pink red": `розово червено`,
	purple: `лилаво`,
	"purple magenta": `лилаво магента`,
	red: `Червено`,
	"red orange": `червен портокал`,
	saturation: `Наситеност`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{43F}\u{440}\u{43E}\u{437}\u{440}\u{430}\u{447}\u{435}\u{43D}`,
	"very dark": `много тъмно`,
	"very light": `много светло`,
	vibrant: ` ярко`,
	white: `бяло`,
	yellow: `жълто`,
	"yellow green": `жълто зелен`
};
var Yo = {};
Yo = {
	alpha: `Alfa`,
	black: `černá`,
	blue: `Modrá`,
	"blue purple": `modrofialová`,
	brightness: `Jas`,
	brown: `hnědá`,
	"brown yellow": `hnědožlutá`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `tyrkysová`,
	"cyan blue": `tyrkysovomodrá`,
	dark: `tmavá`,
	gray: `šedá`,
	grayish: `našedlá`,
	green: `Zelená`,
	"green cyan": `zelenotyrkysová`,
	hue: `Odstín`,
	light: `světlá`,
	lightness: `Světlost`,
	magenta: `purpurová`,
	"magenta pink": `purpurově růžová`,
	orange: `oranžová`,
	"orange yellow": `oranžovožlutá`,
	pale: `bledá`,
	pink: `růžová`,
	"pink red": `růžovočervená`,
	purple: `fialová`,
	"purple magenta": `fialově purpurová`,
	red: `Červená`,
	"red orange": `červenooranžová`,
	saturation: `Sytost`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} pr\u{16F}hledn\xe9`,
	"very dark": `velmi tmavá`,
	"very light": `velmi světlá`,
	vibrant: `zářivá`,
	white: `bílá`,
	yellow: `žlutá`,
	"yellow green": `žlutozelená`
};
var Xo = {};
Xo = {
	alpha: `Alfa`,
	black: `sort`,
	blue: `Blå`,
	"blue purple": `blålilla`,
	brightness: `Lysstyrke`,
	brown: `brun`,
	"brown yellow": `brungul`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cyan`,
	"cyan blue": `cyan blå`,
	dark: `mørk`,
	gray: `grå`,
	grayish: `grålig`,
	green: `Grøn`,
	"green cyan": `grøn cyan`,
	hue: `Tone`,
	light: `lys`,
	lightness: `Lyshed`,
	magenta: `magenta`,
	"magenta pink": `magenta pink`,
	orange: `orange`,
	"orange yellow": `orangegul`,
	pale: `bleg`,
	pink: `lyserød`,
	"pink red": `lyserødlig rød`,
	purple: `lilla`,
	"purple magenta": `lilla magenta`,
	red: `Rød`,
	"red orange": `rødorange`,
	saturation: `Farvemætning`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} gennemsigtig`,
	"very dark": `meget mørk`,
	"very light": `meget lys`,
	vibrant: `klar`,
	white: `hvid`,
	yellow: `gul`,
	"yellow green": `gulgrøn`
};
var Zo = {};
Zo = {
	alpha: `Alpha`,
	black: `Schwarz`,
	blue: `Blau`,
	"blue purple": `Blaulila`,
	brightness: `Helligkeit`,
	brown: `Braun`,
	"brown yellow": `Braungelb`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `Cyan`,
	"cyan blue": `Cyanblau`,
	dark: `dunkles`,
	gray: `Grau`,
	grayish: `gräuliches`,
	green: `Grün`,
	"green cyan": `Grüncyan`,
	hue: `Farbton`,
	light: `helles`,
	lightness: `Leuchtkraft`,
	magenta: `Magenta`,
	"magenta pink": `Magentarosa`,
	orange: `Orange`,
	"orange yellow": `Orangegelb`,
	pale: `blasses`,
	pink: `Rosa`,
	"pink red": `Rosarot`,
	purple: `Lila`,
	"purple magenta": `Lilamagenta`,
	red: `Rot`,
	"red orange": `Rotorange`,
	saturation: `Sättigung`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, zu ${e.percentTransparent} transparent`,
	"very dark": `sehr dunkles`,
	"very light": `sehr helles`,
	vibrant: `lebhaftes`,
	white: `Weiß`,
	yellow: `Gelb`,
	"yellow green": `Gelbgrün`
};
var Qo = {};
Qo = {
	alpha: `Άλφα`,
	black: `μαύρο`,
	blue: `Μπλε`,
	"blue purple": `μπλε μωβ`,
	brightness: `Φωτεινότητα`,
	brown: `καφέ`,
	"brown yellow": `καφέ κίτρινο`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `κυανό`,
	"cyan blue": `κυανό μπλε`,
	dark: `σκούρο`,
	gray: `γκρι`,
	grayish: `γκριζωπό`,
	green: `Πράσινο`,
	"green cyan": `πράσινο κυανό`,
	hue: `Τόνος`,
	light: `ανοιχτό`,
	lightness: `Φωτεινότητα`,
	magenta: `ματζέντα`,
	"magenta pink": `ματζέντα ροζ`,
	orange: `πορτοκαλί`,
	"orange yellow": `πορτοκαλί κίτρινο`,
	pale: `ανοιχτό`,
	pink: `ροζ`,
	"pink red": `ροζ κόκκινο`,
	purple: `μωβ`,
	"purple magenta": `μωβ ματζέντα`,
	red: `Κόκκινο`,
	"red orange": `κόκκινο πορτοκαλί`,
	saturation: `Κορεσμός`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{3B4}\u{3B9}\u{3B1}\u{3C6}\u{3B1}\u{3BD}\u{3AD}\u{3C2}`,
	"very dark": `πολύ σκούρο`,
	"very light": `πολύ ανοιχτό`,
	vibrant: `έντονο`,
	white: `λευκό`,
	yellow: `κίτρινο`,
	"yellow green": `κίτρινο πράσινο`
};
var $o = {};
$o = {
	hue: `Hue`,
	saturation: `Saturation`,
	lightness: `Lightness`,
	brightness: `Brightness`,
	red: `Red`,
	green: `Green`,
	blue: `Blue`,
	alpha: `Alpha`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparent`,
	"very dark": `very dark`,
	dark: `dark`,
	light: `light`,
	"very light": `very light`,
	pale: `pale`,
	grayish: `grayish`,
	vibrant: `vibrant`,
	black: `black`,
	white: `white`,
	gray: `gray`,
	pink: `pink`,
	"pink red": `pink red`,
	"red orange": `red orange`,
	brown: `brown`,
	orange: `orange`,
	"orange yellow": `orange yellow`,
	"brown yellow": `brown yellow`,
	yellow: `yellow`,
	"yellow green": `yellow green`,
	"green cyan": `green cyan`,
	cyan: `cyan`,
	"cyan blue": `cyan blue`,
	"blue purple": `blue purple`,
	purple: `purple`,
	"purple magenta": `purple magenta`,
	magenta: `magenta`,
	"magenta pink": `magenta pink`
};
var es = {};
es = {
	alpha: `Alpha`,
	black: `negro`,
	blue: `Azul`,
	"blue purple": `púrpura azulado`,
	brightness: `Brillo`,
	brown: `marrón`,
	"brown yellow": `amarillo amarronado`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cian`,
	"cyan blue": `azul cian`,
	dark: `oscuro`,
	gray: `gris`,
	grayish: `grisáceo`,
	green: `Verde`,
	"green cyan": `cian verdoso`,
	hue: `Tono`,
	light: `claro`,
	lightness: `Luminosidad`,
	magenta: `magenta`,
	"magenta pink": `rosa magenta`,
	orange: `naranja`,
	"orange yellow": `amarillo anaranjado`,
	pale: `pálido`,
	pink: `rosa`,
	"pink red": `rojo rosado`,
	purple: `morado`,
	"purple magenta": `magenta violáceo`,
	red: `Rojo`,
	"red orange": `naranja rojizo`,
	saturation: `Saturación`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparente`,
	"very dark": `muy oscuro`,
	"very light": `muy claro`,
	vibrant: `intenso`,
	white: `blanco`,
	yellow: `amarillo`,
	"yellow green": `verde amarillento`
};
var ts = {};
ts = {
	alpha: `Alfa`,
	black: `must`,
	blue: `Sinine`,
	"blue purple": `sinakaslilla`,
	brightness: `Heledus`,
	brown: `pruun`,
	"brown yellow": `pruunikaskollane`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `tsüaan`,
	"cyan blue": `tsüaansinine`,
	dark: `tume`,
	gray: `hall`,
	grayish: `hallikas`,
	green: `Roheline`,
	"green cyan": `tsüaanroheline`,
	hue: `Värv`,
	light: `valgus`,
	lightness: `Valgus`,
	magenta: `magentapunane`,
	"magenta pink": `magentaroosa`,
	orange: `oranž`,
	"orange yellow": `oranžikaskollane`,
	pale: `kahvatu`,
	pink: `roosa`,
	"pink red": `vaarikapunane`,
	purple: `lilla`,
	"purple magenta": `purpurne magenta`,
	red: `Punane`,
	"red orange": `punakasoranž`,
	saturation: `Küllastus`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} l\xe4bipaistev`,
	"very dark": `väga tume`,
	"very light": `väga hele`,
	vibrant: `ere`,
	white: `valge`,
	yellow: `kollane`,
	"yellow green": `kollakasroheline`
};
var ns = {};
ns = {
	alpha: `Alpha`,
	black: `musta`,
	blue: `Sininen`,
	"blue purple": `sinivioletti`,
	brightness: `Kirkkaus`,
	brown: `ruskea`,
	"brown yellow": `ruskeankeltainen`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `syaani`,
	"cyan blue": `syaaninsininen`,
	dark: `tumma`,
	gray: `harmaa`,
	grayish: `harmahtava`,
	green: `Vihreä`,
	"green cyan": `vihreänsyaani`,
	hue: `Sävy`,
	light: `vaalea`,
	lightness: `Valomäärä`,
	magenta: `magenta`,
	"magenta pink": `magentapinkki`,
	orange: `oranssi`,
	"orange yellow": `oranssinkeltainen`,
	pale: `vaalea`,
	pink: `pinkki`,
	"pink red": `vaaleanpunainen`,
	purple: `violetti`,
	"purple magenta": `violettimagenta`,
	red: `Punainen`,
	"red orange": `punaoranssi`,
	saturation: `Värikylläisyys`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} l\xe4pin\xe4kyv\xe4`,
	"very dark": `hyvin tumma`,
	"very light": `erittäin vaalea`,
	vibrant: `eloisa`,
	white: `valkea`,
	yellow: `keltainen`,
	"yellow green": `keltavihreä`
};
var rs = {};
rs = {
	alpha: `Alpha`,
	black: `Noir`,
	blue: `Bleu`,
	"blue purple": `Violet bleu`,
	brightness: `Luminosité`,
	brown: `Brun`,
	"brown yellow": `Jaune brun`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `Cyan`,
	"cyan blue": `Bleu cyan`,
	dark: `Sombre`,
	gray: `Gris`,
	grayish: `Grisâtre`,
	green: `Vert`,
	"green cyan": `Cyan vert`,
	hue: `Teinte`,
	light: `Clair`,
	lightness: `Luminosité`,
	magenta: `Magenta`,
	"magenta pink": `Rose magenta`,
	orange: `Orange`,
	"orange yellow": `Jaune orangé`,
	pale: `Pâle`,
	pink: `Rose`,
	"pink red": `Rouge rosé`,
	purple: `Violet`,
	"purple magenta": `Magenta violet`,
	red: `Rouge`,
	"red orange": `Orange rouge`,
	saturation: `Saturation`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparent`,
	"very dark": `Très sombre`,
	"very light": `Très clair`,
	vibrant: `Vif`,
	white: `Blanc`,
	yellow: `Jaune`,
	"yellow green": `Vert jaune`
};
var is = {};
is = {
	alpha: `אלפא`,
	black: `שחור`,
	blue: `כחול`,
	"blue purple": `כחול סגול`,
	brightness: `בהירות`,
	brown: `חום`,
	"brown yellow": `חום צהוב`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `טורקיז`,
	"cyan blue": `כחול ציאן`,
	dark: `כהה`,
	gray: `אפור`,
	grayish: `אפרפר`,
	green: `ירוק`,
	"green cyan": `ציאן ירוק`,
	hue: `גוון`,
	light: `אור`,
	lightness: `כמות אור`,
	magenta: `מג'נטה`,
	"magenta pink": `ורוד מג'נטה`,
	orange: `כתום`,
	"orange yellow": `כתום צהוב`,
	pale: `חיוור`,
	pink: `ורוד`,
	"pink red": `ורוד אדום`,
	purple: `סגול`,
	"purple magenta": `מג'נטה סגול`,
	red: `אדום`,
	"red orange": `כתום אדום`,
	saturation: `רוויה`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{5E9}\u{5E7}\u{5D5}\u{5E3}`,
	"very dark": `כהה מאוד`,
	"very light": `בהיר מאוד`,
	vibrant: `תוסס`,
	white: `לבן`,
	yellow: `צהוב`,
	"yellow green": `צהוב ירוק`
};
var as = {};
as = {
	alpha: `Alfa`,
	black: `crno`,
	blue: `Plava`,
	"blue purple": `plavo ljubičasta`,
	brightness: `Svjetlina`,
	brown: `smeđa`,
	"brown yellow": `smeđe žuta`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cijan`,
	"cyan blue": `cijan plava`,
	dark: `tamno`,
	gray: `siva`,
	grayish: `sivkasto`,
	green: `Zelena`,
	"green cyan": `zelena cijan`,
	hue: `Nijansa`,
	light: `svjetlo`,
	lightness: `Osvijetljenost`,
	magenta: `magenta`,
	"magenta pink": `magentno ružičasta`,
	orange: `narančasta`,
	"orange yellow": `narančasto žuta`,
	pale: `blijeda`,
	pink: `ružičasta`,
	"pink red": `ružičasto crvena`,
	purple: `ljubičasta`,
	"purple magenta": `ljubičasta magenta`,
	red: `Crvena`,
	"red orange": `crveno narančasta`,
	saturation: `Zasićenost`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} prozirnosti`,
	"very dark": `jako tamna`,
	"very light": `vrlo svijetlo`,
	vibrant: `vibrantna`,
	white: `bijela`,
	yellow: `žuto`,
	"yellow green": `žuto zelena`
};
var os = {};
os = {
	alpha: `Alfa`,
	black: `fekete`,
	blue: `Kék`,
	"blue purple": `kék lila`,
	brightness: `Fényesség`,
	brown: `barna`,
	"brown yellow": `barna sárga`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `ciánkék`,
	"cyan blue": `ciánkék`,
	dark: `sötét`,
	gray: `szürke`,
	grayish: `szürkés`,
	green: `Zöld`,
	"green cyan": `zöld ciánkék`,
	hue: `Színárnyalat`,
	light: `világos`,
	lightness: `Világosság`,
	magenta: `bíbor`,
	"magenta pink": `bíbor rózsaszín`,
	orange: `narancs`,
	"orange yellow": `narancssárga`,
	pale: `halvány`,
	pink: `rózsaszín`,
	"pink red": `rózsaszín piros`,
	purple: `lila`,
	"purple magenta": `lila bíbor`,
	red: `Piros`,
	"red orange": `piros narancs`,
	saturation: `Telítettség`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \xe1tl\xe1tsz\xf3`,
	"very dark": `nagyon sötét`,
	"very light": `nagyon világos`,
	vibrant: `élénk`,
	white: `fehér`,
	yellow: `sárga`,
	"yellow green": `sárga zöld`
};
var ss = {};
ss = {
	alpha: `Alfa`,
	black: `nero`,
	blue: `Blu`,
	"blue purple": `blu viola`,
	brightness: `Luminosità`,
	brown: `marrone`,
	"brown yellow": `giallo bruno`,
	colorName: (e) => `${e.hue} ${e.chroma} ${e.lightness}`,
	cyan: `ciano`,
	"cyan blue": `blu ciano`,
	dark: `scuro`,
	gray: `grigio`,
	grayish: `grigiastro`,
	green: `Verde`,
	"green cyan": `verde ciano`,
	hue: `Tonalità`,
	light: `chiaro`,
	lightness: `Luminosità`,
	magenta: `magenta`,
	"magenta pink": `rosa magenta`,
	orange: `arancio`,
	"orange yellow": `giallo arancio`,
	pale: `tenue`,
	pink: `rosa`,
	"pink red": `rosa rosso`,
	purple: `viola`,
	"purple magenta": `viola magenta`,
	red: `Rosso`,
	"red orange": `rosso arancio`,
	saturation: `Saturazione`,
	transparentColorName: (e) => `${e.hue} ${e.chroma} ${e.lightness}, trasparenza ${e.percentTransparent}`,
	"very dark": `molto scuro`,
	"very light": `molto chiaro`,
	vibrant: `vivace`,
	white: `bianco`,
	yellow: `giallo`,
	"yellow green": `giallo verde`
};
var cs = {};
cs = {
	alpha: `アルファ`,
	black: `ブラック`,
	blue: `青`,
	"blue purple": `ブルーパープル`,
	brightness: `明るさ`,
	brown: `ブラウン`,
	"brown yellow": `ブラウンイエロー`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `シアン`,
	"cyan blue": `シアンブルー`,
	dark: `ダーク`,
	gray: `グレー`,
	grayish: `グレイッシュ`,
	green: `緑`,
	"green cyan": `グリーンシアン`,
	hue: `色相`,
	light: `ライト`,
	lightness: `明度`,
	magenta: `マゼンタ`,
	"magenta pink": `マゼンタピンク`,
	orange: `オレンジ`,
	"orange yellow": `オレンジイエロー`,
	pale: `ペール`,
	pink: `ピンク`,
	"pink red": `ピンクレッド`,
	purple: `パープル`,
	"purple magenta": `パープルマゼンタ`,
	red: `赤`,
	"red orange": `レッドオレンジ`,
	saturation: `彩度`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{900F}\u{660E}`,
	"very dark": `最も暗い`,
	"very light": `ベリーライト`,
	vibrant: `鮮やか`,
	white: `ホワイト`,
	yellow: `イエロー`,
	"yellow green": `イエローグリーン`
};
var ls = {};
ls = {
	alpha: `알파`,
	black: `검은색`,
	blue: `파랑`,
	"blue purple": `청자색`,
	brightness: `명도`,
	brown: `갈색`,
	"brown yellow": `황갈색`,
	colorName: (e) => `${e.lightness}, ${e.chroma}, ${e.hue}`,
	cyan: `청록색`,
	"cyan blue": `청록색`,
	dark: `다크`,
	gray: `회색`,
	grayish: `회갈색`,
	green: `초록`,
	"green cyan": `청록색`,
	hue: `색조`,
	light: `라이트`,
	lightness: `밝기`,
	magenta: `자홍색`,
	"magenta pink": `마젠타 핑크`,
	orange: `주황색`,
	"orange yellow": `불그스름한 노랑`,
	pale: `흙색`,
	pink: `분홍색`,
	"pink red": `핑크 레드`,
	purple: `자주색`,
	"purple magenta": `보라빛 자홍색`,
	red: `빨강`,
	"red orange": `붉은 주황색`,
	saturation: `채도`,
	transparentColorName: (e) => `${e.lightness}, ${e.chroma}, ${e.hue}, ${e.percentTransparent} \u{D22C}\u{BA85}\u{B3C4}`,
	"very dark": `매우 어두운`,
	"very light": `매우 연함`,
	vibrant: `강렬한`,
	white: `흰색`,
	yellow: `노란색`,
	"yellow green": `연두색`
};
var us = {};
us = {
	alpha: `Alfa`,
	black: `juoda`,
	blue: `Mėlyna`,
	"blue purple": `melsvai violetinė`,
	brightness: `Ryškumas`,
	brown: `ruda`,
	"brown yellow": `rusvai geltona`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `žalsvai mėlyna`,
	"cyan blue": `žalsvai mėlyna`,
	dark: `tamsi`,
	gray: `pilka`,
	grayish: `pilkšva`,
	green: `Žalia`,
	"green cyan": `žalsvai mėlyna`,
	hue: `Atspalvis`,
	light: `šviesi`,
	lightness: `Šviesumas`,
	magenta: `rausvai raudona`,
	"magenta pink": `purpurinė`,
	orange: `oranžinė`,
	"orange yellow": `oranžinio atspalvio geltona`,
	pale: `blyški`,
	pink: `rožinė`,
	"pink red": `rožinė raudona`,
	purple: `violetinė`,
	"purple magenta": `purpurinė rausvai raudona`,
	red: `Raudona`,
	"red orange": `rausvai oranžinė`,
	saturation: `Įsotinimas`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} skaidri`,
	"very dark": `labai tamsi`,
	"very light": `labai šviesi`,
	vibrant: `ryški`,
	white: `balta`,
	yellow: `geltona`,
	"yellow green": `gelsvai žalia`
};
var ds = {};
ds = {
	alpha: `Alfa`,
	black: `melns`,
	blue: `Zila`,
	"blue purple": `zili violets`,
	brightness: `Spilgtums`,
	brown: `brūns`,
	"brown yellow": `brūni dzeltens`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `ciāns`,
	"cyan blue": `ciāna zils`,
	dark: `tumšs`,
	gray: `pelēks`,
	grayish: `pelēcīgs`,
	green: `Zaļa`,
	"green cyan": `zaļš ciāns`,
	hue: `Nokrāsa`,
	light: `gaišs`,
	lightness: `Gaišums`,
	magenta: `fuksiju`,
	"magenta pink": `fuksiju rozā`,
	orange: `oranžs`,
	"orange yellow": `oranži dzeltens`,
	pale: `bāls`,
	pink: `rozā`,
	"pink red": `rozīgi sarkans`,
	purple: `violets`,
	"purple magenta": `violets fuksiju`,
	red: `Sarkana`,
	"red orange": `sarkanīgi oranžs`,
	saturation: `Piesātinājums`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} caursp\u{12B}d\u{12B}gs`,
	"very dark": `ļoti tumšs`,
	"very light": `ļoti gaišs`,
	vibrant: `košs`,
	white: `balts`,
	yellow: `dzeltens`,
	"yellow green": `dzelteni zaļš`
};
var fs = {};
fs = {
	alpha: `Alfa`,
	black: `svart`,
	blue: `Blå`,
	"blue purple": `blålilla`,
	brightness: `Lysstyrke`,
	brown: `brun`,
	"brown yellow": `brungul`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cyan`,
	"cyan blue": `cyanblå`,
	dark: `mørk`,
	gray: `grå`,
	grayish: `gråaktig`,
	green: `Grønn`,
	"green cyan": `grønncyan`,
	hue: `Fargetone`,
	light: `lys`,
	lightness: `Lyshet`,
	magenta: `magenta`,
	"magenta pink": `magentarosa`,
	orange: `oransje`,
	"orange yellow": `oransjegul`,
	pale: `blek`,
	pink: `rosa`,
	"pink red": `rosarød`,
	purple: `lilla`,
	"purple magenta": `lillamagenta`,
	red: `Rød`,
	"red orange": `rødoransje`,
	saturation: `Metning`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} gjennomsiktig`,
	"very dark": `svært mørk`,
	"very light": `svært lys`,
	vibrant: `levende`,
	white: `hvit`,
	yellow: `gul`,
	"yellow green": `gulgrønn`
};
var ps = {};
ps = {
	alpha: `Alfa`,
	black: `zwart`,
	blue: `Blauw`,
	"blue purple": `paarsblauw`,
	brightness: `Helderheid`,
	brown: `bruin`,
	"brown yellow": `bruingeel`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cyaan`,
	"cyan blue": `cyaanblauw`,
	dark: `donker`,
	gray: `grijs`,
	grayish: `grijsachtig`,
	green: `Groen`,
	"green cyan": `cyaangroen`,
	hue: `Kleurtoon`,
	light: `licht`,
	lightness: `Lichtsterkte`,
	magenta: `magenta`,
	"magenta pink": `magentaroze`,
	orange: `oranje`,
	"orange yellow": `oranjegeel`,
	pale: `bleek`,
	pink: `roze`,
	"pink red": `rozerood`,
	purple: `paars`,
	"purple magenta": `magentapaars`,
	red: `Rood`,
	"red orange": `roodoranje`,
	saturation: `Verzadiging`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparant`,
	"very dark": `heel donker`,
	"very light": `heel licht`,
	vibrant: `levendig`,
	white: `wit`,
	yellow: `geel`,
	"yellow green": `geelgroen`
};
var ms = {};
ms = {
	alpha: `Alfa`,
	black: `czarny`,
	blue: `Niebieski`,
	"blue purple": `niebiesko-fioletowy`,
	brightness: `Jasność`,
	brown: `brązowy`,
	"brown yellow": `brązowo-żółty`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cyjanowy`,
	"cyan blue": `cyjanowo-niebieski`,
	dark: `ciemny`,
	gray: `szary`,
	grayish: `szarawy`,
	green: `Zielony`,
	"green cyan": `zielono-cyjanowy`,
	hue: `Odcień`,
	light: `jasny`,
	lightness: `Jaskrawość`,
	magenta: `purpurowy`,
	"magenta pink": `purpurowo-różowy`,
	orange: `pomarańczowy`,
	"orange yellow": `pomarańczowo-żółty`,
	pale: `blady`,
	pink: `różowy`,
	"pink red": `różowo-czerwony`,
	purple: `fioletowy`,
	"purple magenta": `fioletowo-purpurowy`,
	red: `Czerwony`,
	"red orange": `czerwono-pomarańczowy`,
	saturation: `Nasycenie`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} przezroczysto\u{15B}ci`,
	"very dark": `bardzo ciemny`,
	"very light": `bardzo jasny`,
	vibrant: `intensywny`,
	white: `biały`,
	yellow: `żółty`,
	"yellow green": `żółto-zielony`
};
var hs = {};
hs = {
	alpha: `Alfa`,
	black: `preto`,
	blue: `Azul`,
	"blue purple": `roxo azulado`,
	brightness: `Brilho`,
	brown: `marrom`,
	"brown yellow": `marrom amarelado`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `ciano`,
	"cyan blue": `azul-ciano`,
	dark: `escuro`,
	gray: `cinza`,
	grayish: `acinzentado`,
	green: `Verde`,
	"green cyan": `verde-ciano`,
	hue: `Matiz`,
	light: `claro`,
	lightness: `Luminosidade`,
	magenta: `magenta`,
	"magenta pink": `rosa-magenta`,
	orange: `laranja`,
	"orange yellow": `amarelo alaranjado`,
	pale: `pálido`,
	pink: `rosa`,
	"pink red": `rosa avermelhado`,
	purple: `roxo`,
	"purple magenta": `roxo-magenta`,
	red: `Vermelho`,
	"red orange": `laranja avermelhado`,
	saturation: `Saturação`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparente`,
	"very dark": `muito escuro`,
	"very light": `muito claro`,
	vibrant: `vibrante`,
	white: `branco`,
	yellow: `amarelo`,
	"yellow green": `verde amarelado`
};
var gs = {};
gs = {
	alpha: `Alfa`,
	black: `preto`,
	blue: `Azul`,
	"blue purple": `azul-púrpura`,
	brightness: `Luminosidade`,
	brown: `castanho`,
	"brown yellow": `amarelo-castanho`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `ciano`,
	"cyan blue": `azul-ciano`,
	dark: `escuro`,
	gray: `cinzento`,
	grayish: `acinzentado`,
	green: `Verde`,
	"green cyan": `verde-ciano`,
	hue: `Tonalidade`,
	light: `claro`,
	lightness: `Claridade`,
	magenta: `magenta`,
	"magenta pink": `rosa-magenta`,
	orange: `laranja`,
	"orange yellow": `amarelo-laranja`,
	pale: `pálido`,
	pink: `cor-de-rosa`,
	"pink red": `vermelho-rosa`,
	purple: `púrpura`,
	"purple magenta": `púrpura-magenta`,
	red: `Vermelho`,
	"red orange": `laranja-vermelho`,
	saturation: `Saturação`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparente`,
	"very dark": `muito escuro`,
	"very light": `muito claro`,
	vibrant: `vibrante`,
	white: `branco`,
	yellow: `amarelo`,
	"yellow green": `verde-amarelo`
};
var _s = {};
_s = {
	alpha: `Alfa`,
	black: `negru`,
	blue: `Albastru`,
	"blue purple": `albastru-violet`,
	brightness: `Luminozitate`,
	brown: `maro`,
	"brown yellow": `galben maro`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `bleu`,
	"cyan blue": `albastru-bleu`,
	dark: `închis`,
	gray: `gri`,
	grayish: `cenușiu`,
	green: `Verde`,
	"green cyan": `verde bleu`,
	hue: `Nuanță`,
	light: `deschis`,
	lightness: `Luminozitate`,
	magenta: `fucsia`,
	"magenta pink": `roz-fucsia`,
	orange: `portocaliu`,
	"orange yellow": `galben-portocaliu`,
	pale: `pal`,
	pink: `roz`,
	"pink red": `roz-roșu`,
	purple: `violet`,
	"purple magenta": `violet-fucsia`,
	red: `Roșu`,
	"red orange": `portocaliu-roșu`,
	saturation: `Saturație`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} transparent`,
	"very dark": `foarte închis`,
	"very light": `foarte deschis`,
	vibrant: `plin de viață`,
	white: `alb`,
	yellow: `galben`,
	"yellow green": `galben-verde`
};
var vs = {};
vs = {
	alpha: `Альфа`,
	black: `черный`,
	blue: `Синий`,
	"blue purple": `сине-фиолетовый`,
	brightness: `Яркость`,
	brown: `коричневый`,
	"brown yellow": `коричнево-желтый`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `голубой`,
	"cyan blue": `цвет морской волны`,
	dark: `темный`,
	gray: `серый`,
	grayish: `сероватый`,
	green: `Зеленый`,
	"green cyan": `сине-зеленый`,
	hue: `Оттенок`,
	light: `светлый`,
	lightness: `Освещенность`,
	magenta: `пурпурный`,
	"magenta pink": `пурпурно-розовый`,
	orange: `оранжевый`,
	"orange yellow": `оранжево-желтый`,
	pale: `бледный`,
	pink: `розовый`,
	"pink red": `розово-красный`,
	purple: `фиолетовый`,
	"purple magenta": `фиолетово-пурпурный`,
	red: `Красный`,
	"red orange": `красно-оранжевый`,
	saturation: `Насыщенность`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, \u{43F}\u{440}\u{43E}\u{437}\u{440}\u{430}\u{447}\u{43D}\u{44B}\u{439} \u{43D}\u{430} ${e.percentTransparent}`,
	"very dark": `очень темный`,
	"very light": `очень светлый`,
	vibrant: `яркий`,
	white: `белый`,
	yellow: `желтый`,
	"yellow green": `желто-зеленый`
};
var ys = {};
ys = {
	alpha: `Alfa`,
	black: `čierna`,
	blue: `Modrá`,
	"blue purple": `modrofialová`,
	brightness: `Jas`,
	brown: `hnedá`,
	"brown yellow": `hnedožltá`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `azúrová`,
	"cyan blue": `azúrová modrá`,
	dark: `tmavá`,
	gray: `sivá`,
	grayish: `sivastá`,
	green: `Zelená`,
	"green cyan": `zelená azúrová`,
	hue: `Odtieň`,
	light: `svetlá`,
	lightness: `Svetlosť`,
	magenta: `purpurová`,
	"magenta pink": `ružová purpurová`,
	orange: `oranžová`,
	"orange yellow": `oranžovožltá`,
	pale: `bledá`,
	pink: `ružová`,
	"pink red": `ružovočervená`,
	purple: `fialová`,
	"purple magenta": `fialová purpurová`,
	red: `Červená`,
	"red orange": `červenooranžová`,
	saturation: `Sýtosť`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} prieh\u{13E}adn\xe1`,
	"very dark": `veľmi tmavá`,
	"very light": `veľmi svetlá`,
	vibrant: `energická`,
	white: `biela`,
	yellow: `žltá`,
	"yellow green": `žltozelená`
};
var bs = {};
bs = {
	alpha: `Alfa`,
	black: `črna`,
	blue: `Modra`,
	"blue purple": `modro vijolična`,
	brightness: `Svetlost`,
	brown: `rjava`,
	"brown yellow": `rjavo rumena`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cian`,
	"cyan blue": `cian modra`,
	dark: `temna`,
	gray: `siva`,
	grayish: `sivkasta`,
	green: `Zelena`,
	"green cyan": `zelena cian`,
	hue: `Barva`,
	light: `svetla`,
	lightness: `Lahkost`,
	magenta: `škrlatna`,
	"magenta pink": `škrlatno roza`,
	orange: `oranžna`,
	"orange yellow": `oranžno rumena`,
	pale: `bleda`,
	pink: `roza`,
	"pink red": `roza rdeča`,
	purple: `vijolična`,
	"purple magenta": `vijolično škrlatna`,
	red: `Rdeča`,
	"red orange": `rdeče oranžna`,
	saturation: `Nasičenost`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} prozorna`,
	"very dark": `zelo temna`,
	"very light": `zelo svetla`,
	vibrant: `živahna`,
	white: `bela`,
	yellow: `rumena`,
	"yellow green": `rumeno zelena`
};
var xs = {};
xs = {
	alpha: `Alfa`,
	black: `crno`,
	blue: `Plava`,
	"blue purple": `plavoljubičasta`,
	brightness: `Osvetljenost`,
	brown: `smeđa`,
	"brown yellow": `smeđežuta`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cijan`,
	"cyan blue": `cijan plava`,
	dark: `tamno`,
	gray: `siva`,
	grayish: `sivkasta`,
	green: `Zelena`,
	"green cyan": `zeleno cijan`,
	hue: `Nijansa`,
	light: `svetla`,
	lightness: `Osvetljenje`,
	magenta: `purpurnocrvena`,
	"magenta pink": `magenta ružičasta`,
	orange: `narandžasta`,
	"orange yellow": `narandžastožuta`,
	pale: `bledo`,
	pink: `ružičasta`,
	"pink red": `ružičastocrvena`,
	purple: `ljubičasta`,
	"purple magenta": `ljubičasta magenta`,
	red: `Crvena`,
	"red orange": `crvenonarandžasta`,
	saturation: `Zasićenje`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} prozirna`,
	"very dark": `veoma tamno`,
	"very light": `vrlo svetlo`,
	vibrant: `živopisna`,
	white: `bela`,
	yellow: `žuto`,
	"yellow green": `žutozelena`
};
var Ss = {};
Ss = {
	alpha: `Alfa`,
	black: `svart`,
	blue: `Blått`,
	"blue purple": `blålila`,
	brightness: `Ljusstyrka`,
	brown: `brun`,
	"brown yellow": `brungul`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `cyan`,
	"cyan blue": `cyanblå`,
	dark: `mörk`,
	gray: `grå`,
	grayish: `gråaktig`,
	green: `Grönt`,
	"green cyan": `grön cyan`,
	hue: `Nyans`,
	light: `ljus`,
	lightness: `Ljushet`,
	magenta: `magenta`,
	"magenta pink": `magentarosa`,
	orange: `orange`,
	"orange yellow": `orangegul`,
	pale: `blek`,
	pink: `rosa`,
	"pink red": `rosaröd`,
	purple: `lila`,
	"purple magenta": `lila magenta`,
	red: `Rött`,
	"red orange": `rödorange`,
	saturation: `Mättnad`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} genomskinlig`,
	"very dark": `mycket mörk`,
	"very light": `mycket ljus`,
	vibrant: `livfull`,
	white: `vit`,
	yellow: `gul`,
	"yellow green": `gulgrön`
};
var Cs = {};
Cs = {
	alpha: `Alfa`,
	black: `siyah`,
	blue: `Mavi`,
	"blue purple": `mavi mor`,
	brightness: `Parlaklık`,
	brown: `kahverengi`,
	"brown yellow": `kahverengi sarı`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `camgöbeği`,
	"cyan blue": `camgöbeği mavi`,
	dark: `koyu`,
	gray: `gri`,
	grayish: `grimsi`,
	green: `Yeşil`,
	"green cyan": `yeşil camgöbeği`,
	hue: `Ton`,
	light: `açık`,
	lightness: `Canlılık`,
	magenta: `eflatun`,
	"magenta pink": `eflatun pembe`,
	orange: `turuncu`,
	"orange yellow": `turuncu sarı`,
	pale: `solgun`,
	pink: `pembe`,
	"pink red": `pembe kırmızı`,
	purple: `mor`,
	"purple magenta": `mor eflatun`,
	red: `Kırmızı`,
	"red orange": `kırmızı portakal`,
	saturation: `Doygunluk`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} saydam`,
	"very dark": `çok koyu`,
	"very light": `çok açık`,
	vibrant: `canlı`,
	white: `beyaz`,
	yellow: `sarı`,
	"yellow green": `sarı yeşil`
};
var ws = {};
ws = {
	alpha: `Альфа`,
	black: `чорний`,
	blue: `Синій`,
	"blue purple": `синьо-фіолетовий`,
	brightness: `Яскравість`,
	brown: `коричневий`,
	"brown yellow": `коричнево-жовтий`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `блакитний`,
	"cyan blue": `синьо-блакитний`,
	dark: `темний`,
	gray: `сірий`,
	grayish: `сіруватий`,
	green: `Зелений`,
	"green cyan": `зелено-блакитний`,
	hue: `Тон`,
	light: `світлий`,
	lightness: `Освітленість`,
	magenta: `пурпуровий`,
	"magenta pink": `пурпурово-рожевий`,
	orange: `помаранчевий`,
	"orange yellow": `помаранчево-жовтий`,
	pale: `блідий`,
	pink: `рожевий`,
	"pink red": `рожево-червоний`,
	purple: `фіолетовий`,
	"purple magenta": `фіолетово-пурпуровий`,
	red: `Червоний`,
	"red orange": `червоно-помаранчевий`,
	saturation: `Насиченість`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, \u{43F}\u{440}\u{43E}\u{437}\u{43E}\u{440}\u{438}\u{439} \u{43D}\u{430} ${e.percentTransparent}`,
	"very dark": `дуже темний`,
	"very light": `дуже світлий`,
	vibrant: `яскравий`,
	white: `білий`,
	yellow: `жовтий`,
	"yellow green": `жовто-зелений`
};
var Ts = {};
Ts = {
	alpha: `Alpha`,
	black: `黑色`,
	blue: `蓝色`,
	"blue purple": `蓝紫色`,
	brightness: `亮度`,
	brown: `棕色的`,
	"brown yellow": `棕黄色`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `蓝绿色`,
	"cyan blue": `青蓝色`,
	dark: `深色`,
	gray: `灰色`,
	grayish: `浅灰色的`,
	green: `绿色`,
	"green cyan": `绿青色`,
	hue: `色相`,
	light: `浅色`,
	lightness: `明亮度`,
	magenta: `紫红色`,
	"magenta pink": `紫粉色`,
	orange: `橙色`,
	"orange yellow": `橙黄色`,
	pale: `苍白的`,
	pink: `粉色`,
	"pink red": `粉红色`,
	purple: `紫色`,
	"purple magenta": `紫洋红色`,
	red: `红色`,
	"red orange": `红橙色`,
	saturation: `饱和度`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{900F}\u{660E}`,
	"very dark": `很暗`,
	"very light": `很浅`,
	vibrant: `生机勃勃`,
	white: `白色`,
	yellow: `黄色`,
	"yellow green": `黄色/绿色`
};
var Es = {};
Es = {
	alpha: `Alpha`,
	black: `黑`,
	blue: `藍色`,
	"blue purple": `藍紫`,
	brightness: `亮度`,
	brown: `棕`,
	"brown yellow": `棕黃`,
	colorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}`,
	cyan: `青`,
	"cyan blue": `青藍`,
	dark: `暗`,
	gray: `灰`,
	grayish: `偏灰`,
	green: `綠色`,
	"green cyan": `青綠`,
	hue: `色相`,
	light: `淺`,
	lightness: `明亮`,
	magenta: `洋紅`,
	"magenta pink": `淺洋紅`,
	orange: `橙`,
	"orange yellow": `橙黃`,
	pale: `淡`,
	pink: `粉紅`,
	"pink red": `粉紅`,
	purple: `紫`,
	"purple magenta": `紫洋紅`,
	red: `紅色`,
	"red orange": `橙紅`,
	saturation: `飽和度`,
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} \u{900F}\u{660E}`,
	"very dark": `很暗`,
	"very light": `很淺`,
	vibrant: `鮮豔`,
	white: `白`,
	yellow: `黃`,
	"yellow green": `黃綠`
};
var Ds = {};
Ds = {
	"ar-AE": qo,
	"bg-BG": Jo,
	"cs-CZ": Yo,
	"da-DK": Xo,
	"de-DE": Zo,
	"el-GR": Qo,
	"en-US": $o,
	"es-ES": es,
	"et-EE": ts,
	"fi-FI": ns,
	"fr-FR": rs,
	"he-IL": is,
	"hr-HR": as,
	"hu-HU": os,
	"it-IT": ss,
	"ja-JP": cs,
	"ko-KR": ls,
	"lt-LT": us,
	"lv-LV": ds,
	"nb-NO": fs,
	"nl-NL": ps,
	"pl-PL": ms,
	"pt-BR": hs,
	"pt-PT": gs,
	"ro-RO": _s,
	"ru-RU": vs,
	"sk-SK": ys,
	"sl-SI": bs,
	"sr-SP": xs,
	"sv-SE": Ss,
	"tr-TR": Cs,
	"uk-UA": ws,
	"zh-CN": Ts,
	"zh-TW": Es
};
function Os(e) {
	return e && e.__esModule ? e.default : e;
}
var ks = new xe(Os(Ds));
function Z(e) {
	let t = Rs.parse(e) || Bs.parse(e) || Hs.parse(e);
	if (t) return t;
	throw Error(`Invalid color value: ` + e);
}
function As(e) {
	return typeof e == `string` ? Z(e) : e;
}
function js(e) {
	return e === 360 ? e : (e % 360 + 360) % 360;
}
var Ms = .68, Ns = .85, Ps = .55, Fs = .001, Is = [
	[0, `pink`],
	[15, `red`],
	[48, `orange`],
	[94, `yellow`],
	[135, `green`],
	[175, `cyan`],
	[264, `blue`],
	[284, `purple`],
	[320, `magenta`],
	[349, `pink`]
], Ls = class {
	toHexInt() {
		return this.toFormat(`rgb`).toHexInt();
	}
	getChannelValue(e) {
		if (e in this) return this[e];
		throw Error(`Unsupported color channel: ` + e);
	}
	withChannelValue(e, t) {
		if (e in this) {
			let n = this.clone();
			return n[e] = t, n;
		}
		throw Error(`Unsupported color channel: ` + e);
	}
	getChannelName(e, t) {
		return (xe.getGlobalDictionaryForPackage(`@react-stately/color`) || ks).getStringForLocale(e, t);
	}
	getColorSpaceAxes(e) {
		let { xChannel: t, yChannel: n } = e, r = t || this.getColorChannels().find((e) => e !== n), i = n || this.getColorChannels().find((e) => e !== r);
		return {
			xChannel: r,
			yChannel: i,
			zChannel: this.getColorChannels().find((e) => e !== r && e !== i)
		};
	}
	getColorName(e) {
		let [t, n, r] = Us(this), i = xe.getGlobalDictionaryForPackage(`@react-stately/color`) || ks;
		if (t > .999) return i.getStringForLocale(`white`, e);
		if (t < .001) return i.getStringForLocale(`black`, e);
		let a;
		[a, t] = this.getOklchHue(t, n, r, e);
		let o = ``, s = ``;
		n <= .1 && n >= Fs ? s = t >= .7 ? `pale` : `grayish` : n >= .15 && (s = `vibrant`), t < .3 ? o = `very dark` : t < Ps ? o = `dark` : t < .7 || (o = t < .85 ? `light` : `very light`), s &&= i.getStringForLocale(s, e), o &&= i.getStringForLocale(o, e);
		let c = this.getChannelValue(`alpha`), l = new Ce(e, i);
		if (c < 1) {
			let t = new I(e, { style: `percent` }).format(1 - c);
			return l.format(`transparentColorName`, {
				lightness: o,
				chroma: s,
				hue: a,
				percentTransparent: t
			}).replace(/\s+/g, ` `).trim();
		}
		return l.format(`colorName`, {
			lightness: o,
			chroma: s,
			hue: a
		}).replace(/\s+/g, ` `).trim();
	}
	getOklchHue(e, t, n, r) {
		let i = xe.getGlobalDictionaryForPackage(`@react-stately/color`) || ks;
		if (t < Fs) return [i.getStringForLocale(`gray`, r), e];
		for (let t = 0; t < Is.length; t++) {
			let [a, o] = Is[t], [s, c] = Is[t + 1] || [360, `pink`];
			if (n >= a && n < s) return o === `orange` && (e < Ms ? o = `brown` : e = e - Ms + Ps), n > a + (s - a) / 2 && o !== c ? o = `${o} ${c}` : o === `yellow` && e < Ns && (o = `yellow green`), [i.getStringForLocale(o, r).toLocaleLowerCase(r), e];
		}
		throw Error(`Unexpected hue`);
	}
	getHueName(e) {
		let [t, n, r] = Us(this), [i] = this.getOklchHue(t, n, r, e);
		return i;
	}
}, Rs = class e extends Ls {
	constructor(e, t, n, r) {
		super(), this.red = e, this.green = t, this.blue = n, this.alpha = r;
	}
	static parse(t) {
		let n = [];
		if (/^#[\da-f]+$/i.test(t) && [
			4,
			5,
			7,
			9
		].includes(t.length)) {
			let e = (t.length < 6 ? t.replace(/[^#]/gi, `$&$&`) : t).slice(1).split(``);
			for (; e.length > 0;) n.push(parseInt(e.splice(0, 2).join(``), 16));
			n[3] = n[3] === void 0 ? void 0 : n[3] / 255;
		}
		let r = t.match(/^rgba?\((.*)\)$/);
		if (r?.[1]) {
			let e = r[1].split(`,`).map((e) => e.trim());
			if (e.some((e) => e === `` || !Number.isFinite(Number(e)))) return;
			n = e.map((e, t) => b(Number(e), 0, t < 3 ? 255 : 1));
		}
		if (n[0] !== void 0 && n[1] !== void 0 && n[2] !== void 0) return n.length < 3 ? void 0 : new e(n[0], n[1], n[2], n[3] ?? 1);
	}
	toString(e = `css`) {
		switch (e) {
			case `hex`: return `#` + (this.red.toString(16).padStart(2, `0`) + this.green.toString(16).padStart(2, `0`) + this.blue.toString(16).padStart(2, `0`)).toUpperCase();
			case `hexa`: return `#` + (this.red.toString(16).padStart(2, `0`) + this.green.toString(16).padStart(2, `0`) + this.blue.toString(16).padStart(2, `0`) + Math.round(this.alpha * 255).toString(16).padStart(2, `0`)).toUpperCase();
			case `rgb`: return `rgb(${this.red}, ${this.green}, ${this.blue})`;
			case `css`:
			case `rgba`: return `rgba(${this.red}, ${this.green}, ${this.blue}, ${this.alpha})`;
			default: return this.toFormat(e).toString(e);
		}
	}
	toFormat(e) {
		switch (e) {
			case `hex`:
			case `hexa`:
			case `rgb`:
			case `rgba`: return this;
			case `hsb`:
			case `hsba`: return this.toHSB();
			case `hsl`:
			case `hsla`: return this.toHSL();
			default: throw Error(`Unsupported color conversion: rgb -> ` + e);
		}
	}
	toHexInt() {
		return this.red << 16 | this.green << 8 | this.blue;
	}
	toHSB() {
		let e = this.red / 255, t = this.green / 255, n = this.blue / 255, r = Math.min(e, t, n), i = Math.max(e, t, n), a = i - r, o = i === 0 ? 0 : a / i, c = 0;
		if (a !== 0) {
			switch (i) {
				case e:
					c = (t - n) / a + (t < n ? 6 : 0);
					break;
				case t:
					c = (n - e) / a + 2;
					break;
				case n: c = (e - t) / a + 4;
			}
			c /= 6;
		}
		return new Bs(s(c * 360, 2), s(o * 100, 2), s(i * 100, 2), this.alpha);
	}
	toHSL() {
		let e = this.red / 255, t = this.green / 255, n = this.blue / 255, r = Math.min(e, t, n), i = Math.max(e, t, n), a = (i + r) / 2, o = i - r, c, l;
		if (o === 0) c = l = 0;
		else {
			switch (l = o / (a < .5 ? i + r : 2 - i - r), i) {
				case e:
					c = (t - n) / o + (t < n ? 6 : 0);
					break;
				case t:
					c = (n - e) / o + 2;
					break;
				case n:
				default: c = (e - t) / o + 4;
			}
			c /= 6;
		}
		return new Hs(s(c * 360, 2), s(l * 100, 2), s(a * 100, 2), this.alpha);
	}
	clone() {
		return new e(this.red, this.green, this.blue, this.alpha);
	}
	getChannelRange(e) {
		switch (e) {
			case `red`:
			case `green`:
			case `blue`: return {
				minValue: 0,
				maxValue: 255,
				step: 1,
				pageSize: 17
			};
			case `alpha`: return {
				minValue: 0,
				maxValue: 1,
				step: .01,
				pageSize: .1
			};
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	getChannelFormatOptions(e) {
		switch (e) {
			case `red`:
			case `green`:
			case `blue`: return { style: `decimal` };
			case `alpha`: return { style: `percent` };
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	formatChannelValue(e, t) {
		let n = this.getChannelFormatOptions(e), r = this.getChannelValue(e);
		return new I(t, n).format(r);
	}
	getColorSpace() {
		return `rgb`;
	}
	static {
		this.colorChannels = [
			`red`,
			`green`,
			`blue`
		];
	}
	getColorChannels() {
		return e.colorChannels;
	}
}, zs = /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, Bs = class e extends Ls {
	constructor(e, t, n, r) {
		super(), this.hue = e, this.saturation = t, this.brightness = n, this.alpha = r;
	}
	static parse(t) {
		let n;
		if (n = t.match(zs)) {
			let [t, r, i, a] = (n[1] ?? n[2]).split(`,`).map((e) => Number(e.trim().replace(`%`, ``)));
			return new e(js(t), b(r, 0, 100), b(i, 0, 100), b(a ?? 1, 0, 1));
		}
	}
	toString(e = `css`) {
		switch (e) {
			case `css`: return this.toHSL().toString(`css`);
			case `hex`: return this.toRGB().toString(`hex`);
			case `hexa`: return this.toRGB().toString(`hexa`);
			case `hsb`: return `hsb(${this.hue}, ${s(this.saturation, 2)}%, ${s(this.brightness, 2)}%)`;
			case `hsba`: return `hsba(${this.hue}, ${s(this.saturation, 2)}%, ${s(this.brightness, 2)}%, ${this.alpha})`;
			default: return this.toFormat(e).toString(e);
		}
	}
	toFormat(e) {
		switch (e) {
			case `hsb`:
			case `hsba`: return this;
			case `hsl`:
			case `hsla`: return this.toHSL();
			case `rgb`:
			case `rgba`: return this.toRGB();
			default: throw Error(`Unsupported color conversion: hsb -> ` + e);
		}
	}
	toHSL() {
		let e = this.saturation / 100, t = this.brightness / 100, n = t * (1 - e / 2);
		return e = n === 0 || n === 1 ? 0 : (t - n) / Math.min(n, 1 - n), new Hs(s(this.hue, 2), s(e * 100, 2), s(n * 100, 2), this.alpha);
	}
	toRGB() {
		let e = this.hue, t = this.saturation / 100, n = this.brightness / 100, r = (r, i = (r + e / 60) % 6) => n - t * n * Math.max(Math.min(i, 4 - i, 1), 0);
		return new Rs(Math.round(r(5) * 255), Math.round(r(3) * 255), Math.round(r(1) * 255), this.alpha);
	}
	clone() {
		return new e(this.hue, this.saturation, this.brightness, this.alpha);
	}
	getChannelRange(e) {
		switch (e) {
			case `hue`: return {
				minValue: 0,
				maxValue: 360,
				step: 1,
				pageSize: 15
			};
			case `saturation`:
			case `brightness`: return {
				minValue: 0,
				maxValue: 100,
				step: 1,
				pageSize: 10
			};
			case `alpha`: return {
				minValue: 0,
				maxValue: 1,
				step: .01,
				pageSize: .1
			};
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	getChannelFormatOptions(e) {
		switch (e) {
			case `hue`: return {
				style: `unit`,
				unit: `degree`,
				unitDisplay: `narrow`
			};
			case `saturation`:
			case `brightness`:
			case `alpha`: return { style: `percent` };
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	formatChannelValue(e, t) {
		let n = this.getChannelFormatOptions(e), r = this.getChannelValue(e);
		return (e === `saturation` || e === `brightness`) && (r /= 100), new I(t, n).format(r);
	}
	getColorSpace() {
		return `hsb`;
	}
	static {
		this.colorChannels = [
			`hue`,
			`saturation`,
			`brightness`
		];
	}
	getColorChannels() {
		return e.colorChannels;
	}
}, Vs = /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, Hs = class e extends Ls {
	constructor(e, t, n, r) {
		super(), this.hue = e, this.saturation = t, this.lightness = n, this.alpha = r;
	}
	static parse(t) {
		let n;
		if (n = t.match(Vs)) {
			let [t, r, i, a] = (n[1] ?? n[2]).split(`,`).map((e) => Number(e.trim().replace(`%`, ``)));
			return new e(js(t), b(r, 0, 100), b(i, 0, 100), b(a ?? 1, 0, 1));
		}
	}
	toString(e = `css`) {
		switch (e) {
			case `hex`: return this.toRGB().toString(`hex`);
			case `hexa`: return this.toRGB().toString(`hexa`);
			case `hsl`: return `hsl(${this.hue}, ${s(this.saturation, 2)}%, ${s(this.lightness, 2)}%)`;
			case `css`:
			case `hsla`: return `hsla(${this.hue}, ${s(this.saturation, 2)}%, ${s(this.lightness, 2)}%, ${this.alpha})`;
			default: return this.toFormat(e).toString(e);
		}
	}
	toFormat(e) {
		switch (e) {
			case `hsl`:
			case `hsla`: return this;
			case `hsb`:
			case `hsba`: return this.toHSB();
			case `rgb`:
			case `rgba`: return this.toRGB();
			default: throw Error(`Unsupported color conversion: hsl -> ` + e);
		}
	}
	toHSB() {
		let e = this.saturation / 100, t = this.lightness / 100, n = t + e * Math.min(t, 1 - t);
		return e = n === 0 ? 0 : 2 * (1 - t / n), new Bs(s(this.hue, 2), s(e * 100, 2), s(n * 100, 2), this.alpha);
	}
	toRGB() {
		let e = this.hue, t = this.saturation / 100, n = this.lightness / 100, r = t * Math.min(n, 1 - n), i = (t, i = (t + e / 30) % 12) => n - r * Math.max(Math.min(i - 3, 9 - i, 1), -1);
		return new Rs(Math.round(i(0) * 255), Math.round(i(8) * 255), Math.round(i(4) * 255), this.alpha);
	}
	clone() {
		return new e(this.hue, this.saturation, this.lightness, this.alpha);
	}
	getChannelRange(e) {
		switch (e) {
			case `hue`: return {
				minValue: 0,
				maxValue: 360,
				step: 1,
				pageSize: 15
			};
			case `saturation`:
			case `lightness`: return {
				minValue: 0,
				maxValue: 100,
				step: 1,
				pageSize: 10
			};
			case `alpha`: return {
				minValue: 0,
				maxValue: 1,
				step: .01,
				pageSize: .1
			};
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	getChannelFormatOptions(e) {
		switch (e) {
			case `hue`: return {
				style: `unit`,
				unit: `degree`,
				unitDisplay: `narrow`
			};
			case `saturation`:
			case `lightness`:
			case `alpha`: return { style: `percent` };
			default: throw Error(`Unknown color channel: ` + e);
		}
	}
	formatChannelValue(e, t) {
		let n = this.getChannelFormatOptions(e), r = this.getChannelValue(e);
		return (e === `saturation` || e === `lightness`) && (r /= 100), new I(t, n).format(r);
	}
	getColorSpace() {
		return `hsl`;
	}
	static {
		this.colorChannels = [
			`hue`,
			`saturation`,
			`lightness`
		];
	}
	getColorChannels() {
		return e.colorChannels;
	}
};
function Us(e) {
	let t = e.toFormat(`rgb`), n = t.getChannelValue(`red`) / 255, r = t.getChannelValue(`green`) / 255, i = t.getChannelValue(`blue`) / 255;
	[n, r, i] = Gs(n, r, i);
	let [a, o, s] = qs(n, r, i), [c, l, u] = Js(a, o, s);
	return Ws(c, l, u);
}
function Ws(e, t, n) {
	var r = Math.atan2(n, t) * 180 / Math.PI;
	return [
		e,
		Math.sqrt(t ** 2 + n ** 2),
		r >= 0 ? r : r + 360
	];
}
function Gs(e, t, n) {
	return [
		Ks(e),
		Ks(t),
		Ks(n)
	];
}
function Ks(e) {
	let t = e < 0 ? -1 : 1, n = Math.abs(e);
	return n <= .04045 ? e / 12.92 : t * ((n + .055) / 1.055) ** 2.4;
}
function qs(e, t, n) {
	return Ys([
		506752 / 1228815,
		87881 / 245763,
		12673 / 70218,
		87098 / 409605,
		175762 / 245763,
		12673 / 175545,
		7918 / 409605,
		87881 / 737289,
		1001167 / 1053270
	], e, t, n);
}
function Js(e, t, n) {
	let r = [
		.819022437996703,
		.3619062600528904,
		-.1288737815209879,
		.0329836539323885,
		.9292868615863434,
		.0361446663506424,
		.0481771893596242,
		.2642395317527308,
		.6335478284694309
	], i = [
		.210454268309314,
		.7936177747023054,
		-.0040720430116193,
		1.9779985324311684,
		-2.42859224204858,
		.450593709617411,
		.0259040424655478,
		.7827717124575296,
		-.8086757549230774
	], [a, o, s] = Ys(r, e, t, n);
	return Ys(i, Math.cbrt(a), Math.cbrt(o), Math.cbrt(s));
}
function Ys(e, t, n, r) {
	return [
		e[0] * t + e[1] * n + e[2] * r,
		e[3] * t + e[4] * n + e[5] * r,
		e[6] * t + e[7] * n + e[8] * r
	];
}
var Xs = (e) => [
	0,
	60,
	120,
	180,
	240,
	300,
	360
].map((t) => e.withChannelValue(`hue`, t).toString(`css`)).join(`, `), Zs = (e) => `${e.withChannelValue(`saturation`, 0)}, transparent`, Qs = {
	hue: Xs,
	saturation: Zs,
	lightness: () => `black, transparent, white`
}, $s = {
	hue: Xs,
	saturation: Zs,
	brightness: () => `black, transparent`
};
function ec({ direction: e, state: t, zChannel: n, xChannel: r, yChannel: i }) {
	return (0, X.useMemo)(() => {
		let a = e === `rtl` ? `left` : `right`, o = {}, s = t.value.getChannelValue(n);
		switch (t.value.getColorSpace()) {
			case `rgb`: {
				let e = Z(`rgb(0, 0, 0)`);
				o = {
					background: [
						`linear-gradient(to ${a}, ${e.withChannelValue(r, 0)}, ${e.withChannelValue(r, 255)})`,
						`linear-gradient(to top, ${e.withChannelValue(i, 0)}, ${e.withChannelValue(i, 255)})`,
						e.withChannelValue(n, s)
					].join(`,`),
					backgroundBlendMode: `screen`
				};
				break;
			}
			case `hsl`: {
				let e = t.value.getColorChannels(), i = Z(`hsl(0, 100%, 50%)`).withChannelValue(n, s), c = e.filter((e) => e !== n).map((e) => `linear-gradient(to ${e === r ? a : `top`}, ${Qs[e](i)})`).reverse();
				n === `hue` && c.push(i.toString(`css`)), o = { background: c.join(`, `) };
				break;
			}
			case `hsb`: {
				let e = t.value.getColorChannels(), i = Z(`hsb(0, 100%, 100%)`).withChannelValue(n, s), c = e.filter((e) => e !== n).map((e) => `linear-gradient(to ${e === r ? a : `top`}, ${$s[e](i)})`).reverse();
				n === `hue` && c.push(i.toString(`css`)), o = { background: c.join(`, `) };
				break;
			}
		}
		let { x: c, y: l } = t.getThumbPosition();
		e === `rtl` && (c = 1 - c);
		let u = { forcedColorAdjust: `none` };
		return {
			colorAreaStyleProps: { style: {
				position: `relative`,
				touchAction: `none`,
				...u,
				...o
			} },
			thumbStyleProps: { style: {
				position: `absolute`,
				left: `${c * 100}%`,
				top: `${l * 100}%`,
				transform: `translate(-50%, -50%)`,
				touchAction: `none`,
				...u
			} }
		};
	}, [
		e,
		t,
		n,
		r,
		i
	]);
}
function tc(e) {
	return e && e.__esModule ? e.default : e;
}
function nc(e, t) {
	let { isDisabled: r, inputXRef: i, inputYRef: o, containerRef: s, "aria-label": l, xName: u, yName: d, form: f } = e, p = Se(tc(Ko), `@react-aria/color`), { addGlobalListener: h, removeGlobalListener: g } = m(), { direction: _, locale: v } = n(), [y, b] = (0, X.useState)(null), S = (0, X.useCallback)((e = i) => {
		e.current && L(e.current);
	}, [i]);
	Ee(i, t.defaultValue, t.setValue);
	let [C, w] = (0, X.useState)(!1), [E, D] = (0, X.useState)(!1), { xChannel: A, yChannel: j, zChannel: M } = t.channels, N = t.xChannelStep, P = t.yChannelStep, F = (0, X.useRef)(null), I = (e, n, r) => {
		t.setDragging(!0), w(!0), e(), t.setDragging(!1), S(n), b(r);
	}, { keyboardProps: R } = T({
		shortcuts: {
			PageUp: () => I(() => {
				t.incrementY(t.yChannelPageStep);
			}, o, `y`),
			PageDown: () => I(() => {
				t.decrementY(t.yChannelPageStep);
			}, o, `y`),
			Home: () => I(() => {
				_ === `rtl` ? t.incrementX(t.xChannelPageStep) : t.decrementX(t.xChannelPageStep);
			}, i, `x`),
			End: () => I(() => {
				_ === `rtl` ? t.decrementX(t.xChannelPageStep) : t.incrementX(t.xChannelPageStep);
			}, i, `x`)
		},
		allowRepeats: !0
	}), z = {
		onMoveStart() {
			F.current = null, t.setDragging(!0);
		},
		onMove({ deltaX: e, deltaY: n, pointerType: r, shiftKey: i }) {
			let { incrementX: a, decrementX: o, incrementY: c, decrementY: l, xChannelPageStep: u, xChannelStep: d, yChannelPageStep: f, yChannelStep: p, getThumbPosition: m, setColorFromPoint: h } = t;
			F.current ??= m();
			let { width: g, height: v } = s.current?.getBoundingClientRect() || {
				width: 0,
				height: 0
			}, x = e !== 0 || n !== 0;
			if (r === `keyboard`) {
				let t = i && u > d ? u : d, r = i && f > p ? f : p;
				e > 0 && _ === `ltr` || e < 0 && _ === `rtl` ? a(t) : e < 0 && _ === `ltr` || e > 0 && _ === `rtl` ? o(t) : n > 0 ? l(r) : n < 0 && c(r), w(x), y = x && Math.abs(n) > Math.abs(e) ? `y` : `x`, b(y);
			} else F.current.x += (_ === `rtl` ? -1 : 1) * e / g, F.current.y += n / v, h(F.current.x, F.current.y);
		},
		onMoveEnd() {
			ne.current = !1, t.setDragging(!1), S(y === `x` ? i : o);
		}
	}, { moveProps: ee } = De(z), { focusWithinProps: te } = c({ onFocusWithinChange: (e) => {
		e || (w(!1), D(!1));
	} }), V = (0, X.useRef)(void 0), ne = (0, X.useRef)(!1), { moveProps: re } = De({
		onMoveStart() {
			ne.current && z.onMoveStart();
		},
		onMove(e) {
			ne.current && z.onMove(e);
		},
		onMoveEnd() {
			ne.current && z.onMoveEnd();
		}
	}), ie = (e) => {
		t.isDragging || (V.current = e, w(!1), S(), t.setDragging(!0), typeof PointerEvent < `u` ? h(window, `pointerup`, H, !1) : (h(window, `mouseup`, H, !1), h(window, `touchend`, H, !1)));
	}, H = (e) => {
		(e.pointerId ?? e.changedTouches?.[0].identifier) === V.current && (w(!1), S(), t.setDragging(!1), V.current = void 0, ne.current = !1, typeof PointerEvent < `u` ? g(window, `pointerup`, H, !1) : (g(window, `mouseup`, H, !1), g(window, `touchend`, H, !1)));
	}, ae = (e, n, r, i) => {
		let a = e.getBoundingClientRect(), { width: o, height: s } = a, c = (r - a.x) / o, l = (i - a.y) / s;
		_ === `rtl` && (c = 1 - c), c >= 0 && c <= 1 && l >= 0 && l <= 1 && !t.isDragging && V.current === void 0 && (ne.current = !0, w(!1), V.current = n, t.setColorFromPoint(c, l), S(), t.setDragging(!0), typeof PointerEvent < `u` ? h(window, `pointerup`, oe, !1) : (h(window, `mouseup`, oe, !1), h(window, `touchend`, oe, !1)));
	}, oe = (e) => {
		let n = e.pointerId ?? e.changedTouches?.[0].identifier;
		ne.current && n === V.current && (ne.current = !1, w(!1), V.current = void 0, t.setDragging(!1), S(), typeof PointerEvent < `u` ? g(window, `pointerup`, oe, !1) : (g(window, `mouseup`, oe, !1), g(window, `touchend`, oe, !1)));
	}, se = r ? {} : k({ ...typeof PointerEvent < `u` ? { onPointerDown: (e) => {
		e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || ae(e.currentTarget, e.pointerId, e.clientX, e.clientY);
	} } : {
		onMouseDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || ae(e.currentTarget, void 0, e.clientX, e.clientY);
		},
		onTouchStart: (e) => {
			ae(e.currentTarget, e.changedTouches[0].identifier, e.changedTouches[0].clientX, e.changedTouches[0].clientY);
		}
	} }, re), ce = r ? {} : k({ ...typeof PointerEvent < `u` ? { onPointerDown: (e) => {
		e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || ie(e.pointerId);
	} } : {
		onMouseDown: (e) => {
			e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || ie(void 0);
		},
		onTouchStart: (e) => {
			ie(e.changedTouches[0].identifier);
		}
	} }, te, R, ee), { focusProps: le } = O({ onFocus: () => {
		b(`x`);
	} }), { focusProps: ue } = O({ onFocus: () => {
		b(`y`);
	} }), de = (e) => {
		let { target: n } = e;
		D(!0), n === i.current ? t.setXValue(parseFloat(n.value)) : n === o.current && t.setYValue(parseFloat(n.value));
	}, fe = x() || a(), U = t.getDisplayColor(), pe = (0, X.useCallback)((e) => `${E || C ? p.format(`colorNameAndValue`, {
		name: U.getChannelName(e, v),
		value: U.formatChannelValue(e, v)
	}) : [
		p.format(`colorNameAndValue`, {
			name: U.getChannelName(e, v),
			value: U.formatChannelValue(e, v)
		}),
		p.format(`colorNameAndValue`, {
			name: U.getChannelName(e === j ? A : j, v),
			value: U.formatChannelValue(e === j ? A : j, v)
		}),
		p.format(`colorNameAndValue`, {
			name: U.getChannelName(M, v),
			value: U.formatChannelValue(M, v)
		})
	].join(`, `)}, ${U.getColorName(v)}`, [
		v,
		U,
		p,
		E,
		C,
		A,
		j,
		M
	]), W = p.format(`colorPicker`), me = B({
		...e,
		"aria-label": l ? p.format(`colorInputLabel`, {
			label: l,
			channelLabel: W
		}) : W
	}), he = B({
		...e,
		"aria-label": l ? p.format(`colorInputLabel`, {
			label: l,
			channelLabel: W
		}) : W
	}), ge = B({
		...e,
		"aria-label": l ? `${l}, ${W}` : void 0
	}, fe ? W : void 0), _e = p.format(`twoDimensionalSlider`), { visuallyHiddenProps: ve } = Oe({ style: {
		opacity: `0.0001`,
		width: `100%`,
		height: `100%`,
		pointerEvents: `none`
	} }), { colorAreaStyleProps: ye, thumbStyleProps: be } = ec({
		direction: _,
		state: t,
		xChannel: A,
		yChannel: j,
		zChannel: M
	});
	return {
		colorAreaProps: {
			...ge,
			...se,
			...ye,
			role: `group`
		},
		thumbProps: {
			...ce,
			...be,
			role: `presentation`
		},
		xInputProps: {
			...me,
			...ve,
			...le,
			type: `range`,
			min: t.value.getChannelRange(A).minValue,
			max: t.value.getChannelRange(A).maxValue,
			step: N,
			"aria-roledescription": _e,
			"aria-valuetext": pe(A),
			"aria-orientation": `horizontal`,
			"aria-describedby": e[`aria-describedby`],
			"aria-details": e[`aria-details`],
			disabled: r,
			value: t.value.getChannelValue(A),
			name: u,
			form: f,
			tabIndex: fe || !y || y === `x` ? void 0 : -1,
			"aria-hidden": fe || !y || y === `x` || C ? void 0 : `true`,
			onChange: de
		},
		yInputProps: {
			...he,
			...ve,
			...ue,
			type: `range`,
			min: t.value.getChannelRange(j).minValue,
			max: t.value.getChannelRange(j).maxValue,
			step: P,
			"aria-roledescription": _e,
			"aria-valuetext": pe(j),
			"aria-orientation": `vertical`,
			"aria-describedby": e[`aria-describedby`],
			"aria-details": e[`aria-details`],
			disabled: r,
			value: t.value.getChannelValue(j),
			name: d,
			form: f,
			tabIndex: fe || y === `y` ? void 0 : -1,
			"aria-hidden": fe || y === `y` || C ? void 0 : `true`,
			onChange: de
		}
	};
}
var rc = Z(`#ffffff`);
function ic(e) {
	let { value: t, defaultValue: n, colorSpace: r, xChannel: i, yChannel: a, onChange: s, onChangeEnd: c } = e;
	!t && !n && (n = rc), t &&= As(t), n &&= As(n);
	let [l, u] = Ae(t, n, s), [d] = (0, X.useState)(l), f = (0, X.useMemo)(() => r && l ? l.toFormat(r) : l, [l, r]), p = (0, X.useRef)(f), m = (e) => {
		p.current = e, u(e);
	}, h = (0, X.useMemo)(() => f.getColorSpaceAxes({
		xChannel: i,
		yChannel: a
	}), [
		f,
		i,
		a
	]), g = f.getChannelRange(h.xChannel), _ = f.getChannelRange(h.yChannel), { minValue: v, maxValue: y, step: x, pageSize: S } = g, { minValue: C, maxValue: w, step: T, pageSize: E } = _, [D, O] = (0, X.useState)(!1), k = (0, X.useRef)(!1), A = f.getChannelValue(h.xChannel), j = f.getChannelValue(h.yChannel), M = (e) => {
		if (e === A) return;
		let t = f.withChannelValue(h.xChannel, e);
		m(t);
	}, N = (e) => {
		if (e === j) return;
		let t = f.withChannelValue(h.yChannel, e);
		m(t);
	};
	return {
		channels: h,
		xChannelStep: x,
		yChannelStep: T,
		xChannelPageStep: S,
		yChannelPageStep: E,
		value: f,
		defaultValue: t === void 0 ? n : d,
		setValue(e) {
			m(As(e));
		},
		xValue: A,
		setXValue: M,
		yValue: j,
		setYValue: N,
		setColorFromPoint(e, t) {
			let n = v + b(e, 0, 1) * (y - v), r = C + (1 - b(t, 0, 1)) * (w - C), i;
			n !== A && (n = o(n, v, y, x), i = f.withChannelValue(h.xChannel, n)), r !== j && (r = o(r, C, w, T), i = (i || f).withChannelValue(h.yChannel, r)), i && m(i);
		},
		getThumbPosition() {
			return {
				x: (A - v) / (y - v),
				y: 1 - (j - C) / (w - C)
			};
		},
		incrementX(e = 1) {
			M(A + e > y ? y : o(A + e, v, y, x));
		},
		incrementY(e = 1) {
			N(j + e > w ? w : o(j + e, C, w, T));
		},
		decrementX(e = 1) {
			M(o(A - e, v, y, x));
		},
		decrementY(e = 1) {
			N(o(j - e, C, w, T));
		},
		setDragging(e) {
			let t = k.current;
			k.current = e, c && !e && t && c(p.current), O(e);
		},
		isDragging: D,
		getDisplayColor() {
			return f.withChannelValue(`alpha`, 1);
		}
	};
}
var ac = (0, X.createContext)(null), oc = (0, X.createContext)(null), sc = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, ac);
	let n = (0, X.useRef)(null), r = (0, X.useRef)(null), i = ic(e), { colorAreaProps: a, xInputProps: o, yInputProps: s, thumbProps: c } = nc({
		...e,
		inputXRef: n,
		inputYRef: r,
		containerRef: t
	}, i), l = S({
		...e,
		defaultClassName: `react-aria-ColorArea`,
		defaultStyle: a.style,
		values: {
			state: i,
			isDisabled: e.isDisabled || !1
		}
	}), f = u(e, { global: !0 });
	return delete f.id, X.createElement(z.div, {
		ref: t,
		...k(f, a, l),
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0
	}, X.createElement(C, { values: [[oc, i], [lo, {
		state: i,
		thumbProps: c,
		inputXRef: n,
		xInputProps: o,
		inputYRef: r,
		yInputProps: s,
		isDisabled: e.isDisabled
	}]] }, l.children));
});
function cc(e, t, n) {
	let { isDisabled: r, isReadOnly: i, isRequired: a, isWheelDisabled: o, validationBehavior: s = `aria`, onKeyDown: l, onKeyUp: u } = e, { colorValue: d, inputValue: f, increment: p, decrement: m, incrementToMax: h, decrementToMin: g, commit: _, commitValidation: v } = t, y = M(), { spinButtonProps: b } = Re({
		isDisabled: r,
		isReadOnly: i,
		isRequired: a,
		maxValue: 16777215,
		minValue: 0,
		onIncrement: p,
		onIncrementToMax: h,
		onDecrement: m,
		onDecrementToMin: g,
		value: d ? d.toHexInt() : void 0,
		textValue: d ? d.toString(`hex`) : void 0
	}), [x, S] = (0, X.useState)(!1), { focusWithinProps: C } = c({
		isDisabled: r,
		onFocusWithinChange: S
	}), w = (0, X.useCallback)((e) => {
		Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? p() : e.deltaY < 0 && m());
	}, [m, p]);
	Le({
		onScroll: w,
		isDisabled: o || r || i || !x
	}, n);
	let { keyboardProps: E } = T({
		isDisabled: r || i,
		shortcuts: { Enter: () => ((0, Ja.flushSync)(() => {
			_();
		}), v(), { shouldPreventDefault: !1 }) },
		onKeyDown: l,
		onKeyUp: u
	}), D = (e) => {
		t.validate(e) && t.setInputValue(e);
	}, { inputProps: O, ...A } = Be({
		...e,
		id: y,
		value: f,
		defaultValue: `!`,
		validate: void 0,
		[qe]: t,
		type: `text`,
		autoComplete: `off`,
		onChange: D,
		onKeyDown: void 0,
		onKeyUp: void 0
	}, t, n);
	return Ee(n, t.defaultColorValue, t.setColorValue), O = k(E, O, b, C, {
		role: `textbox`,
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuenow": null,
		"aria-valuetext": null,
		autoCorrect: `off`,
		spellCheck: `false`,
		onBlur: _
	}), s === `native` && (O[`aria-required`] = void 0), {
		inputProps: O,
		...A
	};
}
function lc(e, t, r) {
	let { locale: i } = n();
	return Ve({
		...e,
		value: void 0,
		defaultValue: void 0,
		onChange: void 0,
		validate: void 0,
		"aria-label": e[`aria-label`] || (e.label || e[`aria-labelledby`] ? void 0 : t.colorValue.getChannelName(e.channel, i))
	}, t, r);
}
function uc(e) {
	return (0, X.useMemo)(() => {
		if (typeof e == `string`) try {
			return Z(e);
		} catch {
			return;
		}
		return e;
	}, [e]);
}
var dc = Z(`#000000`), fc = Z(`#FFFFFF`), pc = dc.toHexInt(), mc = fc.toHexInt();
function hc(e) {
	let { value: t, defaultValue: n, onChange: r } = e, { step: i } = dc.getChannelRange(`red`), a = uc(n), [o, s] = Ae(uc(t), a, r), [c] = (0, X.useState)(o), [l, u] = (0, X.useState)(() => (t || n) && o ? o.toString(`hex`) : ``), d = We({
		...e,
		value: o
	}), f = (e) => {
		o && e && e.toHexInt() === o.toHexInt() || s(e);
	}, [p, m] = (0, X.useState)(o);
	p !== o && (u(o ? o.toString(`hex`) : ``), m(o));
	let h = (0, X.useMemo)(() => {
		let e;
		try {
			e = Z(l.startsWith(`#`) ? l : `#${l}`);
		} catch {
			e = null;
		}
		return e;
	}, [l]), g = () => {
		if (!l.length) {
			f(null), u(t === void 0 || o === null ? `` : o.toString(`hex`));
			return;
		}
		if (h == null) {
			u(o ? o.toString(`hex`) : ``);
			return;
		}
		f(h);
		let e = ``;
		o && (e = o.toString(`hex`)), u(e), d.commitValidation();
	}, _ = () => {
		let e = gc(h, i);
		e === o && u(e.toString(`hex`)), f(e), d.commitValidation();
	}, v = () => {
		let e = gc(h, -i);
		e === o && u(e.toString(`hex`)), f(e), d.commitValidation();
	}, y = () => f(fc), b = () => f(dc), x = (e) => e === `` || !!e.match(/^#?[0-9a-f]{0,6}$/i)?.[0];
	return {
		...d,
		validate: x,
		colorValue: o,
		defaultColorValue: a ?? c,
		setColorValue: s,
		inputValue: l,
		setInputValue: u,
		commit: g,
		increment: _,
		incrementToMax: y,
		decrement: v,
		decrementToMin: b
	};
}
function gc(e, t) {
	let n = e || dc, r = n.toHexInt(), i = Math.min(Math.max(r + t, pc), mc);
	return i !== r && (n = Z(`#${i.toString(16).padStart(6, `0`).toUpperCase()}`)), n;
}
function _c(e) {
	let { channel: t, colorSpace: n, locale: r } = e, i = uc(e.value), a = uc(e.defaultValue), [o, s] = Ae(i, a ?? null, e.onChange), c = vc(o, n), [l] = (0, X.useState)(o), u = a ?? l, d = vc(u, n), f = c.getChannelValue(t), p = c.getChannelRange(t), m = (0, X.useMemo)(() => c.getChannelFormatOptions(t), [c, t]), h = m.style === `percent` && p.maxValue === 100 ? 100 : 1;
	return {
		...ze({
			locale: r,
			value: o === null ? NaN : f / h,
			defaultValue: u === null ? NaN : d.getChannelValue(t) / h,
			onChange: (e) => {
				s(Number.isNaN(e) ? null : c.withChannelValue(t, e * h));
			},
			minValue: p.minValue / h,
			maxValue: p.maxValue / h,
			step: p.step / h,
			formatOptions: m
		}),
		colorValue: c,
		defaultColorValue: u,
		setColorValue: s
	};
}
function vc(e, t) {
	let n = uc(`#000`);
	return (0, X.useMemo)(() => {
		let r = e || n;
		return t && r ? r.toFormat(t) : r;
	}, [
		n,
		e,
		t
	]);
}
var yc = (0, X.createContext)(null), bc = (0, X.createContext)(null), xc = (0, X.forwardRef)(function(e, t) {
	return [e, t] = d(e, t, yc), e.channel ? X.createElement(Sc, {
		...e,
		channel: e.channel,
		forwardedRef: t
	}) : X.createElement(Cc, {
		...e,
		forwardedRef: t
	});
});
function Sc(e) {
	let { locale: t } = n(), r = _c({
		...e,
		locale: t
	}), i = (0, X.useRef)(null), [a, o] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: s, inputProps: c, descriptionProps: l, errorMessageProps: u, ...d } = lc({
		...p(e),
		label: o,
		validationBehavior: e.validationBehavior ?? `native`
	}, r, i);
	return X.createElement(X.Fragment, null, wc(e, r, e.forwardedRef, c, i, s, a, l, u, d), e.name && X.createElement(`input`, {
		type: `hidden`,
		name: e.name,
		form: e.form,
		value: isNaN(r.numberValue) ? `` : r.numberValue
	}));
}
function Cc(e) {
	let t = hc({
		...e,
		validationBehavior: e.validationBehavior ?? `native`
	}), n = (0, X.useRef)(null), [r, i] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: c, ...l } = cc({
		...p(e),
		label: i,
		validationBehavior: e.validationBehavior ?? `native`
	}, t, n);
	return wc(e, t, e.forwardedRef, o, n, a, r, s, c, l);
}
function wc(e, t, n, r, i, a, o, s, c, l) {
	let d = S({
		...e,
		values: {
			state: t,
			channel: e.channel || `hex`,
			isDisabled: e.isDisabled || !1,
			isInvalid: l.isInvalid || !1,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: `react-aria-ColorField`
	}), f = u(e, { global: !0 });
	return delete f.id, X.createElement(C, { values: [
		[bc, t],
		[Ne, {
			...r,
			ref: i
		}],
		[F, {
			...a,
			ref: o
		}],
		[je, {
			role: `presentation`,
			isInvalid: l.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[Fe, { slots: {
			description: s,
			errorMessage: c
		} }],
		[Te, l]
	] }, X.createElement(z.div, {
		...f,
		...d,
		ref: n,
		slot: e.slot || void 0,
		"data-channel": e.channel || `hex`,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": l.isInvalid || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}));
}
function Tc(e, t) {
	let { trackRef: r, inputRef: i, orientation: a, channel: o, "aria-label": s, name: c, form: l } = e, { locale: u, direction: d } = n();
	e.label || s || e[`aria-labelledby`] || (s = t.value.getChannelName(o, u));
	let { groupProps: f, trackProps: p, labelProps: m, outputProps: h } = Qe({
		...e,
		"aria-label": s
	}, t, r), { inputProps: g, thumbProps: _ } = Xe({
		index: 0,
		orientation: a,
		isDisabled: e.isDisabled,
		name: c,
		form: l,
		trackRef: r,
		inputRef: i
	}, t), v = t.getDisplayColor(), y = () => {
		let e;
		switch (e = a === `vertical` ? `top` : d === `ltr` ? `right` : `left`, o) {
			case `hue`: {
				let t = [
					0,
					60,
					120,
					180,
					240,
					300,
					360
				].map((e) => v.withChannelValue(`hue`, e).toString(`css`)).join(`, `);
				return `linear-gradient(to ${e}, ${t})`;
			}
			case `lightness`: {
				let n = t.getThumbMinValue(0), r = t.getThumbMaxValue(0), i = v.withChannelValue(o, n).toString(`css`), a = v.withChannelValue(o, (r - n) / 2).toString(`css`), s = v.withChannelValue(o, r).toString(`css`);
				return `linear-gradient(to ${e}, ${i}, ${a}, ${s})`;
			}
			case `saturation`:
			case `brightness`:
			case `red`:
			case `green`:
			case `blue`:
			case `alpha`: {
				let n = v.withChannelValue(o, t.getThumbMinValue(0)).toString(`css`), r = v.withChannelValue(o, t.getThumbMaxValue(0)).toString(`css`);
				return `linear-gradient(to ${e}, ${n}, ${r})`;
			}
			default: throw Error(`Unknown color channel: ` + o);
		}
	}, b = { forcedColorAdjust: `none` };
	o === `hue` ? g[`aria-valuetext`] += `, ${v.getHueName(u)}` : o !== `alpha` && (g[`aria-valuetext`] += `, ${v.getColorName(u)}`);
	let { visuallyHiddenProps: x } = Oe({ style: {
		opacity: `0.0001`,
		width: `100%`,
		height: `100%`,
		pointerEvents: `none`
	} });
	return {
		trackProps: {
			...k(f, p),
			style: {
				...p.style,
				...b,
				background: y()
			}
		},
		inputProps: {
			...g,
			style: {
				...g.style,
				...x.style
			}
		},
		thumbProps: {
			..._,
			style: {
				..._.style,
				...b
			}
		},
		labelProps: m,
		outputProps: h
	};
}
function Ec(e) {
	let { channel: t, colorSpace: n, value: r, defaultValue: i, onChange: a, locale: o, ...s } = e;
	if (r == null && i == null) throw Error(`useColorSliderState requires a value or defaultValue`);
	r &&= As(r), i &&= As(i);
	let [c, l] = Ae(r, i, a), u = (0, X.useMemo)(() => n && c ? c.toFormat(n) : c, [c, n]), [d] = (0, X.useState)(c), f = i ?? d, p = (0, X.useMemo)(() => n && f ? f.toFormat(n) : f, [f, n]), m = (0, X.useMemo)(() => new Intl.NumberFormat(), []), h = nt({
		...u.getChannelRange(t),
		...s,
		numberFormatter: m,
		value: u.getChannelValue(t),
		defaultValue: p.getChannelValue(t),
		onChange(e) {
			l(u.withChannelValue(t, e));
		},
		onChangeEnd(n) {
			e.onChangeEnd && e.onChangeEnd(u.withChannelValue(t, n));
		}
	}), { step: g, pageSize: _ } = u.getChannelRange(t);
	return {
		...h,
		value: u,
		setValue(e) {
			l(As(e));
		},
		getDisplayColor() {
			switch (t) {
				case `hue`: return Z(`hsl(${u.getChannelValue(`hue`)}, 100%, 50%)`);
				case `lightness`:
				case `brightness`:
				case `saturation`:
				case `red`:
				case `green`:
				case `blue`: return u.withChannelValue(`alpha`, 1);
				case `alpha`: return u;
				default: throw Error(`Unknown color channel: ` + t);
			}
		},
		getThumbValueLabel() {
			return u.formatChannelValue(t, o);
		},
		getFormattedValue() {
			return u.formatChannelValue(t, o);
		},
		step: g,
		pageSize: _,
		isDragging: h.isThumbDragging(0)
	};
}
var Dc = (0, X.createContext)(null), Oc = (0, X.createContext)(null), kc = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, Dc);
	let { locale: r } = n(), i = Ec({
		...e,
		locale: r
	}), a = X.useRef(null), o = X.useRef(null), [s, c] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { trackProps: l, thumbProps: f, inputProps: p, labelProps: m, outputProps: h } = Tc({
		...e,
		label: c,
		trackRef: a,
		inputRef: o
	}, i), g = S({
		...e,
		values: {
			orientation: i.orientation,
			isDisabled: i.isDisabled,
			state: i
		},
		defaultClassName: `react-aria-ColorSlider`
	}), _ = u(e, { global: !0 });
	return delete _.id, X.createElement(C, { values: [
		[Oc, i],
		[tt, i],
		[et, {
			...l,
			ref: a
		}],
		[Ze, h],
		[F, {
			...m,
			ref: s,
			children: i.value.getChannelName(e.channel, r)
		}],
		[lo, {
			state: i,
			thumbProps: f,
			inputXRef: o,
			xInputProps: p,
			isDisabled: e.isDisabled
		}]
	] }, X.createElement(z.div, {
		..._,
		...g,
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": i.orientation,
		"data-disabled": i.isDisabled || void 0
	}));
});
function Ac(e) {
	return e && e.__esModule ? e.default : e;
}
function jc(e) {
	let { color: t, colorName: r } = e, i = t || `#fff0`, a = (0, X.useMemo)(() => typeof i == `string` ? Z(i) : i, [i]), { locale: o } = n(), s = u(e, { labelable: !0 }), c = Se(Ac(Ko), `@react-aria/color`), l = M(e.id);
	return r ||= a.getChannelValue(`alpha`) === 0 ? c.format(`transparent`) : a.getColorName(o), {
		colorSwatchProps: {
			...s,
			role: `img`,
			"aria-roledescription": c.format(`colorSwatch`),
			"aria-label": [r, e[`aria-label`] || ``].filter(Boolean).join(`, `),
			"aria-labelledby": e[`aria-labelledby`] ? `${l} ${e[`aria-labelledby`]}` : void 0,
			id: l,
			style: {
				backgroundColor: a.toString(`css`),
				forcedColorAdjust: `none`
			}
		},
		color: a || null
	};
}
var Mc = (0, X.createContext)(null), Nc = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, Mc);
	let { colorSwatchProps: n, color: r } = jc(e), i = S({
		...e,
		defaultClassName: `react-aria-ColorSwatch`,
		defaultStyle: n.style,
		values: { color: r }
	}), a = u(e, { global: !0 });
	return X.createElement(z.div, {
		...k(a, n, i),
		slot: e.slot || void 0,
		ref: t
	});
});
function Pc(e) {
	let t = uc(e.value), n = uc(e.defaultValue || `#000000`), [r, i] = Ae(t || void 0, n, e.onChange);
	return {
		color: r,
		setColor(e) {
			e != null && i(e || Z(`#000000`));
		}
	};
}
function Fc(e) {
	return e && e.__esModule ? e.default : e;
}
var Ic = (0, X.createContext)(null), Lc = (0, X.createContext)(null), Rc = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, Ic);
	let n = Pc(e), r = (0, X.useMemo)(() => new Map(), []), i = Se(Fc(it), `react-aria-components`);
	return X.createElement(st, {
		...u(e, { labelable: !0 }),
		ref: t,
		className: e.className || `react-aria-ColorSwatchPicker`,
		style: e.style,
		"aria-label": e[`aria-label`] || (e[`aria-labelledby`] ? void 0 : i.format(`colorSwatchPicker`)),
		layout: e.layout || `grid`,
		selectionMode: `single`,
		selectedKeys: [n.color.toString(`hexa`)],
		onSelectionChange: (e) => {
			e !== `all` && n.setColor(r.get([...e][0]));
		},
		disallowEmptySelection: !0
	}, X.createElement(Lc.Provider, { value: r }, e.children));
}), zc = (0, X.forwardRef)(function(e, t) {
	let r = e.color || `#0000`, i = (0, X.useMemo)(() => typeof r == `string` ? Z(r) : r, [r]), { locale: a } = n(), o = (0, X.useContext)(Lc);
	(0, X.useEffect)(() => {
		let e = i.toString(`hexa`);
		return o.set(e, i), () => {
			o.delete(e);
		};
	}, [i, o]);
	let s = (e) => typeof e == `function` ? (t) => e({
		...t,
		color: i
	}) : e;
	return X.createElement(ot, {
		...e,
		render: e.render,
		ref: t,
		id: i.toString(`hexa`),
		textValue: i.getColorName(a),
		className: s(e.className || `react-aria-ColorSwatchPickerItem`),
		style: s(e.style)
	}, l(s(e.children), (e) => X.createElement(Mc.Provider, { value: { color: i } }, e)));
}), Bc = (0, X.createContext)(null), Vc = (0, X.createContext)(null), Hc = (0, X.createContext)(null);
function Uc(e) {
	let t = D(Vc, e.slot);
	e = k(t, e);
	let n = Pc(e), r = S({
		...e,
		values: { color: n.color }
	});
	return X.createElement(C, { values: [
		[Hc, n],
		[Dc, {
			value: n.color,
			onChange: n.setColor
		}],
		[ac, {
			value: n.color,
			onChange: n.setColor
		}],
		[Bc, {
			value: n.color,
			onChange: n.setColor
		}],
		[yc, {
			value: n.color,
			onChange: n.setColor
		}],
		[Mc, { color: n.color }],
		[Ic, {
			value: n.color,
			onChange: n.setColor
		}]
	] }, r.children);
}
var Wc = [
	`day`,
	`month`,
	`year`
], Gc = {
	hour: 1,
	minute: 2,
	second: 3
};
function Kc(e, t) {
	let { autoComplete: n, isDisabled: r, name: i } = e, { visuallyHiddenProps: a } = Oe({ style: {
		position: `fixed`,
		top: 0,
		left: 0
	} }), o = 60;
	t.granularity === `second` ? o = 1 : t.granularity === `hour` && (o = 3600);
	let s = ``;
	t.value && (s = t.granularity === `day` ? q(t.value).toString() : Or(`timeZone` in t.value ? Mr(t.value) : t.value).toString());
	let c = t.granularity === `day` ? `date` : `datetime-local`, l = [
		`hour`,
		`minute`,
		`second`
	], u = 0;
	return l.includes(t.granularity) && (u = Gc[t.granularity], l = l.slice(0, u)), {
		containerProps: {
			...a,
			"aria-hidden": !0,
			"data-react-aria-prevent-focus": !0,
			"data-a11y-ignore": `aria-hidden-focus`
		},
		inputProps: {
			tabIndex: -1,
			autoComplete: n,
			disabled: r,
			type: c,
			form: ``,
			name: i,
			step: o,
			value: s,
			onChange: (e) => {
				let n = y(e).value.toString();
				if (n) try {
					let e = si(n);
					if (t.granularity === `day` && (e = oi(n)), `setSegment` in t) for (let n in e) Wc.includes(n) && t.setSegment(n, e[n]), l.includes(n) && t.setSegment(n, e[n]);
					t.setValue(e);
				} catch {}
			}
		}
	};
}
function qc(e) {
	let { state: t } = e, { containerProps: n, inputProps: r } = Kc({ ...e }, t);
	return X.createElement(`div`, {
		...n,
		"data-testid": `hidden-dateinput-container`
	}, X.createElement(`input`, r));
}
var Jc = {};
Jc = {
	calendar: `التقويم`,
	day: `يوم`,
	dayPeriod: `ص/م`,
	endDate: `تاريخ الانتهاء`,
	era: `العصر`,
	hour: `الساعات`,
	minute: `الدقائق`,
	month: `الشهر`,
	second: `الثواني`,
	selectedDateDescription: (e) => `\u{62A}\u{627}\u{631}\u{64A}\u{62E} \u{645}\u{62D}\u{62F}\u{62F}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{627}\u{644}\u{645}\u{62F}\u{649} \u{627}\u{644}\u{632}\u{645}\u{646}\u{64A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.startDate} \u{625}\u{644}\u{649} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{627}\u{644}\u{648}\u{642}\u{62A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.time}`,
	startDate: `تاريخ البدء`,
	timeZoneName: `التوقيت`,
	weekday: `اليوم`,
	year: `السنة`
};
var Yc = {};
Yc = {
	calendar: `Календар`,
	day: `ден`,
	dayPeriod: `пр.об./сл.об.`,
	endDate: `Крайна дата`,
	era: `ера`,
	hour: `час`,
	minute: `минута`,
	month: `месец`,
	second: `секунда`,
	selectedDateDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{434}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{43E} \u{432}\u{440}\u{435}\u{43C}\u{435}: ${e.time}`,
	startDate: `Начална дата`,
	timeZoneName: `часова зона`,
	weekday: `ден от седмицата`,
	year: `година`
};
var Xc = {};
Xc = {
	calendar: `Kalendář`,
	day: `den`,
	dayPeriod: `část dne`,
	endDate: `Konečné datum`,
	era: `letopočet`,
	hour: `hodina`,
	minute: `minuta`,
	month: `měsíc`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Vybran\xe9 datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybran\xe9 obdob\xed: ${e.startDate} a\u{17E} ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybran\xfd \u{10D}as: ${e.time}`,
	startDate: `Počáteční datum`,
	timeZoneName: `časové pásmo`,
	weekday: `den v týdnu`,
	year: `rok`
};
var Zc = {};
Zc = {
	calendar: `Kalender`,
	day: `dag`,
	dayPeriod: `AM/PM`,
	endDate: `Slutdato`,
	era: `æra`,
	hour: `time`,
	minute: `minut`,
	month: `måned`,
	second: `sekund`,
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt interval: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tidspunkt: ${e.time}`,
	startDate: `Startdato`,
	timeZoneName: `tidszone`,
	weekday: `ugedag`,
	year: `år`
};
var Qc = {};
Qc = {
	calendar: `Kalender`,
	day: `Tag`,
	dayPeriod: `Tageshälfte`,
	endDate: `Enddatum`,
	era: `Epoche`,
	hour: `Stunde`,
	minute: `Minute`,
	month: `Monat`,
	second: `Sekunde`,
	selectedDateDescription: (e) => `Ausgew\xe4hltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgew\xe4hlter Bereich: ${e.startDate} bis ${e.endDate}`,
	selectedTimeDescription: (e) => `Ausgew\xe4hlte Zeit: ${e.time}`,
	startDate: `Startdatum`,
	timeZoneName: `Zeitzone`,
	weekday: `Wochentag`,
	year: `Jahr`
};
var $c = {};
$c = {
	calendar: `Ημερολόγιο`,
	day: `ημέρα`,
	dayPeriod: `π.μ./μ.μ.`,
	endDate: `Ημερομηνία λήξης`,
	era: `περίοδος`,
	hour: `ώρα`,
	minute: `λεπτό`,
	month: `μήνας`,
	second: `δευτερόλεπτο`,
	selectedDateDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3B7}\u{3BC}\u{3B5}\u{3C1}\u{3BF}\u{3BC}\u{3B7}\u{3BD}\u{3AF}\u{3B1}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3BF} \u{3B5}\u{3CD}\u{3C1}\u{3BF}\u{3C2}: ${e.startDate} \u{3AD}\u{3C9}\u{3C2} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3CE}\u{3C1}\u{3B1}: ${e.time}`,
	startDate: `Ημερομηνία έναρξης`,
	timeZoneName: `ζώνη ώρας`,
	weekday: `καθημερινή`,
	year: `έτος`
};
var el = {};
el = {
	era: `era`,
	year: `year`,
	month: `month`,
	day: `day`,
	hour: `hour`,
	minute: `minute`,
	second: `second`,
	dayPeriod: `AM/PM`,
	calendar: `Calendar`,
	startDate: `Start Date`,
	endDate: `End Date`,
	weekday: `day of the week`,
	timeZoneName: `time zone`,
	selectedDateDescription: (e) => `Selected Date: ${e.date}`,
	selectedRangeDescription: (e) => `Selected Range: ${e.startDate} to ${e.endDate}`,
	selectedTimeDescription: (e) => `Selected Time: ${e.time}`
};
var tl = {};
tl = {
	calendar: `Calendario`,
	day: `día`,
	dayPeriod: `a.\xA0m./p.\xA0m.`,
	endDate: `Fecha final`,
	era: `era`,
	hour: `hora`,
	minute: `minuto`,
	month: `mes`,
	second: `segundo`,
	selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
	selectedRangeDescription: (e) => `Rango seleccionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora seleccionada: ${e.time}`,
	startDate: `Fecha de inicio`,
	timeZoneName: `zona horaria`,
	weekday: `día de la semana`,
	year: `año`
};
var nl = {};
nl = {
	calendar: `Kalender`,
	day: `päev`,
	dayPeriod: `enne/pärast lõunat`,
	endDate: `Lõppkuupäev`,
	era: `ajastu`,
	hour: `tund`,
	minute: `minut`,
	month: `kuu`,
	second: `sekund`,
	selectedDateDescription: (e) => `Valitud kuup\xe4ev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.startDate} kuni ${e.endDate}`,
	selectedTimeDescription: (e) => `Valitud aeg: ${e.time}`,
	startDate: `Alguskuupäev`,
	timeZoneName: `ajavöönd`,
	weekday: `nädalapäev`,
	year: `aasta`
};
var rl = {};
rl = {
	calendar: `Kalenteri`,
	day: `päivä`,
	dayPeriod: `vuorokaudenaika`,
	endDate: `Päättymispäivä`,
	era: `aikakausi`,
	hour: `tunti`,
	minute: `minuutti`,
	month: `kuukausi`,
	second: `sekunti`,
	selectedDateDescription: (e) => `Valittu p\xe4iv\xe4m\xe4\xe4r\xe4: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikav\xe4li: ${e.startDate} \u{2013} ${e.endDate}`,
	selectedTimeDescription: (e) => `Valittu aika: ${e.time}`,
	startDate: `Alkamispäivä`,
	timeZoneName: `aikavyöhyke`,
	weekday: `viikonpäivä`,
	year: `vuosi`
};
var il = {};
il = {
	calendar: `Calendrier`,
	day: `jour`,
	dayPeriod: `cadran`,
	endDate: `Date de fin`,
	era: `ère`,
	hour: `heure`,
	minute: `minute`,
	month: `mois`,
	second: `seconde`,
	selectedDateDescription: (e) => `Date s\xe9lectionn\xe9e\xa0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage s\xe9lectionn\xe9e\xa0: ${e.startDate} au ${e.endDate}`,
	selectedTimeDescription: (e) => `Heure choisie\xa0: ${e.time}`,
	startDate: `Date de début`,
	timeZoneName: `fuseau horaire`,
	weekday: `jour de la semaine`,
	year: `année`
};
var al = {};
al = {
	calendar: `לוח שנה`,
	day: `יום`,
	dayPeriod: `לפנה״צ/אחה״צ`,
	endDate: `תאריך סיום`,
	era: `תקופה`,
	hour: `שעה`,
	minute: `דקה`,
	month: `חודש`,
	second: `שנייה`,
	selectedDateDescription: (e) => `\u{5EA}\u{5D0}\u{5E8}\u{5D9}\u{5DA} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{5D8}\u{5D5}\u{5D5}\u{5D7} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.startDate} \u{5E2}\u{5D3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{5D6}\u{5DE}\u{5DF} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.time}`,
	startDate: `תאריך התחלה`,
	timeZoneName: `אזור זמן`,
	weekday: `יום בשבוע`,
	year: `שנה`
};
var ol = {};
ol = {
	calendar: `Kalendar`,
	day: `dan`,
	dayPeriod: `AM/PM`,
	endDate: `Datum završetka`,
	era: `era`,
	hour: `sat`,
	minute: `minuta`,
	month: `mjesec`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Odabrani raspon: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Odabrano vrijeme: ${e.time}`,
	startDate: `Datum početka`,
	timeZoneName: `vremenska zona`,
	weekday: `dan u tjednu`,
	year: `godina`
};
var sl = {};
sl = {
	calendar: `Naptár`,
	day: `nap`,
	dayPeriod: `napszak`,
	endDate: `Befejező dátum`,
	era: `éra`,
	hour: `óra`,
	minute: `perc`,
	month: `hónap`,
	second: `másodperc`,
	selectedDateDescription: (e) => `Kijel\xf6lt d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijel\xf6lt tartom\xe1ny: ${e.startDate}\u{2013}${e.endDate}`,
	selectedTimeDescription: (e) => `Kijel\xf6lt id\u{151}: ${e.time}`,
	startDate: `Kezdő dátum`,
	timeZoneName: `időzóna`,
	weekday: `hét napja`,
	year: `év`
};
var cl = {};
cl = {
	calendar: `Calendario`,
	day: `giorno`,
	dayPeriod: `AM/PM`,
	endDate: `Data finale`,
	era: `era`,
	hour: `ora`,
	minute: `minuto`,
	month: `mese`,
	second: `secondo`,
	selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
	selectedRangeDescription: (e) => `Intervallo selezionato: da ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selezionata: ${e.time}`,
	startDate: `Data iniziale`,
	timeZoneName: `fuso orario`,
	weekday: `giorno della settimana`,
	year: `anno`
};
var ll = {};
ll = {
	calendar: `カレンダー`,
	day: `日`,
	dayPeriod: `午前/午後`,
	endDate: `終了日`,
	era: `時代`,
	hour: `時`,
	minute: `分`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{65E5}\u{4ED8} : ${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{629E}\u{7BC4}\u{56F2} : ${e.startDate} \u{304B}\u{3089} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{6642}\u{9593} : ${e.time}`,
	startDate: `開始日`,
	timeZoneName: `タイムゾーン`,
	weekday: `曜日`,
	year: `年`
};
var ul = {};
ul = {
	calendar: `달력`,
	day: `일`,
	dayPeriod: `오전/오후`,
	endDate: `종료일`,
	era: `연호`,
	hour: `시`,
	minute: `분`,
	month: `월`,
	second: `초`,
	selectedDateDescription: (e) => `\u{C120}\u{D0DD} \u{C77C}\u{C790}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{C120}\u{D0DD} \u{BC94}\u{C704}: ${e.startDate} ~ ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{C120}\u{D0DD} \u{C2DC}\u{AC04}: ${e.time}`,
	startDate: `시작일`,
	timeZoneName: `시간대`,
	weekday: `요일`,
	year: `년`
};
var dl = {};
dl = {
	calendar: `Kalendorius`,
	day: `diena`,
	dayPeriod: `iki pietų / po pietų`,
	endDate: `Pabaigos data`,
	era: `era`,
	hour: `valanda`,
	minute: `minutė`,
	month: `mėnuo`,
	second: `sekundė`,
	selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
	selectedRangeDescription: (e) => `Pasirinktas intervalas: nuo ${e.startDate} iki ${e.endDate}`,
	selectedTimeDescription: (e) => `Pasirinktas laikas: ${e.time}`,
	startDate: `Pradžios data`,
	timeZoneName: `laiko juosta`,
	weekday: `savaitės diena`,
	year: `metai`
};
var fl = {};
fl = {
	calendar: `Kalendārs`,
	day: `diena`,
	dayPeriod: `priekšpusdienā/pēcpusdienā`,
	endDate: `Beigu datums`,
	era: `ēra`,
	hour: `stundas`,
	minute: `minūtes`,
	month: `mēnesis`,
	second: `sekundes`,
	selectedDateDescription: (e) => `Atlas\u{12B}tais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlas\u{12B}tais diapazons: no ${e.startDate} l\u{12B}dz ${e.endDate}`,
	selectedTimeDescription: (e) => `Atlas\u{12B}tais laiks: ${e.time}`,
	startDate: `Sākuma datums`,
	timeZoneName: `laika josla`,
	weekday: `nedēļas diena`,
	year: `gads`
};
var pl = {};
pl = {
	calendar: `Kalender`,
	day: `dag`,
	dayPeriod: `a.m./p.m.`,
	endDate: `Sluttdato`,
	era: `tidsalder`,
	hour: `time`,
	minute: `minutt`,
	month: `måned`,
	second: `sekund`,
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt omr\xe5de: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tid: ${e.time}`,
	startDate: `Startdato`,
	timeZoneName: `tidssone`,
	weekday: `ukedag`,
	year: `år`
};
var ml = {};
ml = {
	calendar: `Kalender`,
	day: `dag`,
	dayPeriod: `a.m./p.m.`,
	endDate: `Einddatum`,
	era: `tijdperk`,
	hour: `uur`,
	minute: `minuut`,
	month: `maand`,
	second: `seconde`,
	selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
	selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.startDate} tot ${e.endDate}`,
	selectedTimeDescription: (e) => `Geselecteerde tijd: ${e.time}`,
	startDate: `Startdatum`,
	timeZoneName: `tijdzone`,
	weekday: `dag van de week`,
	year: `jaar`
};
var hl = {};
hl = {
	calendar: `Kalendarz`,
	day: `dzień`,
	dayPeriod: `rano / po południu / wieczorem`,
	endDate: `Data końcowa`,
	era: `era`,
	hour: `godzina`,
	minute: `minuta`,
	month: `miesiąc`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
	selectedRangeDescription: (e) => `Wybrany zakres: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Wybrany czas: ${e.time}`,
	startDate: `Data początkowa`,
	timeZoneName: `strefa czasowa`,
	weekday: `dzień tygodnia`,
	year: `rok`
};
var gl = {};
gl = {
	calendar: `Calendário`,
	day: `dia`,
	dayPeriod: `AM/PM`,
	endDate: `Data final`,
	era: `era`,
	hour: `hora`,
	minute: `minuto`,
	month: `mês`,
	second: `segundo`,
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: `Data inicial`,
	timeZoneName: `fuso horário`,
	weekday: `dia da semana`,
	year: `ano`
};
var _l = {};
_l = {
	calendar: `Calendário`,
	day: `dia`,
	dayPeriod: `am/pm`,
	endDate: `Data de Término`,
	era: `era`,
	hour: `hora`,
	minute: `minuto`,
	month: `mês`,
	second: `segundo`,
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: `Data de Início`,
	timeZoneName: `fuso horário`,
	weekday: `dia da semana`,
	year: `ano`
};
var vl = {};
vl = {
	calendar: `Calendar`,
	day: `zi`,
	dayPeriod: `a.m/p.m.`,
	endDate: `Dată final`,
	era: `eră`,
	hour: `oră`,
	minute: `minut`,
	month: `lună`,
	second: `secundă`,
	selectedDateDescription: (e) => `Dat\u{103} selectat\u{103}: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: de la ${e.startDate} p\xe2n\u{103} la ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selectat\u{103}: ${e.time}`,
	startDate: `Dată început`,
	timeZoneName: `fus orar`,
	weekday: `ziua din săptămână`,
	year: `an`
};
var yl = {};
yl = {
	calendar: `Календарь`,
	day: `день`,
	dayPeriod: `AM/PM`,
	endDate: `Дата окончания`,
	era: `эра`,
	hour: `час`,
	minute: `минута`,
	month: `месяц`,
	second: `секунда`,
	selectedDateDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{430}\u{44F} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{44B}\u{439} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: \u{441} ${e.startDate} \u{43F}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{43E}\u{435} \u{432}\u{440}\u{435}\u{43C}\u{44F}: ${e.time}`,
	startDate: `Дата начала`,
	timeZoneName: `часовой пояс`,
	weekday: `день недели`,
	year: `год`
};
var bl = {};
bl = {
	calendar: `Kalendár`,
	day: `deň`,
	dayPeriod: `AM/PM`,
	endDate: `Dátum ukončenia`,
	era: `letopočet`,
	hour: `hodina`,
	minute: `minúta`,
	month: `mesiac`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Vybrat\xfd d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrat\xfd rozsah: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybrat\xfd \u{10D}as: ${e.time}`,
	startDate: `Dátum začatia`,
	timeZoneName: `časové pásmo`,
	weekday: `deň týždňa`,
	year: `rok`
};
var xl = {};
xl = {
	calendar: `Koledar`,
	day: `dan`,
	dayPeriod: `dop/pop`,
	endDate: `Datum konca`,
	era: `doba`,
	hour: `ura`,
	minute: `minuta`,
	month: `mesec`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano obmo\u{10D}je: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izbrani \u{10D}as: ${e.time}`,
	startDate: `Datum začetka`,
	timeZoneName: `časovni pas`,
	weekday: `dan v tednu`,
	year: `leto`
};
var Sl = {};
Sl = {
	calendar: `Kalendar`,
	day: `дан`,
	dayPeriod: `пре подне/по подне`,
	endDate: `Datum završetka`,
	era: `ера`,
	hour: `сат`,
	minute: `минут`,
	month: `месец`,
	second: `секунд`,
	selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izabrani opseg: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izabrano vreme: ${e.time}`,
	startDate: `Datum početka`,
	timeZoneName: `временска зона`,
	weekday: `дан у недељи`,
	year: `година`
};
var Cl = {};
Cl = {
	calendar: `Kalender`,
	day: `dag`,
	dayPeriod: `fm/em`,
	endDate: `Slutdatum`,
	era: `era`,
	hour: `timme`,
	minute: `minut`,
	month: `månad`,
	second: `sekund`,
	selectedDateDescription: (e) => `Valt datum: ${e.date}`,
	selectedRangeDescription: (e) => `Valt intervall: ${e.startDate} till ${e.endDate}`,
	selectedTimeDescription: (e) => `Vald tid: ${e.time}`,
	startDate: `Startdatum`,
	timeZoneName: `tidszon`,
	weekday: `veckodag`,
	year: `år`
};
var wl = {};
wl = {
	calendar: `Takvim`,
	day: `gün`,
	dayPeriod: `ÖÖ/ÖS`,
	endDate: `Bitiş Tarihi`,
	era: `çağ`,
	hour: `saat`,
	minute: `dakika`,
	month: `ay`,
	second: `saniye`,
	selectedDateDescription: (e) => `Se\xe7ilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Se\xe7ilen Aral\u{131}k: ${e.startDate} - ${e.endDate}`,
	selectedTimeDescription: (e) => `Se\xe7ilen Zaman: ${e.time}`,
	startDate: `Başlangıç Tarihi`,
	timeZoneName: `saat dilimi`,
	weekday: `haftanın günü`,
	year: `yıl`
};
var Tl = {};
Tl = {
	calendar: `Календар`,
	day: `день`,
	dayPeriod: `дп/пп`,
	endDate: `Дата завершення`,
	era: `ера`,
	hour: `година`,
	minute: `хвилина`,
	month: `місяць`,
	second: `секунда`,
	selectedDateDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{434}\u{456}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{2014} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{447}\u{430}\u{441}: ${e.time}`,
	startDate: `Дата початку`,
	timeZoneName: `часовий пояс`,
	weekday: `день тижня`,
	year: `рік`
};
var El = {};
El = {
	calendar: `日历`,
	day: `日`,
	dayPeriod: `上午/下午`,
	endDate: `结束日期`,
	era: `纪元`,
	hour: `小时`,
	minute: `分钟`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{8303}\u{56F4}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65F6}\u{95F4}\u{FF1A}${e.time}`,
	startDate: `开始日期`,
	timeZoneName: `时区`,
	weekday: `工作日`,
	year: `年`
};
var Dl = {};
Dl = {
	calendar: `日曆`,
	day: `日`,
	dayPeriod: `上午/下午`,
	endDate: `結束日期`,
	era: `纪元`,
	hour: `小时`,
	minute: `分钟`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{7BC4}\u{570D}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{6642}\u{9593}\u{FF1A}${e.time}`,
	startDate: `開始日期`,
	timeZoneName: `时区`,
	weekday: `工作日`,
	year: `年`
};
var Ol = {};
Ol = {
	"ar-AE": Jc,
	"bg-BG": Yc,
	"cs-CZ": Xc,
	"da-DK": Zc,
	"de-DE": Qc,
	"el-GR": $c,
	"en-US": el,
	"es-ES": tl,
	"et-EE": nl,
	"fi-FI": rl,
	"fr-FR": il,
	"he-IL": al,
	"hr-HR": ol,
	"hu-HU": sl,
	"it-IT": cl,
	"ja-JP": ll,
	"ko-KR": ul,
	"lt-LT": dl,
	"lv-LV": fl,
	"nb-NO": pl,
	"nl-NL": ml,
	"pl-PL": hl,
	"pt-BR": gl,
	"pt-PT": _l,
	"ro-RO": vl,
	"ru-RU": yl,
	"sk-SK": bl,
	"sl-SI": xl,
	"sr-SP": Sl,
	"sv-SE": Cl,
	"tr-TR": wl,
	"uk-UA": Tl,
	"zh-CN": El,
	"zh-TW": Dl
};
function kl(e, t, r) {
	let { direction: i } = n(), a = (0, X.useMemo)(() => Ct(t), [t]), { keyboardProps: o } = T({
		shortcuts: {
			"Alt+ArrowDown": () => {
				if (`setOpen` in e) e.setOpen(!0);
				else return !1;
			},
			"Alt+ArrowUp": () => {
				if (`setOpen` in e) e.setOpen(!0);
				else return !1;
			},
			ArrowLeft: (e) => {
				if (r) return !1;
				if (i === `rtl`) {
					if (t.current) {
						let n = y(e), r = Al(t.current, n.getBoundingClientRect().left, -1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					a.focusPrevious();
					return;
				}
				return !1;
			},
			ArrowRight: (e) => {
				if (r) return !1;
				if (i === `rtl`) {
					if (t.current) {
						let n = y(e), r = Al(t.current, n.getBoundingClientRect().left, 1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					a.focusNext();
					return;
				}
				return !1;
			}
		},
		allowRepeats: !0
	}), s = () => {
		if (!t.current) return;
		let e = window.event ? y(window.event) : null, n = wt(t.current, { tabbable: !0 });
		if (e &&= (n.currentNode = e, n.previousNode()), !e) {
			let t;
			do
				t = n.lastChild(), t && (e = t);
			while (t);
		}
		for (; e?.hasAttribute(`data-placeholder`);) {
			let t = n.previousNode();
			if (t && t.hasAttribute(`data-placeholder`)) e = t;
			else break;
		}
		e && e.focus();
	}, { pressProps: c } = f({
		preventFocusOnPress: !0,
		allowTextSelectionOnPress: !0,
		onPressStart(e) {
			e.pointerType === `mouse` && s();
		},
		onPress(e) {
			(e.pointerType === `touch` || e.pointerType === `pen`) && s();
		}
	});
	return k(c, o);
}
function Al(e, t, n) {
	let r = wt(e, { tabbable: !0 }), i = r.nextNode(), a = null, o = 1 / 0;
	for (; i;) {
		let e = i.getBoundingClientRect().left - t, s = Math.abs(e);
		Math.sign(e) === n && s < o && (a = i, o = s), i = r.nextNode();
	}
	return a;
}
function jl(e) {
	return e && e.__esModule ? e.default : e;
}
var Ml = new WeakMap(), Nl = `__reactAriaDateFieldRole`, Pl = `__reactAriaDateFieldFocusManager`;
function Fl(e, t, n) {
	let { isInvalid: r, validationErrors: i, validationDetails: a } = t.displayValidation, { labelProps: o, fieldProps: s, descriptionProps: l, errorMessageProps: d } = Ke({
		...e,
		labelElementType: `span`,
		isInvalid: r,
		errorMessage: e.errorMessage || i
	}), f = (0, X.useRef)(null), { focusWithinProps: p } = c({
		...e,
		onFocusWithin(n) {
			f.current = t.value, e.onFocus?.(n);
		},
		onBlurWithin: (n) => {
			t.confirmPlaceholder(), t.value !== f.current && t.commitValidation(), e.onBlur?.(n);
		},
		onFocusWithinChange: e.onFocusChange
	}), m = Se(jl(Ol), `@react-aria/datepicker`), h = t.maxGranularity === `hour` ? `selectedTimeDescription` : `selectedDateDescription`, g = t.maxGranularity === `hour` ? `time` : `date`, _ = t.value ? m.format(h, { [g]: t.formatValue({ month: `long` }) }) : ``, v = St(_), y = e.__reactAriaDateFieldRole === `presentation` ? s[`aria-describedby`] : [v[`aria-describedby`], s[`aria-describedby`]].filter(Boolean).join(` `) || void 0, b = e[Pl], x = (0, X.useMemo)(() => b || Ct(n), [b, n]), S = kl(t, n, e[Nl] === `presentation`);
	Ml.set(t, {
		ariaLabel: e[`aria-label`],
		ariaLabelledBy: [o.id, e[`aria-labelledby`]].filter(Boolean).join(` `) || void 0,
		ariaDescribedBy: y,
		focusManager: x
	});
	let C = (0, X.useRef)(e.autoFocus), w;
	w = e.__reactAriaDateFieldRole === `presentation` ? { role: `presentation` } : k(s, {
		role: `group`,
		"aria-disabled": e.isDisabled || void 0,
		"aria-describedby": y
	}), (0, X.useEffect)(() => {
		C.current && x.focusFirst(), C.current = !1;
	}, [x]), Ee(e.inputRef, t.defaultValue, t.setValue), Je({
		...e,
		focus() {
			x.focusFirst();
		}
	}, t, e.inputRef);
	let T = {
		type: `hidden`,
		name: e.name,
		form: e.form,
		value: t.value?.toString() || ``,
		disabled: e.isDisabled
	};
	e.validationBehavior === `native` && (T.type = `text`, T.hidden = !0, T.required = e.isRequired, T.onChange = () => {});
	let E = u(e);
	return {
		labelProps: {
			...o,
			onClick: () => {
				x.focusFirst();
			}
		},
		fieldProps: k(E, w, S, p, {
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp,
			style: { unicodeBidi: `isolate` }
		}),
		inputProps: T,
		descriptionProps: l,
		errorMessageProps: d,
		isInvalid: r,
		validationErrors: i,
		validationDetails: a
	};
}
function Il(e) {
	return e && e.__esModule ? e.default : e;
}
function Ll() {
	let { locale: e } = n(), t = we(Il(Ol), `@react-aria/datepicker`);
	return (0, X.useMemo)(() => {
		try {
			return new Intl.DisplayNames(e, { type: `dateTimeField` });
		} catch {
			return new Rl(e, t);
		}
	}, [e, t]);
}
var Rl = class {
	constructor(e, t) {
		this.locale = e, this.dictionary = t;
	}
	of(e) {
		return this.dictionary.getStringForLocale(e, this.locale);
	}
};
function zl(e, t, r) {
	let a = (0, X.useRef)(``), { locale: o, direction: s } = n(), c = Ll(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: d, focusManager: f } = Ml.get(t), p = e.isPlaceholder ? `` : e.text, m = (0, X.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), h = vt({
		month: `long`,
		timeZone: m.timeZone
	}), _ = vt({
		hour: `numeric`,
		hour12: m.hour12,
		timeZone: m.timeZone
	});
	if (e.type === `month` && !e.isPlaceholder) {
		let e = h.format(t.dateValue);
		p = e === p ? e : `${p} \u{2013} ${e}`;
	} else e.type === `hour` && !e.isPlaceholder && (p = _.format(t.dateValue));
	let { spinButtonProps: v } = Re({
		value: e.value ?? void 0,
		textValue: p,
		minValue: e.minValue,
		maxValue: e.maxValue,
		isDisabled: t.isDisabled,
		isReadOnly: t.isReadOnly || !e.isEditable,
		isRequired: t.isRequired,
		onIncrement: () => {
			a.current = ``, t.increment(e.type);
		},
		onDecrement: () => {
			a.current = ``, t.decrement(e.type);
		},
		onIncrementPage: () => {
			a.current = ``, t.incrementPage(e.type);
		},
		onDecrementPage: () => {
			a.current = ``, t.decrementPage(e.type);
		},
		onIncrementToMax: () => {
			a.current = ``, t.incrementToMax(e.type);
		},
		onDecrementToMin: () => {
			a.current = ``, t.decrementToMin(e.type);
		}
	}), y = (0, X.useMemo)(() => new He(o, { maximumFractionDigits: 0 }), [o]), b = () => {
		if (e.text === e.placeholder && f.focusPrevious(), y.isValidPartialNumber(e.text) && !t.isReadOnly && !e.isPlaceholder) {
			let n = e.text.slice(0, -1), r = y.parse(n);
			n = r === 0 ? `` : n, n.length === 0 || r === 0 ? t.clearSegment(e.type) : t.setSegment(e.type, r), a.current = n;
		} else (e.type === `dayPeriod` || e.type === `era`) && t.clearSegment(e.type);
	}, { keyboardProps: S } = T({
		shortcuts: {
			Backspace: () => {
				b();
			},
			Delete: () => {
				b();
			},
			"Mod+a": () => {}
		},
		allowRepeats: !0
	}), { startsWith: C } = Et({ sensitivity: `base` }), w = vt({
		hour: `numeric`,
		hour12: !0
	}), E = (0, X.useMemo)(() => {
		let e = new Date();
		return e.setHours(0), w.formatToParts(e).find((e) => e.type === `dayPeriod`).value;
	}, [w]), D = (0, X.useMemo)(() => {
		let e = new Date();
		return e.setHours(12), w.formatToParts(e).find((e) => e.type === `dayPeriod`).value;
	}, [w]), O = vt({
		year: `numeric`,
		era: `narrow`,
		timeZone: `UTC`
	}), A = (0, X.useMemo)(() => {
		if (e.type !== `era`) return [];
		let n = J(new Y(1, 1, 1), t.calendar), r = t.calendar.getEras().map((e) => {
			let t = n.set({
				year: 1,
				month: 1,
				day: 1,
				era: e
			}).toDate(`UTC`);
			return {
				era: e,
				formatted: O.formatToParts(t).find((e) => e.type === `era`)?.value ?? e
			};
		}), i = Bl(r.map((e) => e.formatted));
		if (i) for (let e of r) e.formatted = e.formatted.slice(i);
		return r;
	}, [
		O,
		t.calendar,
		e.type
	]), j = (n) => {
		if (t.isDisabled || t.isReadOnly) return;
		let r = a.current + n;
		switch (e.type) {
			case `dayPeriod`:
				if (C(E, n)) t.setSegment(`dayPeriod`, 0);
				else if (C(D, n)) t.setSegment(`dayPeriod`, 1);
				else break;
				f.focusNext();
				break;
			case `era`: {
				let e = A.find((e) => C(e.formatted, n));
				e && (t.setSegment(`era`, e.era), f.focusNext());
				break;
			}
			case `day`:
			case `hour`:
			case `minute`:
			case `second`:
			case `month`:
			case `year`: {
				if (!y.isValidPartialNumber(r)) return;
				let i = y.parse(r), o = i;
				if (e.maxValue !== void 0 && i > e.maxValue && (o = y.parse(n)), isNaN(i)) return;
				t.setSegment(e.type, o), e.maxValue !== void 0 && (Number(i + `0`) > e.maxValue || r.length >= String(e.maxValue).length) ? (a.current = ``, f.focusNext()) : a.current = r;
				break;
			}
		}
	}, N = () => {
		a.current = ``, r.current && xt(r.current, { containingElement: bt(r.current) }), window.getSelection()?.collapse(r.current);
	}, P = (0, X.useRef)(typeof document < `u` ? document : null);
	Tt(P, `selectionchange`, () => {
		let e = window.getSelection();
		e?.anchorNode && i(r.current, e?.anchorNode) && g() === r.current && e.collapse(r.current);
	});
	let F = (0, X.useRef)(``);
	Tt(r, `beforeinput`, (n) => {
		if (r.current) switch (n.preventDefault(), n.inputType) {
			case `deleteContentBackward`:
			case `deleteContentForward`:
				y.isValidPartialNumber(e.text) && !t.isReadOnly && b();
				break;
			case `insertCompositionText`:
				F.current = r.current.textContent, r.current.textContent = r.current.textContent;
				break;
			default: n.data != null && j(n.data);
		}
	}), Tt(r, `input`, (e) => {
		let { inputType: t, data: n } = e;
		t === `insertCompositionText` && (r.current && (r.current.textContent = F.current), n != null && (C(E, n) || C(D, n)) && j(n));
	}), R(() => {
		let e = r.current;
		return () => {
			g() === e && (f.focusPrevious() || f.focusNext());
		};
	}, [r, f]);
	let I = x() || e.type === `timeZoneName` ? {
		role: `textbox`,
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuetext": null,
		"aria-valuenow": null
	} : {};
	e !== (0, X.useMemo)(() => t.segments.find((e) => e.isEditable), [t.segments]) && !t.isInvalid && (d = void 0);
	let L = M(), z = !t.isDisabled && !t.isReadOnly && e.isEditable, ee = e.type === `literal` ? `` : c.of(e.type), te = B({
		"aria-label": `${ee}${l ? `, ${l}` : ``}${u ? `, ` : ``}`,
		"aria-labelledby": u
	});
	if (e.type === `literal`) return { segmentProps: { "aria-hidden": !0 } };
	let V = { caretColor: `transparent` };
	if (s === `rtl`) {
		V.unicodeBidi = `embed`;
		let t = m[e.type];
		(t === `numeric` || t === `2-digit`) && (V.direction = `ltr`);
	}
	return { segmentProps: k(v, te, {
		id: L,
		...I,
		...S,
		"aria-invalid": t.isInvalid ? `true` : void 0,
		"aria-describedby": d,
		"aria-readonly": t.isReadOnly || !e.isEditable ? `true` : void 0,
		"data-placeholder": e.isPlaceholder || void 0,
		contentEditable: z,
		suppressContentEditableWarning: z,
		spellCheck: z ? `false` : void 0,
		autoCorrect: z ? `off` : void 0,
		enterKeyHint: z ? `next` : void 0,
		inputMode: t.isDisabled || e.type === `dayPeriod` || e.type === `era` || !z ? void 0 : `numeric`,
		tabIndex: t.isDisabled ? void 0 : 0,
		onFocus: N,
		style: V,
		onPointerDown(e) {
			e.stopPropagation();
		},
		onMouseDown(e) {
			e.stopPropagation();
		}
	}) };
}
function Bl(e) {
	e.sort();
	let t = e[0], n = e[e.length - 1];
	for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return e;
	return 0;
}
var Vl = {};
Vl = {
	rangeOverflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.maxValue} \u{623}\u{648} \u{642}\u{628}\u{644} \u{630}\u{644}\u{643}.`,
	rangeReversed: `تاريخ البدء يجب أن يكون قبل تاريخ الانتهاء.`,
	rangeUnderflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.minValue} \u{623}\u{648} \u{628}\u{639}\u{62F} \u{630}\u{644}\u{643}.`,
	unavailableDate: `البيانات المحددة غير متاحة.`
};
var Hl = {};
Hl = {
	rangeOverflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.maxValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{440}\u{430}\u{43D}\u{43D}\u{430}.`,
	rangeReversed: `Началната дата трябва да е преди крайната.`,
	rangeUnderflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.minValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{43A}\u{44A}\u{441}\u{43D}\u{43E}.`,
	unavailableDate: `Избраната дата не е налична.`
};
var Ul = {};
Ul = {
	rangeOverflow: (e) => `Hodnota mus\xed b\xfdt ${e.maxValue} nebo d\u{159}\xedv\u{11B}j\u{161}\xed.`,
	rangeReversed: `Datum zahájení musí předcházet datu ukončení.`,
	rangeUnderflow: (e) => `Hodnota mus\xed b\xfdt ${e.minValue} nebo pozd\u{11B}j\u{161}\xed.`,
	unavailableDate: `Vybrané datum není k dispozici.`
};
var Wl = {};
Wl = {
	rangeOverflow: (e) => `V\xe6rdien skal v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: `Startdatoen skal være før slutdatoen.`,
	rangeUnderflow: (e) => `V\xe6rdien skal v\xe6re ${e.minValue} eller nyere.`,
	unavailableDate: `Den valgte dato er ikke tilgængelig.`
};
var Gl = {};
Gl = {
	rangeOverflow: (e) => `Der Wert muss ${e.maxValue} oder fr\xfcher sein.`,
	rangeReversed: `Das Startdatum muss vor dem Enddatum liegen.`,
	rangeUnderflow: (e) => `Der Wert muss ${e.minValue} oder sp\xe4ter sein.`,
	unavailableDate: `Das ausgewählte Datum ist nicht verfügbar.`
};
var Kl = {};
Kl = {
	rangeOverflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.maxValue} \u{3AE} \u{3C0}\u{3B1}\u{3BB}\u{3B1}\u{3B9}\u{3CC}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	rangeReversed: `Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης.`,
	rangeUnderflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.minValue} \u{3AE} \u{3BC}\u{3B5}\u{3C4}\u{3B1}\u{3B3}\u{3B5}\u{3BD}\u{3AD}\u{3C3}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	unavailableDate: `Η επιλεγμένη ημερομηνία δεν είναι διαθέσιμη.`
};
var ql = {};
ql = {
	rangeUnderflow: (e) => `Value must be ${e.minValue} or later.`,
	rangeOverflow: (e) => `Value must be ${e.maxValue} or earlier.`,
	rangeReversed: `Start date must be before end date.`,
	unavailableDate: `Selected date unavailable.`
};
var Jl = {};
Jl = {
	rangeOverflow: (e) => `El valor debe ser ${e.maxValue} o anterior.`,
	rangeReversed: `La fecha de inicio debe ser anterior a la fecha de finalización.`,
	rangeUnderflow: (e) => `El valor debe ser ${e.minValue} o posterior.`,
	unavailableDate: `Fecha seleccionada no disponible.`
};
var Yl = {};
Yl = {
	rangeOverflow: (e) => `V\xe4\xe4rtus peab olema ${e.maxValue} v\xf5i varasem.`,
	rangeReversed: `Alguskuupäev peab olema enne lõppkuupäeva.`,
	rangeUnderflow: (e) => `V\xe4\xe4rtus peab olema ${e.minValue} v\xf5i hilisem.`,
	unavailableDate: `Valitud kuupäev pole saadaval.`
};
var Xl = {};
Xl = {
	rangeOverflow: (e) => `Arvon on oltava ${e.maxValue} tai sit\xe4 aikaisempi.`,
	rangeReversed: `Aloituspäivän on oltava ennen lopetuspäivää.`,
	rangeUnderflow: (e) => `Arvon on oltava ${e.minValue} tai sit\xe4 my\xf6h\xe4isempi.`,
	unavailableDate: `Valittu päivämäärä ei ole käytettävissä.`
};
var Zl = {};
Zl = {
	rangeOverflow: (e) => `La valeur doit \xeatre ${e.maxValue} ou ant\xe9rieure.`,
	rangeReversed: `La date de début doit être antérieure à la date de fin.`,
	rangeUnderflow: (e) => `La valeur doit \xeatre ${e.minValue} ou ult\xe9rieure.`,
	unavailableDate: `La date sélectionnée n’est pas disponible.`
};
var Ql = {};
Ql = {
	rangeOverflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.maxValue} \u{5D0}\u{5D5} \u{5DE}\u{5D5}\u{5E7}\u{5D3}\u{5DD} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	rangeReversed: `תאריך ההתחלה חייב להיות לפני תאריך הסיום.`,
	rangeUnderflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.minValue} \u{5D0}\u{5D5} \u{5DE}\u{5D0}\u{5D5}\u{5D7}\u{5E8} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	unavailableDate: `התאריך הנבחר אינו זמין.`
};
var $l = {};
$l = {
	rangeOverflow: (e) => `Vrijednost mora biti ${e.maxValue} ili ranije.`,
	rangeReversed: `Datum početka mora biti prije datuma završetka.`,
	rangeUnderflow: (e) => `Vrijednost mora biti ${e.minValue} ili kasnije.`,
	unavailableDate: `Odabrani datum nije dostupan.`
};
var eu = {};
eu = {
	rangeOverflow: (e) => `Az \xe9rt\xe9knek ${e.maxValue} vagy kor\xe1bbinak kell lennie.`,
	rangeReversed: `A kezdő dátumnak a befejező dátumnál korábbinak kell lennie.`,
	rangeUnderflow: (e) => `Az \xe9rt\xe9knek ${e.minValue} vagy k\xe9s\u{151}bbinek kell lennie.`,
	unavailableDate: `A kiválasztott dátum nem érhető el.`
};
var tu = {};
tu = {
	rangeOverflow: (e) => `Il valore deve essere ${e.maxValue} o precedente.`,
	rangeReversed: `La data di inizio deve essere antecedente alla data di fine.`,
	rangeUnderflow: (e) => `Il valore deve essere ${e.minValue} o successivo.`,
	unavailableDate: `Data selezionata non disponibile.`
};
var nu = {};
nu = {
	rangeOverflow: (e) => `\u{5024}\u{306F} ${e.maxValue} \u{4EE5}\u{4E0B}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	rangeReversed: `開始日は終了日より前にする必要があります。`,
	rangeUnderflow: (e) => `\u{5024}\u{306F} ${e.minValue} \u{4EE5}\u{4E0A}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	unavailableDate: `選択した日付は使用できません。`
};
var ru = {};
ru = {
	rangeOverflow: (e) => `\u{AC12}\u{C740} ${e.maxValue} \u{C774}\u{C804}\u{C774}\u{C5B4}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	rangeReversed: `시작일은 종료일 이전이어야 합니다.`,
	rangeUnderflow: (e) => `\u{AC12}\u{C740} ${e.minValue} \u{C774}\u{D6C4}\u{C5EC}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	unavailableDate: `선택한 날짜를 사용할 수 없습니다.`
};
var iu = {};
iu = {
	rangeOverflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.maxValue} arba ankstesn\u{117}.`,
	rangeReversed: `Pradžios data turi būti ankstesnė nei pabaigos data.`,
	rangeUnderflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.minValue} arba naujesn\u{117}.`,
	unavailableDate: `Pasirinkta data nepasiekiama.`
};
var au = {};
au = {
	rangeOverflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.maxValue} vai agr\u{101}kai.`,
	rangeReversed: `Sākuma datumam ir jābūt pirms beigu datuma.`,
	rangeUnderflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.minValue} vai v\u{113}l\u{101}kai.`,
	unavailableDate: `Atlasītais datums nav pieejams.`
};
var ou = {};
ou = {
	rangeOverflow: (e) => `Verdien m\xe5 v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: `Startdatoen må være før sluttdatoen.`,
	rangeUnderflow: (e) => `Verdien m\xe5 v\xe6re ${e.minValue} eller senere.`,
	unavailableDate: `Valgt dato utilgjengelig.`
};
var su = {};
su = {
	rangeOverflow: (e) => `Waarde moet ${e.maxValue} of eerder zijn.`,
	rangeReversed: `De startdatum moet voor de einddatum liggen.`,
	rangeUnderflow: (e) => `Waarde moet ${e.minValue} of later zijn.`,
	unavailableDate: `Geselecteerde datum niet beschikbaar.`
};
var cu = {};
cu = {
	rangeOverflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.maxValue} lub wcze\u{15B}niejsz\u{105}.`,
	rangeReversed: `Data rozpoczęcia musi być wcześniejsza niż data zakończenia.`,
	rangeUnderflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.minValue} lub p\xf3\u{17A}niejsz\u{105}.`,
	unavailableDate: `Wybrana data jest niedostępna.`
};
var lu = {};
lu = {
	rangeOverflow: (e) => `O valor deve ser ${e.maxValue} ou anterior.`,
	rangeReversed: `A data inicial deve ser anterior à data final.`,
	rangeUnderflow: (e) => `O valor deve ser ${e.minValue} ou posterior.`,
	unavailableDate: `Data selecionada indisponível.`
};
var uu = {};
uu = {
	rangeOverflow: (e) => `O valor tem de ser ${e.maxValue} ou anterior.`,
	rangeReversed: `A data de início deve ser anterior à data de fim.`,
	rangeUnderflow: (e) => `O valor tem de ser ${e.minValue} ou posterior.`,
	unavailableDate: `Data selecionada indisponível.`
};
var du = {};
du = {
	rangeOverflow: (e) => `Valoarea trebuie s\u{103} fie ${e.maxValue} sau anterioar\u{103}.`,
	rangeReversed: `Data de început trebuie să fie anterioară datei de sfârșit.`,
	rangeUnderflow: (e) => `Valoarea trebuie s\u{103} fie ${e.minValue} sau ulterioar\u{103}.`,
	unavailableDate: `Data selectată nu este disponibilă.`
};
var fu = {};
fu = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{43F}\u{43E}\u{437}\u{436}\u{435} ${e.maxValue}.`,
	rangeReversed: `Дата начала должна предшествовать дате окончания.`,
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{44C}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: `Выбранная дата недоступна.`
};
var pu = {};
pu = {
	rangeOverflow: (e) => `Hodnota mus\xed by\u{165} ${e.maxValue} alebo skor\u{161}ia.`,
	rangeReversed: `Dátum začiatku musí byť skorší ako dátum konca.`,
	rangeUnderflow: (e) => `Hodnota mus\xed by\u{165} ${e.minValue} alebo neskor\u{161}ia.`,
	unavailableDate: `Vybratý dátum je nedostupný.`
};
var mu = {};
mu = {
	rangeOverflow: (e) => `Vrednost mora biti ${e.maxValue} ali starej\u{161}a.`,
	rangeReversed: `Začetni datum mora biti pred končnim datumom.`,
	rangeUnderflow: (e) => `Vrednost mora biti ${e.minValue} ali novej\u{161}a.`,
	unavailableDate: `Izbrani datum ni na voljo.`
};
var hu = {};
hu = {
	rangeOverflow: (e) => `Vrednost mora da bude ${e.maxValue} ili starija.`,
	rangeReversed: `Datum početka mora biti pre datuma završetka.`,
	rangeUnderflow: (e) => `Vrednost mora da bude ${e.minValue} ili novija.`,
	unavailableDate: `Izabrani datum nije dostupan.`
};
var gu = {};
gu = {
	rangeOverflow: (e) => `V\xe4rdet m\xe5ste vara ${e.maxValue} eller tidigare.`,
	rangeReversed: `Startdatumet måste vara före slutdatumet.`,
	rangeUnderflow: (e) => `V\xe4rdet m\xe5ste vara ${e.minValue} eller senare.`,
	unavailableDate: `Det valda datumet är inte tillgängligt.`
};
var _u = {};
_u = {
	rangeOverflow: (e) => `De\u{11F}er, ${e.maxValue} veya \xf6ncesi olmal\u{131}d\u{131}r.`,
	rangeReversed: `Başlangıç tarihi bitiş tarihinden önce olmalıdır.`,
	rangeUnderflow: (e) => `De\u{11F}er, ${e.minValue} veya sonras\u{131} olmal\u{131}d\u{131}r.`,
	unavailableDate: `Seçilen tarih kullanılamıyor.`
};
var vu = {};
vu = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{43F}\u{456}\u{437}\u{43D}\u{456}\u{448}\u{435} ${e.maxValue}.`,
	rangeReversed: `Дата початку має передувати даті завершення.`,
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{456}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: `Вибрана дата недоступна.`
};
var yu = {};
yu = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{65E5}\u{671F}\u{3002}`,
	rangeReversed: `开始日期必须早于结束日期。`,
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{65E5}\u{671F}\u{3002}`,
	unavailableDate: `所选日期不可用。`
};
var bu = {};
bu = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{3002}`,
	rangeReversed: `開始日期必須在結束日期之前。`,
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{3002}`,
	unavailableDate: `所選日期無法使用。`
};
var xu = {};
xu = {
	"ar-AE": Vl,
	"bg-BG": Hl,
	"cs-CZ": Ul,
	"da-DK": Wl,
	"de-DE": Gl,
	"el-GR": Kl,
	"en-US": ql,
	"es-ES": Jl,
	"et-EE": Yl,
	"fi-FI": Xl,
	"fr-FR": Zl,
	"he-IL": Ql,
	"hr-HR": $l,
	"hu-HU": eu,
	"it-IT": tu,
	"ja-JP": nu,
	"ko-KR": ru,
	"lt-LT": iu,
	"lv-LV": au,
	"nb-NO": ou,
	"nl-NL": su,
	"pl-PL": cu,
	"pt-BR": lu,
	"pt-PT": uu,
	"ro-RO": du,
	"ru-RU": fu,
	"sk-SK": pu,
	"sl-SI": mu,
	"sr-SP": hu,
	"sv-SE": gu,
	"tr-TR": _u,
	"uk-UA": vu,
	"zh-CN": yu,
	"zh-TW": bu
};
function Su(e) {
	return e && e.__esModule ? e.default : e;
}
var Cu = new xe(Su(xu));
function wu() {
	let e = typeof navigator < `u` && (navigator.language || navigator.userLanguage) || `en-US`;
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = `en-US`;
	}
	return e;
}
function Tu(e, t, n, r, i) {
	let a = e != null && n != null && e.compare(n) > 0, o = e != null && t != null && e.compare(t) < 0, s = e != null && r?.(e) || !1, c = a || o || s, l = [];
	if (c) {
		let e = wu(), r = xe.getGlobalDictionaryForPackage(`@react-stately/datepicker`) || Cu, c = new Ce(e, r), u = new gt(e, Ou({}, i)), d = u.resolvedOptions().timeZone;
		o && t != null && l.push(c.format(`rangeUnderflow`, { minValue: u.format(t.toDate(d)) })), a && n != null && l.push(c.format(`rangeOverflow`, { maxValue: u.format(n.toDate(d)) })), s && l.push(c.format(`unavailableDate`));
	}
	return {
		isInvalid: c,
		validationErrors: l,
		validationDetails: {
			badInput: s,
			customError: !1,
			patternMismatch: !1,
			rangeOverflow: a,
			rangeUnderflow: o,
			stepMismatch: !1,
			tooLong: !1,
			tooShort: !1,
			typeMismatch: !1,
			valueMissing: !1,
			valid: !c
		}
	};
}
var Eu = {
	year: `numeric`,
	month: `numeric`,
	day: `numeric`,
	hour: `numeric`,
	minute: `2-digit`,
	second: `2-digit`
}, Du = {
	year: `numeric`,
	month: `2-digit`,
	day: `2-digit`,
	hour: `2-digit`,
	minute: `2-digit`,
	second: `2-digit`
};
function Ou(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? Du : Eu,
		...e
	};
	let n = t.granularity || `minute`, r = Object.keys(e), i = r.indexOf(t.maxGranularity ?? `year`);
	i < 0 && (i = 0);
	let a = r.indexOf(n);
	if (a < 0 && (a = 2), i > a) throw Error(`maxGranularity must be greater than granularity`);
	let o = r.slice(i, a + 1).reduce((t, n) => (t[n] = e[n], t), {});
	return t.hourCycle != null && (o.hour12 = t.hourCycle === 12), o.timeZone = t.timeZone || `UTC`, (n === `hour` || n === `minute` || n === `second`) && t.timeZone && !t.hideTimeZone && (o.timeZoneName = `short`), t.showEra && i === 0 && (o.era = `short`), o;
}
function ku(e) {
	return e && `hour` in e ? e : new hi();
}
function Au(e, t) {
	if (e === null) return null;
	if (e) return J(e, t);
}
function ju(e, t, n, r) {
	if (e) return Au(e, n);
	let i = J(Xn(r ?? rr()).set({
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0
	}), n);
	return t === `year` || t === `month` || t === `day` ? q(i) : r ? i : Or(i);
}
function Mu(e, t) {
	let n = e && `timeZone` in e ? e.timeZone : void 0, r = e && `minute` in e ? `minute` : `day`;
	if (e && t && !(t in e)) throw Error(`Invalid granularity ` + t + ` for value ` + e.toString());
	let [i, a] = (0, X.useState)([r, n]);
	e && (i[0] !== r || i[1] !== n) && a([r, n]), t ||= e ? r : i[0];
	let o = e ? n : i[1];
	return [t, o];
}
var Nu = new xe({
	ach: {
		year: `mwaka`,
		month: `dwe`,
		day: `nino`
	},
	af: {
		year: `jjjj`,
		month: `mm`,
		day: `dd`
	},
	am: {
		year: `ዓዓዓዓ`,
		month: `ሚሜ`,
		day: `ቀቀ`
	},
	an: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	ar: {
		year: `سنة`,
		month: `شهر`,
		day: `يوم`
	},
	ast: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	az: {
		year: `iiii`,
		month: `aa`,
		day: `gg`
	},
	be: {
		year: `гггг`,
		month: `мм`,
		day: `дд`
	},
	bg: {
		year: `гггг`,
		month: `мм`,
		day: `дд`
	},
	bn: {
		year: `yyyy`,
		month: `মিমি`,
		day: `dd`
	},
	br: {
		year: `bbbb`,
		month: `mm`,
		day: `dd`
	},
	bs: {
		year: `gggg`,
		month: `mm`,
		day: `dd`
	},
	ca: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	cak: {
		year: `jjjj`,
		month: `ii`,
		day: `q'q'`
	},
	ckb: {
		year: `ساڵ`,
		month: `مانگ`,
		day: `ڕۆژ`
	},
	cs: {
		year: `rrrr`,
		month: `mm`,
		day: `dd`
	},
	cy: {
		year: `bbbb`,
		month: `mm`,
		day: `dd`
	},
	da: {
		year: `åååå`,
		month: `mm`,
		day: `dd`
	},
	de: {
		year: `jjjj`,
		month: `mm`,
		day: `tt`
	},
	dsb: {
		year: `llll`,
		month: `mm`,
		day: `źź`
	},
	el: {
		year: `εεεε`,
		month: `μμ`,
		day: `ηη`
	},
	en: {
		year: `yyyy`,
		month: `mm`,
		day: `dd`
	},
	eo: {
		year: `jjjj`,
		month: `mm`,
		day: `tt`
	},
	es: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	et: {
		year: `aaaa`,
		month: `kk`,
		day: `pp`
	},
	eu: {
		year: `uuuu`,
		month: `hh`,
		day: `ee`
	},
	fa: {
		year: `سال`,
		month: `ماه`,
		day: `روز`
	},
	ff: {
		year: `hhhh`,
		month: `ll`,
		day: `ññ`
	},
	fi: {
		year: `vvvv`,
		month: `kk`,
		day: `pp`
	},
	fr: {
		year: `aaaa`,
		month: `mm`,
		day: `jj`
	},
	fy: {
		year: `jjjj`,
		month: `mm`,
		day: `dd`
	},
	ga: {
		year: `bbbb`,
		month: `mm`,
		day: `ll`
	},
	gd: {
		year: `bbbb`,
		month: `mm`,
		day: `ll`
	},
	gl: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	he: {
		year: `שנה`,
		month: `חודש`,
		day: `יום`
	},
	hr: {
		year: `gggg`,
		month: `mm`,
		day: `dd`
	},
	hsb: {
		year: `llll`,
		month: `mm`,
		day: `dd`
	},
	hu: {
		year: `éééé`,
		month: `hh`,
		day: `nn`
	},
	ia: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	id: {
		year: `tttt`,
		month: `bb`,
		day: `hh`
	},
	is: {
		year: `áááá`,
		month: `mm`,
		day: `dd`
	},
	it: {
		year: `aaaa`,
		month: `mm`,
		day: `gg`
	},
	ja: {
		year: `年`,
		month: `月`,
		day: `日`
	},
	ka: {
		year: `წწწწ`,
		month: `თთ`,
		day: `რრ`
	},
	kk: {
		year: `жжжж`,
		month: `аа`,
		day: `кк`
	},
	kn: {
		year: `ವವವವ`,
		month: `ಮಿಮೀ`,
		day: `ದಿದಿ`
	},
	ko: {
		year: `연도`,
		month: `월`,
		day: `일`
	},
	lb: {
		year: `jjjj`,
		month: `mm`,
		day: `dd`
	},
	lo: {
		year: `ປປປປ`,
		month: `ດດ`,
		day: `ວວ`
	},
	lt: {
		year: `mmmm`,
		month: `mm`,
		day: `dd`
	},
	lv: {
		year: `gggg`,
		month: `mm`,
		day: `dd`
	},
	meh: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	ml: {
		year: `വർഷം`,
		month: `മാസം`,
		day: `തീയതി`
	},
	ms: {
		year: `tttt`,
		month: `mm`,
		day: `hh`
	},
	nb: {
		year: `åååå`,
		month: `mm`,
		day: `dd`
	},
	nl: {
		year: `jjjj`,
		month: `mm`,
		day: `dd`
	},
	nn: {
		year: `åååå`,
		month: `mm`,
		day: `dd`
	},
	no: {
		year: `åååå`,
		month: `mm`,
		day: `dd`
	},
	oc: {
		year: `aaaa`,
		month: `mm`,
		day: `jj`
	},
	pl: {
		year: `rrrr`,
		month: `mm`,
		day: `dd`
	},
	pt: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	rm: {
		year: `oooo`,
		month: `mm`,
		day: `dd`
	},
	ro: {
		year: `aaaa`,
		month: `ll`,
		day: `zz`
	},
	ru: {
		year: `гггг`,
		month: `мм`,
		day: `дд`
	},
	sc: {
		year: `aaaa`,
		month: `mm`,
		day: `dd`
	},
	scn: {
		year: `aaaa`,
		month: `mm`,
		day: `jj`
	},
	sk: {
		year: `rrrr`,
		month: `mm`,
		day: `dd`
	},
	sl: {
		year: `llll`,
		month: `mm`,
		day: `dd`
	},
	sr: {
		year: `гггг`,
		month: `мм`,
		day: `дд`
	},
	"sr-Latn": {
		year: `gggg`,
		month: `mm`,
		day: `dd`
	},
	sv: {
		year: `åååå`,
		month: `mm`,
		day: `dd`
	},
	szl: {
		year: `rrrr`,
		month: `mm`,
		day: `dd`
	},
	tg: {
		year: `сссс`,
		month: `мм`,
		day: `рр`
	},
	th: {
		year: `ปปปป`,
		month: `ดด`,
		day: `วว`
	},
	tr: {
		year: `yyyy`,
		month: `aa`,
		day: `gg`
	},
	uk: {
		year: `рррр`,
		month: `мм`,
		day: `дд`
	},
	"zh-CN": {
		year: `年`,
		month: `月`,
		day: `日`
	},
	"zh-TW": {
		year: `年`,
		month: `月`,
		day: `日`
	}
}, `en`);
function Pu(e, t, n) {
	return e === `era` || e === `dayPeriod` ? t : e === `year` || e === `month` || e === `day` ? Nu.getStringForLocale(e, n) : `––`;
}
var Fu = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = `offset` in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = Lu(this.hour, t);
			this.dayPeriod = e, this.hour = n;
		}
	}
	copy() {
		let t = new e(this.calendar, this.hourCycle);
		return t.era = this.era, t.year = this.year, t.month = this.month, t.day = this.day, t.hour = this.hour, t.dayPeriod = this.dayPeriod, t.minute = this.minute, t.second = this.second, t.millisecond = this.millisecond, t.offset = this.offset, t;
	}
	isComplete(e) {
		return e.every((e) => this[e] != null);
	}
	validate(e, t) {
		return t.every((t) => {
			if ((t === `hour` || t === `dayPeriod`) && `hour` in e) {
				let [t, n] = Lu(e.hour, this.hourCycle);
				return this.dayPeriod === t && this.hour === n;
			}
			return this[t] === e[t];
		});
	}
	isCleared(e) {
		return e.every((e) => this[e] === null);
	}
	set(e, t, n) {
		let r = this.copy();
		return r[e] = t, e === `hour` && r.dayPeriod == null && `hour` in n && (r.dayPeriod = Lu(n.hour, this.hourCycle)[0]), e === `year` && r.era == null && (r.era = n.era), e !== `second` && e !== `literal` && e !== `timeZoneName` && (r.offset = null), r;
	}
	clear(e) {
		let t = this.copy();
		return t[e] = null, e === `year` && (t.era = null), t.offset = null, t;
	}
	cycle(e, t, n, r) {
		let i = this.copy();
		if (i[e] == null && e !== `dayPeriod` && e !== `era`) {
			if (e === `hour` && `hour` in n) {
				let [e, t] = Lu(n.hour, this.hourCycle);
				i.dayPeriod = e, i.hour = t;
			} else i[e] = n[e];
			return e === `year` && i.era == null && (i.era = n.era), i;
		}
		switch (e) {
			case `era`: {
				let e = this.calendar.getEras(), n = e.indexOf(i.era);
				n = Iu(n, t, 0, e.length - 1), i.era = e[n];
				break;
			}
			case `year`: {
				let r = new Y(this.calendar, this.era ?? n.era, this.year ?? n.year, this.month ?? 1, this.day ?? 1);
				r = r.cycle(e, t, { round: e === `year` }), i.era = r.era, i.year = r.year;
				break;
			}
			case `month`:
				i.month = Iu(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case `day`:
				i.day = Iu(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
				break;
			case `hour`: {
				let e = r.some((e) => [
					`year`,
					`month`,
					`day`
				].includes(e));
				if (`timeZone` in n && (!e || i.year != null && i.month != null && i.day != null)) {
					let e = this.toValue(n);
					e = e.cycle(`hour`, t, {
						hourCycle: this.hourCycle === `h12` ? 12 : 24,
						round: !1
					});
					let [r, a] = Lu(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits(`hour`);
					i.hour = Iu(e, t, r.minValue, r.maxValue), i.dayPeriod == null && `hour` in n && (i.dayPeriod = Lu(n.hour, this.hourCycle)[0]);
				}
				break;
			}
			case `dayPeriod`:
				i.dayPeriod = Iu(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case `minute`:
				i.minute = Iu(i.minute ?? 0, t, 0, 59, !0);
				break;
			case `second`: i.second = Iu(i.second ?? 0, t, 0, 59, !0);
		}
		return i;
	}
	toValue(e) {
		if (`hour` in e) {
			let t = this.hour;
			t == null ? (this.hourCycle === `h12` || this.hourCycle === `h11`) && (t = this.dayPeriod === 1 ? 12 : 0) : t = Ru(t, this.dayPeriod ?? 0, this.hourCycle);
			let n = e.set({
				era: this.era ?? e.era,
				year: this.year ?? e.year,
				month: this.month ?? e.month,
				day: this.day ?? e.day,
				hour: t ?? e.hour,
				minute: this.minute ?? e.minute,
				second: this.second ?? e.second,
				millisecond: this.millisecond ?? e.millisecond
			});
			return `offset` in n && this.offset != null && n.offset !== this.offset && (n = n.add({ milliseconds: n.offset - this.offset })), n;
		}
		return e.set({
			era: this.era ?? e.era,
			year: this.year ?? e.year,
			month: this.month ?? e.month,
			day: this.day ?? e.day
		});
	}
	getSegmentLimits(e) {
		switch (e) {
			case `era`: {
				let e = this.calendar.getEras();
				return {
					value: this.era == null ? e.length - 1 : e.indexOf(this.era),
					minValue: 0,
					maxValue: e.length - 1
				};
			}
			case `year`: return {
				value: this.year,
				minValue: 1,
				maxValue: 9999
			};
			case `month`: return {
				value: this.month,
				minValue: 1,
				maxValue: this.calendar.getMaximumMonthsInYear()
			};
			case `day`: return {
				value: this.day,
				minValue: 1,
				maxValue: this.calendar.getMaximumDaysInMonth()
			};
			case `dayPeriod`: return {
				value: this.dayPeriod,
				minValue: 0,
				maxValue: 1
			};
			case `hour`: {
				let e = 0, t = 23;
				return this.hourCycle === `h12` ? (e = 1, t = 12) : this.hourCycle === `h11` && (e = 0, t = 11), {
					value: this.hour,
					minValue: e,
					maxValue: t
				};
			}
			case `minute`: return {
				value: this.minute,
				minValue: 0,
				maxValue: 59
			};
			case `second`: return {
				value: this.second,
				minValue: 0,
				maxValue: 59
			};
		}
	}
};
function Iu(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function Lu(e, t) {
	let n = +(e >= 12);
	switch (t) {
		case `h11`:
			e >= 12 && (e -= 12);
			break;
		case `h12`:
			e === 0 ? e = 12 : e > 12 && (e -= 12);
			break;
		case `h23`:
			n = null;
			break;
		case `h24`: e += 1, n = null;
	}
	return [n, e];
}
function Ru(e, t, n) {
	switch (n) {
		case `h11`:
			t === 1 && (e += 12);
			break;
		case `h12`:
			e === 12 && (e = 0), t === 1 && (e += 12);
			break;
		case `h24`: --e;
	}
	return e;
}
var zu = {
	year: !0,
	month: !0,
	day: !0,
	hour: !0,
	minute: !0,
	second: !0,
	dayPeriod: !0,
	era: !0
}, Bu = {
	year: 5,
	month: 2,
	day: 7,
	hour: 2,
	minute: 15,
	second: 15
}, Vu = {
	dayperiod: `dayPeriod`,
	relatedYear: `year`,
	yearName: `literal`,
	unknown: `literal`
};
function Hu(e) {
	let { locale: t, createCalendar: n, hideTimeZone: r, isDisabled: i = !1, isReadOnly: a = !1, isRequired: o = !1, minValue: s, maxValue: c, isDateUnavailable: l } = e, u = e.value || e.defaultValue || e.placeholderValue || null, [d, f] = Mu(u, e.granularity), p = f || `UTC`;
	if (u && !(d in u)) throw Error(`Invalid granularity ` + d + ` for value ` + u.toString());
	let [m, h] = (0, X.useMemo)(() => {
		let r = new gt(t, {
			dateStyle: `short`,
			timeStyle: `short`,
			hour12: e.hourCycle == null ? void 0 : e.hourCycle === 12
		}).resolvedOptions();
		return [n(r.calendar), r.hourCycle];
	}, [
		t,
		e.hourCycle,
		n
	]), [g, _] = Ae(e.value, e.defaultValue ?? null, e.onChange), [v] = (0, X.useState)(g), y = (0, X.useMemo)(() => Au(g, m) ?? null, [g, m]), [b, x] = (0, X.useState)(() => new Fu(m, h, y)), S = m.identifier === `gregory` && b.era === `BC`, C = (0, X.useMemo)(() => ({
		granularity: d,
		maxGranularity: e.maxGranularity ?? `year`,
		timeZone: f,
		hideTimeZone: r,
		hourCycle: e.hourCycle,
		showEra: S,
		shouldForceLeadingZeros: e.shouldForceLeadingZeros
	}), [
		e.maxGranularity,
		d,
		e.hourCycle,
		e.shouldForceLeadingZeros,
		f,
		r,
		S
	]), w = (0, X.useMemo)(() => Ou({}, C), [C]), T = (0, X.useMemo)(() => new gt(t, w), [t, w]), E = (0, X.useMemo)(() => T.resolvedOptions(), [T]), D = (0, X.useMemo)(() => ju(e.placeholderValue, d, m, f), [
		e.placeholderValue,
		d,
		m,
		f
	]), O = (0, X.useMemo)(() => {
		let t = h === `h11` || h === `h12`, n = [
			`era`,
			`year`,
			`month`,
			`day`,
			`hour`,
			...t ? [`dayPeriod`] : [],
			`minute`,
			`second`
		], r = n.indexOf(e.maxGranularity || `era`), i = n.indexOf(d === `hour` && t ? `dayPeriod` : d);
		return n.slice(r, i + 1);
	}, [
		e.maxGranularity,
		d,
		h
	]), [k, A] = (0, X.useState)(y), [j, M] = (0, X.useState)(m), [N, P] = (0, X.useState)(h);
	y === k && h === N && Kn(m, j) || (b = new Fu(m, h, y), A(y), M(m), P(h), x(b));
	let F = (t) => {
		if (!(e.isDisabled || e.isReadOnly)) {
			if (t == null || t instanceof Fu && t.isCleared(O)) x(new Fu(m, h, y)), _(null);
			else if (!(t instanceof Fu)) t = J(t, u?.calendar || new G()), x(new Fu(m, h, y)), _(t);
			else {
				if (t.isComplete(O)) {
					let e = t.toValue(y ?? D);
					if (t.validate(e, O)) {
						let t = J(e, u?.calendar || new G());
						if (!g || t.compare(g) !== 0) {
							x(new Fu(m, h, y)), _(t);
							return;
						}
					}
				}
				x(t);
			}
		}
	}, I = (0, X.useMemo)(() => b.toValue(y ?? D).toDate(p), [
		b,
		p,
		y,
		D
	]), L = (0, X.useMemo)(() => Uu(I, b, T, E, m, t, d), [
		I,
		T,
		E,
		b,
		m,
		t,
		d
	]), R = (e, t) => {
		F(b.cycle(e, t, D, O));
	}, z = (0, X.useMemo)(() => Tu(g, s, c, l, C), [
		g,
		s,
		c,
		l,
		C
	]), B = We({
		...e,
		value: g,
		builtinValidation: z
	}), ee = B.displayValidation.isInvalid, te = e.validationState || (ee ? `invalid` : null);
	return {
		...B,
		value: y,
		defaultValue: e.defaultValue ?? v,
		dateValue: I,
		calendar: m,
		setValue: F,
		segments: L,
		dateFormatter: T,
		validationState: te,
		isInvalid: ee,
		granularity: d,
		maxGranularity: e.maxGranularity ?? `year`,
		isDisabled: i,
		isReadOnly: a,
		isRequired: o,
		increment(e) {
			R(e, 1);
		},
		decrement(e) {
			R(e, -1);
		},
		incrementPage(e) {
			R(e, Bu[e] || 1);
		},
		decrementPage(e) {
			R(e, -(Bu[e] || 1));
		},
		incrementToMax(e) {
			let t = e === `hour` && h === `h12` ? 11 : b.getSegmentLimits(e).maxValue;
			F(b.set(e, t, D));
		},
		decrementToMin(e) {
			let t = e === `hour` && h === `h12` ? 12 : b.getSegmentLimits(e).minValue;
			F(b.set(e, t, D));
		},
		setSegment(e, t) {
			F(b.set(e, t, D));
		},
		confirmPlaceholder() {
			if (!(e.isDisabled || e.isReadOnly) && b.isComplete(O)) {
				let e = J(b.toValue(y ?? D), u?.calendar || new G());
				g && e.compare(g) === 0 || _(e), x(new Fu(m, h, y));
			}
		},
		clearSegment(e) {
			let t = b;
			e !== `timeZoneName` && e !== `literal` && (t = b.clear(e)), F(t);
		},
		formatValue(e) {
			if (!y) return ``;
			let n = Ou(e, C);
			return new gt(t, n).format(I);
		},
		getDateFormatter(e, t) {
			let n = Ou({}, {
				...C,
				...t
			});
			return new gt(e, n);
		}
	};
}
function Uu(e, t, n, r, i, a, o) {
	let s = [
		`hour`,
		`minute`,
		`second`
	], c = n.formatToParts(e), l = new I(a, { useGrouping: !1 }), u = new I(a, {
		useGrouping: !1,
		minimumIntegerDigits: 2
	});
	for (let e of c) if (e.type === `year` || e.type === `month` || e.type === `day` || e.type === `hour`) {
		let n = t[e.type] ?? 0;
		e.value = r[e.type] === `2-digit` ? u.format(n) : l.format(n);
	}
	let d = [];
	for (let e of c) {
		let n = Vu[e.type] || e.type, r = zu[n];
		n === `era` && i.getEras().length === 1 && (r = !1);
		let c = zu[n] && t[e.type] == null, l = zu[n] ? Pu(n, e.value, a) : null, u = {
			type: n,
			text: c ? l : e.value,
			...t.getSegmentLimits(n),
			isPlaceholder: c,
			placeholder: l,
			isEditable: r
		};
		n === `hour` ? (d.push({
			type: `literal`,
			text: `⁦`,
			isPlaceholder: !1,
			placeholder: ``,
			isEditable: !1
		}), d.push(u), n === o && d.push({
			type: `literal`,
			text: `⁩`,
			isPlaceholder: !1,
			placeholder: ``,
			isEditable: !1
		})) : s.includes(n) && n === o ? (d.push(u), d.push({
			type: `literal`,
			text: `⁩`,
			isPlaceholder: !1,
			placeholder: ``,
			isEditable: !1
		})) : d.push(u);
	}
	return d;
}
var Wu = (0, X.createContext)(null), Gu = (0, X.createContext)(null), Ku = (0, X.createContext)(null), qu = (0, X.forwardRef)(function(e, t) {
	let n = (0, X.useContext)(Gu), r = (0, X.useContext)(Ku);
	return n || r ? X.createElement(Yu, {
		...e,
		ref: t
	}) : X.createElement(Ju, {
		...e,
		ref: t
	});
}), Ju = (0, X.forwardRef)((e, t) => {
	let [r, i] = d({ slot: e.slot }, t, Wu), { locale: a } = n(), o = Hu({
		...r,
		locale: a,
		createCalendar: Ta
	}), s = (0, X.useRef)(null), { fieldProps: c, inputProps: l } = Fl({
		...r,
		inputRef: s
	}, o, i);
	return X.createElement(C, { values: [
		[Gu, o],
		[Ne, {
			...l,
			ref: s
		}],
		[je, {
			...c,
			ref: i,
			isInvalid: o.isInvalid,
			isDisabled: o.isDisabled
		}]
	] }, X.createElement(Yu, e));
}), Yu = (0, X.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, X.useContext)(Gu), a = (0, X.useContext)(Ku), o = i ?? a;
	return X.createElement(X.Fragment, null, X.createElement(Me, {
		...e,
		ref: t,
		slot: e.slot || void 0,
		className: n ?? `react-aria-DateInput`,
		isReadOnly: o.isReadOnly,
		isInvalid: o.isInvalid,
		isDisabled: o.isDisabled
	}, o.segments.map((e, t) => (0, X.cloneElement)(r(e), { key: t }))), X.createElement(Pe, { className: `` }));
}), Xu = (0, X.forwardRef)(function({ segment: e, ...t }, n) {
	let r = (0, X.useContext)(Gu), i = (0, X.useContext)(Ku), a = r ?? i, o = E(n), { segmentProps: s } = zl(e, a, o), { focusProps: c, isFocused: l, isFocusVisible: d } = v(), { hoverProps: f, isHovered: p } = _({
		...t,
		isDisabled: a.isDisabled || e.type === `literal`
	}), m = S({
		...t,
		values: {
			...e,
			isReadOnly: a.isReadOnly,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled,
			isHovered: p,
			isFocused: l,
			isFocusVisible: d
		},
		defaultChildren: e.text,
		defaultClassName: `react-aria-DateSegment`
	});
	return X.createElement(z.span, {
		...k(u(t, { global: !0 }), s, c, f),
		...m,
		style: s.style,
		ref: o,
		"data-placeholder": e.isPlaceholder || void 0,
		"data-invalid": a.isInvalid || void 0,
		"data-readonly": a.isReadOnly || void 0,
		"data-disabled": a.isDisabled || void 0,
		"data-type": e.type,
		"data-hovered": p || void 0,
		"data-focused": l || void 0,
		"data-focus-visible": d || void 0
	});
});
function Zu(e) {
	return e && e.__esModule ? e.default : e;
}
function Qu(e, t, r) {
	let a = M(), o = M(), s = M(), l = Se(Zu(Ol), `@react-aria/datepicker`), { isInvalid: d, validationErrors: f, validationDetails: p } = t.displayValidation, { labelProps: m, fieldProps: h, descriptionProps: g, errorMessageProps: _ } = Ke({
		...e,
		labelElementType: `span`,
		isInvalid: d,
		errorMessage: e.errorMessage || f
	}), v = kl(t, r), y = h[`aria-labelledby`] || h.id, { locale: b } = n(), x = t.formatValue(b, { month: `long` }), S = x ? l.format(`selectedDateDescription`, { date: x }) : ``, C = St(S), w = [C[`aria-describedby`], h[`aria-describedby`]].filter(Boolean).join(` `) || void 0, T = u(e), E = (0, X.useMemo)(() => Ct(r), [r]), D = (0, X.useRef)(!1), { focusWithinProps: O } = c({
		...e,
		isDisabled: t.isOpen,
		onBlurWithin: (t) => {
			let n = document.getElementById(o);
			i(n, t.relatedTarget) || (D.current = !1, e.onBlur?.(t), e.onFocusChange?.(!1));
		},
		onFocusWithin: (t) => {
			D.current || (D.current = !0, e.onFocus?.(t), e.onFocusChange?.(!0));
		}
	});
	return {
		groupProps: k(T, v, h, C, O, {
			role: `group`,
			"aria-disabled": e.isDisabled || null,
			"aria-labelledby": y,
			"aria-describedby": w,
			onKeyDown(n) {
				t.isOpen || e.onKeyDown && e.onKeyDown(n);
			},
			onKeyUp(n) {
				t.isOpen || e.onKeyUp && e.onKeyUp(n);
			}
		}),
		labelProps: {
			...m,
			onClick: () => {
				E.focusFirst();
			}
		},
		fieldProps: {
			...h,
			id: s,
			[Nl]: `presentation`,
			"aria-describedby": w,
			value: t.value,
			defaultValue: t.defaultValue,
			onChange: t.setValue,
			placeholderValue: e.placeholderValue,
			hideTimeZone: e.hideTimeZone,
			hourCycle: e.hourCycle,
			shouldForceLeadingZeros: e.shouldForceLeadingZeros,
			granularity: e.granularity,
			isDisabled: e.isDisabled,
			isReadOnly: e.isReadOnly,
			isRequired: e.isRequired,
			validationBehavior: e.validationBehavior,
			[qe]: t,
			autoFocus: e.autoFocus,
			name: e.name,
			form: e.form
		},
		descriptionProps: g,
		errorMessageProps: _,
		buttonProps: {
			...C,
			id: a,
			"aria-haspopup": `dialog`,
			"aria-label": l.format(`calendar`),
			"aria-labelledby": `${a} ${y}`,
			"aria-describedby": w,
			"aria-expanded": t.isOpen,
			isDisabled: e.isDisabled || e.isReadOnly,
			onPress: () => t.setOpen(!0)
		},
		dialogProps: {
			id: o,
			"aria-labelledby": `${a} ${y}`
		},
		calendarProps: {
			autoFocus: !0,
			value: t.dateValue,
			onChange: t.setDateValue,
			minValue: e.minValue,
			maxValue: e.maxValue,
			isDisabled: e.isDisabled,
			isReadOnly: e.isReadOnly,
			isDateUnavailable: e.isDateUnavailable,
			defaultFocusedValue: t.dateValue ? void 0 : e.placeholderValue,
			isInvalid: t.isInvalid,
			errorMessage: typeof e.errorMessage == `function` ? e.errorMessage(t.displayValidation) : e.errorMessage || t.displayValidation.validationErrors.join(` `),
			firstDayOfWeek: e.firstDayOfWeek,
			pageBehavior: e.pageBehavior
		},
		isInvalid: d,
		validationErrors: f,
		validationDetails: p
	};
}
function $u(e) {
	let t = Dt(e), [n, r] = Ae(e.value, e.defaultValue || null, e.onChange), [i] = (0, X.useState)(n), a = n || e.placeholderValue || null, [o, s] = Mu(a, e.granularity), c = n == null ? null : n.toDate(s ?? `UTC`), l = o === `hour` || o === `minute` || o === `second`, u = e.shouldCloseOnSelect ?? !0, [d, f] = (0, X.useState)(null), [p, m] = (0, X.useState)(null);
	if (n && (d = n, `hour` in n && (p = n)), a && !(o in a)) throw Error(`Invalid granularity ` + o + ` for value ` + a.toString());
	let h = n?.calendar.identifier === `gregory` && n.era === `BC`, g = (0, X.useMemo)(() => ({
		granularity: o,
		timeZone: s,
		hideTimeZone: e.hideTimeZone,
		hourCycle: e.hourCycle,
		shouldForceLeadingZeros: e.shouldForceLeadingZeros,
		showEra: h
	}), [
		o,
		e.hourCycle,
		e.shouldForceLeadingZeros,
		s,
		e.hideTimeZone,
		h
	]), { minValue: _, maxValue: v, isDateUnavailable: y } = e, b = (0, X.useMemo)(() => Tu(n, _, v, y, g), [
		n,
		_,
		v,
		y,
		g
	]), x = We({
		...e,
		value: n,
		builtinValidation: b
	}), S = x.displayValidation.isInvalid, C = e.validationState || (S ? `invalid` : null), w = (e, t) => {
		r(`timeZone` in t ? t.set(q(e)) : Or(e, t)), f(null), m(null), x.commitValidation();
	}, T = (n) => {
		let i = typeof u == `function` ? u() : u;
		l ? p || i ? w(n, p || ku(e.defaultValue || e.placeholderValue)) : f(n) : (r(n), x.commitValidation()), i && t.setOpen(!1);
	}, E = (e) => {
		d && e ? w(d, e) : m(e);
	};
	return {
		...x,
		value: n,
		defaultValue: e.defaultValue ?? i,
		setValue: r,
		dateValue: d,
		timeValue: p,
		setDateValue: T,
		setTimeValue: E,
		granularity: o,
		hasTime: l,
		...t,
		setOpen(r) {
			!r && !n && d && l && w(d, p || ku(e.defaultValue || e.placeholderValue)), t.setOpen(r);
		},
		validationState: C,
		isInvalid: S,
		formatValue(e, t) {
			if (!c) return ``;
			let n = Ou(t, g);
			return new gt(e, n).format(c);
		},
		getDateFormatter(e, t) {
			let n = Ou({}, {
				...g,
				...t
			});
			return new gt(e, n);
		}
	};
}
var ed = (0, X.createContext)(null), td = (0, X.createContext)(null), nd = [
	je,
	ee,
	F,
	Fe
], rd = (0, X.forwardRef)(function(e, t) {
	[e, t] = d(e, t, ed);
	let { validationBehavior: n } = D(Ge) || {}, r = e.validationBehavior ?? n ?? `native`, i = $u({
		...e,
		validationBehavior: r
	}), a = (0, X.useRef)(null), [o, s] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: c, labelProps: l, fieldProps: f, buttonProps: m, dialogProps: h, calendarProps: g, descriptionProps: _, errorMessageProps: y, ...b } = Qu({
		...p(e),
		label: s,
		validationBehavior: r
	}, i, a), { focusProps: x, isFocused: T, isFocusVisible: E } = v({ within: !0 }), O = S({
		...e,
		values: {
			state: i,
			isFocusWithin: T,
			isFocusVisible: E,
			isDisabled: e.isDisabled || !1,
			isInvalid: i.isInvalid,
			isOpen: i.isOpen,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: `react-aria-DatePicker`
	}), A = u(e, { global: !0 });
	return delete A.id, X.createElement(C, { values: [
		[td, i],
		[je, {
			...c,
			ref: a,
			isInvalid: i.isInvalid
		}],
		[Wu, f],
		[ee, {
			...m,
			isPressed: i.isOpen
		}],
		[F, {
			...l,
			ref: o,
			elementType: `span`
		}],
		[Ya, g],
		[lt, i],
		[ct, {
			trigger: `DatePicker`,
			triggerRef: a,
			placement: `bottom start`,
			clearContexts: nd
		}],
		[dt, h],
		[Fe, { slots: {
			description: _,
			errorMessage: y
		} }],
		[Te, b]
	] }, X.createElement(z.div, {
		...k(A, O, x),
		ref: t,
		slot: e.slot || void 0,
		"data-focus-within": T || void 0,
		"data-invalid": i.isInvalid || void 0,
		"data-focus-visible": E || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-open": i.isOpen || void 0
	}), X.createElement(qc, {
		autoComplete: e.autoComplete,
		name: e.name,
		isDisabled: e.isDisabled,
		state: i
	}));
}), Q = N();
function id({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, orientation: o = `vertical`, children: s, className: c, ...l }) {
	return (0, Q.jsxs)(oe, {
		...l,
		className: A(`flex min-w-0 flex-col gap-1.5`, c),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: l.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Q.jsx)(`div`, {
				className: A(`flex gap-x-5 gap-y-1`, o === `horizontal` ? `flex-row flex-wrap` : `flex-col`),
				children: s
			}),
			(0, Q.jsx)(le, {
				description: t,
				status: r
			}),
			(0, Q.jsx)(_e, { children: n })
		]
	});
}
var ad = [`,`], od = (e) => e.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
function sd({ label: e, description: t, errorMessage: n, status: r, value: i, defaultValue: a, onChange: o, placeholder: s, removeLabel: c, separators: l = ad, duplicateMessage: u, maxChips: d, isRequired: f = !1, requiredLabel: p, isDisabled: m = !1, name: h, className: g }) {
	let _ = (0, X.useId)(), v = (0, X.useRef)(null), y = (0, X.useRef)(null), [b, x] = (0, X.useState)(a ?? []), [S, C] = (0, X.useState)(``), [w, T] = (0, X.useState)(null), E = i ?? b, D = (0, X.useMemo)(() => E.map((e) => ({ id: e })), [E]), O = n != null && n !== !1 && n !== ``, k = d !== void 0 && E.length >= d, M = (0, X.useMemo)(() => RegExp(`[${l.map(od).join(``)}\\n]`), [l]), N = (0, X.useCallback)((e) => {
		i === void 0 && x(e), o?.(e);
	}, [i, o]), P = (0, X.useCallback)((e) => {
		let t = [], n = null;
		for (let r of e) {
			let e = r.trim();
			e && (E.includes(e) || t.includes(e) ? n = e : t.push(e));
		}
		if (T(n), t.length === 0) return;
		let r = d === void 0 ? t.length : Math.max(0, d - E.length);
		N([...E, ...t.slice(0, r)]);
	}, [
		E,
		d,
		N
	]), F = (0, X.useCallback)((e) => {
		if (e.key === `Enter` || l.includes(e.key)) S.trim() ? (e.preventDefault(), P([S]), C(``)) : e.key !== `Enter` && e.preventDefault();
		else if (e.key === `Backspace` && S === `` && E.length > 0) {
			let e = y.current?.querySelectorAll(`[role="row"]`);
			e?.item(e.length - 1)?.focus();
		}
	}, [
		S,
		l,
		P,
		E.length
	]), I = (0, X.useCallback)((e) => {
		let t = e.clipboardData.getData(`text`);
		M.test(t) && (e.preventDefault(), P(t.split(M)));
	}, [M, P]), L = (0, X.useCallback)((e) => C(e.currentTarget.value), []), R = (0, X.useCallback)(() => {
		S.trim() && (P([S]), C(``));
	}, [S, P]), z = (0, X.useCallback)((e) => {
		let t = E.filter((t) => !e.has(t));
		N(t), t.length === 0 && v.current?.focus();
	}, [E, N]), B = (0, X.useMemo)(() => w !== null && u ? {
		tone: `warn`,
		message: u(w)
	} : r, [
		w,
		u,
		r
	]), ee = [
		O ? `${_}-error` : null,
		t ? `${_}-description` : null,
		B ? `${_}-status` : null
	].filter(Boolean).join(` `);
	return (0, Q.jsxs)(`div`, {
		className: A(`group/field`, ge, g),
		"data-disabled": m || void 0,
		children: [
			(0, Q.jsxs)(`label`, {
				id: `${_}-label`,
				htmlFor: `${_}-input`,
				className: `w-fit text-caption font-medium text-fg`,
				children: [e, (0, Q.jsx)(W, {
					isRequired: f,
					requiredLabel: p
				})]
			}),
			(0, Q.jsxs)(`div`, {
				ref: y,
				className: A(me, `h-auto! min-h-control-md flex-wrap gap-1 p-1`, O && `border-danger`, m && `cursor-not-allowed border-border bg-sunken text-muted`),
				children: [E.length > 0 ? (0, Q.jsx)(ve, {
					"aria-labelledby": `${_}-label`,
					onRemove: z,
					...m ? { disabledKeys: E } : {},
					className: `max-w-full min-w-0`,
					children: (0, Q.jsx)(ye, {
						items: D,
						className: `flex flex-wrap gap-1`,
						children: (e) => (0, Q.jsxs)(be, {
							id: e.id,
							textValue: e.id,
							className: `inline-flex h-7 max-w-full min-w-0 cursor-default items-center gap-0.5 rounded-full border border-transparent bg-accent-soft pr-0.5 pl-2.5 text-caption font-medium text-accent-text outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:opacity-60 forced-colors:border-[CanvasText]`,
							children: [(0, Q.jsx)(`span`, {
								className: `truncate`,
								children: e.id
							}), (0, Q.jsx)(V, {
								slot: `remove`,
								...c ? { "aria-label": c } : {},
								className: `grid size-6 shrink-0 cursor-default place-items-center rounded-full outline-none data-hovered:bg-accent/15 data-pressed:bg-accent/25 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`,
								children: (0, Q.jsx)(j, {
									name: `action.close`,
									"aria-hidden": `true`,
									className: `size-3.5`
								})
							})]
						})
					})
				}) : null, (0, Q.jsx)(`input`, {
					ref: v,
					id: `${_}-input`,
					value: S,
					disabled: m || k,
					...s === void 0 ? {} : { placeholder: s },
					...ee ? { "aria-describedby": ee } : {},
					...O ? { "aria-invalid": !0 } : {},
					...f ? { "aria-required": !0 } : {},
					onChange: L,
					onKeyDown: F,
					onPaste: I,
					onBlur: R,
					className: A(se, `h-7 min-w-24 px-1.5`)
				})]
			}),
			h ? E.map((e) => (0, Q.jsx)(`input`, {
				type: `hidden`,
				name: h,
				value: e
			}, e)) : null,
			t ? (0, Q.jsx)(`p`, {
				id: `${_}-description`,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null,
			B ? (0, Q.jsx)(`output`, {
				id: `${_}-status`,
				className: `block text-caption`,
				children: (0, Q.jsx)(fe, { status: B })
			}) : null,
			O ? (0, Q.jsxs)(`p`, {
				id: `${_}-error`,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [(0, Q.jsx)(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), (0, Q.jsx)(`span`, {
					className: `min-w-0`,
					children: n
				})]
			}) : null
		]
	});
}
var cd = `size-5 rounded-full border-2 border-surface shadow-md ring-1 ring-fg data-dragging:size-6 data-focus-visible:size-6 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-1 data-focus-visible:outline-focus data-focus-visible:outline-solid forced-color-adjust-none`;
function ld({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, value: o, defaultValue: s, onChange: c, pickerLabel: l, areaLabel: u, hueLabel: d, swatches: f, swatchesLabel: p, container: m, className: g, ..._ }) {
	let v = (0, X.useCallback)((e) => c?.(e.toString(`hex`)), [c]);
	return (0, Q.jsx)(Uc, {
		...o === void 0 ? {} : { value: o },
		...s === void 0 ? {} : { defaultValue: s },
		onChange: v,
		children: (0, Q.jsxs)(xc, {
			..._,
			className: A(ge, g),
			children: [
				(0, Q.jsx)(ue, {
					isRequired: _.isRequired,
					requiredLabel: i,
					optionalLabel: a,
					children: e
				}),
				(0, Q.jsxs)(`div`, {
					className: `flex min-w-0 items-center gap-2`,
					children: [(0, Q.jsxs)(ft, { children: [(0, Q.jsx)(V, {
						"aria-label": l,
						className: `grid size-control-md shrink-0 cursor-default place-items-center rounded-md border border-border-strong bg-input transition-colors data-hovered:border-muted data-pressed:bg-hover data-disabled:cursor-not-allowed data-disabled:opacity-50`,
						children: (0, Q.jsx)(Nc, { className: `size-5 rounded-sm border border-border-strong forced-color-adjust-none` })
					}), (0, Q.jsx)(pt, {
						...m ? { UNSTABLE_portalContainer: m } : {},
						offset: 6,
						className: A(he, `p-3`),
						children: (0, Q.jsxs)(ut, {
							"aria-label": l,
							className: `flex w-56 max-w-full flex-col gap-3 outline-none`,
							children: [
								(0, Q.jsx)(sc, {
									colorSpace: `hsb`,
									xChannel: `saturation`,
									yChannel: `brightness`,
									...u ? { "aria-label": u } : {},
									className: `aspect-square w-full shrink-0 rounded-md border border-border forced-color-adjust-none`,
									children: (0, Q.jsx)(uo, { className: cd })
								}),
								(0, Q.jsxs)(kc, {
									colorSpace: `hsb`,
									channel: `hue`,
									className: `flex flex-col gap-1.5`,
									children: [(0, Q.jsxs)(`div`, {
										className: `flex items-baseline justify-between gap-2 text-caption`,
										children: [(0, Q.jsx)(h, {
											className: `font-medium text-fg`,
											children: d
										}), (0, Q.jsx)(Ye, { className: `text-muted tabular-nums` })]
									}), (0, Q.jsx)($e, {
										className: `h-6 w-full rounded-md border border-border forced-color-adjust-none`,
										children: (0, Q.jsx)(uo, { className: A(cd, `top-1/2`) })
									})]
								}),
								f && f.length > 0 ? (0, Q.jsx)(Rc, {
									"aria-label": p,
									className: `flex flex-wrap gap-1.5`,
									children: f.map((e) => (0, Q.jsx)(zc, {
										color: e,
										className: A(`relative size-7 cursor-default rounded-md p-0.5 data-selected:ring-2 data-selected:ring-fg data-selected:ring-offset-1 data-selected:ring-offset-surface`, U),
										children: (0, Q.jsx)(Nc, { className: `size-full rounded-sm border border-border forced-color-adjust-none` })
									}, e))
								}) : null
							]
						})
					})] }), (0, Q.jsx)(Pe, { className: A(de, `font-mono uppercase`) })]
				}),
				(0, Q.jsx)(le, {
					description: t,
					status: r
				}),
				(0, Q.jsx)(_e, { children: n })
			]
		})
	});
}
function ud({ calendarLabel: e }) {
	return (0, Q.jsxs)(Me, {
		className: `group/date flex h-control-md w-full min-w-0 items-center rounded-md border border-border-strong bg-input pl-2.5 text-fg transition-colors data-hovered:border-muted data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`,
		children: [(0, Q.jsx)(qu, {
			className: `flex min-w-0 flex-1 items-center overflow-x-auto text-base whitespace-nowrap tabular-nums sm:text-body`,
			children: (e) => (0, Q.jsx)(Xu, {
				segment: e,
				className: `inline-flex min-h-6 min-w-6 items-center justify-center rounded-sm px-px caret-transparent outline-none data-[type=literal]:min-w-0 data-focused:bg-accent data-focused:text-accent-fg data-placeholder:text-muted data-[type=literal]:px-0 data-[type=literal]:text-muted forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText]`
			})
		}), (0, Q.jsx)(V, {
			...e ? { "aria-label": e } : {},
			className: A(ce, `mr-1 size-7`),
			children: (0, Q.jsx)(j, {
				name: `time.calendar`,
				"aria-hidden": `true`,
				className: `size-4`
			})
		})]
	});
}
var dd = `grid size-9 cursor-default place-items-center rounded-md text-body text-fg tabular-nums outline-none data-hovered:bg-hover data-pressed:bg-selected data-outside-month:hidden data-today:font-semibold data-today:underline data-today:underline-offset-4 data-selected:bg-accent data-selected:text-accent-fg data-unavailable:text-muted data-unavailable:line-through data-disabled:text-muted data-disabled:opacity-60 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-1 data-focus-visible:outline-focus data-focus-visible:outline-solid forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText]`;
function fd({ previousMonthLabel: e, nextMonthLabel: t, container: n }) {
	return (0, Q.jsx)(pt, {
		...n ? { UNSTABLE_portalContainer: n } : {},
		offset: 6,
		className: A(he, `p-3`),
		children: (0, Q.jsx)(ut, {
			className: `outline-none`,
			children: (0, Q.jsxs)($a, {
				className: `w-fit`,
				children: [(0, Q.jsxs)(`header`, {
					className: `mb-2 flex items-center gap-1`,
					children: [
						(0, Q.jsx)(V, {
							slot: `previous`,
							...e ? { "aria-label": e } : {},
							className: A(ce, `size-8`),
							children: (0, Q.jsx)(j, {
								name: `chevron.left`,
								"aria-hidden": `true`,
								className: `size-4 rtl:rotate-180`
							})
						}),
						(0, Q.jsx)(mt, { className: `flex-1 text-center text-body font-semibold` }),
						(0, Q.jsx)(V, {
							slot: `next`,
							...t ? { "aria-label": t } : {},
							className: A(ce, `size-8`),
							children: (0, Q.jsx)(j, {
								name: `chevron.right`,
								"aria-hidden": `true`,
								className: `size-4 rtl:rotate-180`
							})
						})
					]
				}), (0, Q.jsxs)(to, {
					className: `border-separate border-spacing-0.5`,
					children: [(0, Q.jsx)(ro, { children: (e) => (0, Q.jsx)(ao, {
						className: `size-9 text-caption font-medium text-muted`,
						children: e
					}) }), (0, Q.jsx)(so, { children: (e) => (0, Q.jsx)(co, {
						date: e,
						className: dd
					}) })]
				})]
			})
		})
	});
}
function pd({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, calendarLabel: o, previousMonthLabel: s, nextMonthLabel: c, container: l, className: u, ...d }) {
	return (0, Q.jsxs)(rd, {
		granularity: `day`,
		...d,
		className: A(ge, u),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: d.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Q.jsx)(ud, { calendarLabel: o }),
			(0, Q.jsx)(le, {
				description: t,
				status: r
			}),
			(0, Q.jsx)(_e, { children: n }),
			(0, Q.jsx)(fd, {
				previousMonthLabel: s,
				nextMonthLabel: c,
				container: l
			})
		]
	});
}
function md({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, calendarLabel: o, previousMonthLabel: s, nextMonthLabel: c, container: l, className: u, ...d }) {
	return (0, Q.jsxs)(rd, {
		granularity: `minute`,
		shouldCloseOnSelect: !1,
		...d,
		className: A(ge, u),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: d.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Q.jsx)(ud, { calendarLabel: o }),
			(0, Q.jsx)(le, {
				description: t,
				status: r
			}),
			(0, Q.jsx)(_e, { children: n }),
			(0, Q.jsx)(fd, {
				previousMonthLabel: s,
				nextMonthLabel: c,
				container: l
			})
		]
	});
}
function hd({ label: e, description: t, errorMessage: n, status: r, isRequired: i = !1, requiredLabel: a, optionalLabel: o, labelAside: s, controlId: c, className: l, children: u, ...d }) {
	let f = (0, X.useId)(), p = c ?? `${f}-control`, m = `${f}-description`, h = `${f}-status`, g = `${f}-error`, _ = n != null && n !== !1 && n !== ``, v = [
		_ ? g : null,
		t ? m : null,
		r ? h : null
	].filter(Boolean).join(` `), y = {
		id: p,
		...v ? { "aria-describedby": v } : {},
		..._ ? { "aria-invalid": !0 } : {},
		...i ? { "aria-required": !0 } : {}
	};
	return (0, Q.jsxs)(`div`, {
		...d,
		"data-invalid": _ || void 0,
		className: A(ge, l),
		children: [
			(0, Q.jsxs)(`div`, {
				className: `flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`,
				children: [(0, Q.jsxs)(`label`, {
					htmlFor: p,
					className: `text-caption font-medium text-fg`,
					children: [(0, Q.jsx)(`span`, { children: e }), (0, Q.jsx)(W, {
						isRequired: i,
						requiredLabel: a,
						optionalLabel: o
					})]
				}), s ? (0, Q.jsx)(`span`, {
					className: `text-caption text-muted`,
					children: s
				}) : null]
			}),
			u(y),
			t ? (0, Q.jsx)(`p`, {
				id: m,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null,
			r ? (0, Q.jsx)(`output`, {
				id: h,
				className: `block text-caption`,
				children: (0, Q.jsx)(fe, { status: r })
			}) : null,
			_ ? (0, Q.jsxs)(`p`, {
				id: g,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [(0, Q.jsx)(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), (0, Q.jsx)(`span`, {
					className: `min-w-0`,
					children: n
				})]
			}) : null
		]
	});
}
function gd(e, t) {
	if (!t || t.length === 0) return !0;
	let n = e.name.toLowerCase();
	return t.some((t) => {
		let r = t.trim().toLowerCase();
		return r.startsWith(`.`) ? n.endsWith(r) : r.endsWith(`/*`) ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
	});
}
var _d = () => `copy`;
function vd({ label: e, buttonLabel: t, dropLabel: r, removeLabel: i, description: a, errorMessage: o, status: s, acceptedFileTypes: c, allowsMultiple: l = !1, maxFileSize: u, rejectedMessage: d, formatCount: f, files: p, defaultFiles: m, onChange: h, isRequired: g = !1, requiredLabel: _, isDisabled: v = !1, className: y }) {
	let b = (0, X.useId)(), { locale: x } = n(), [S, C] = (0, X.useState)(m ?? []), [w, T] = (0, X.useState)([]), E = p ?? S, D = o != null && o !== !1 && o !== ``, O = (0, X.useMemo)(() => ({
		kb: new Intl.NumberFormat(x, {
			style: `unit`,
			unit: `kilobyte`,
			maximumFractionDigits: 0
		}),
		mb: new Intl.NumberFormat(x, {
			style: `unit`,
			unit: `megabyte`,
			maximumFractionDigits: 1
		})
	}), [x]), k = (e) => e >= 1e6 ? O.mb.format(e / 1e6) : O.kb.format(Math.max(1, Math.round(e / 1e3))), M = (0, X.useCallback)((e) => {
		p === void 0 && C(e), h?.(e);
	}, [p, h]), N = (0, X.useCallback)((e) => {
		let t = e.filter((e) => gd(e, c) && (u === void 0 || e.size <= u));
		T(e.filter((e) => !t.includes(e))), t.length !== 0 && M(l ? [...E, ...t] : t.slice(0, 1));
	}, [
		c,
		u,
		l,
		E,
		M
	]), P = (0, X.useCallback)((e) => N(e ? Array.from(e) : []), [N]), F = (0, X.useCallback)(async (e) => {
		let t = await Promise.all(e.items.filter(At).map((e) => e.getFile()));
		N(t);
	}, [N]), I = (0, X.useCallback)((e) => {
		M(E.filter((t, n) => n !== e));
	}, [E, M]), L = [D ? `${b}-error` : null, a ? `${b}-description` : null].filter(Boolean).join(` `) || void 0, R = (0, X.useMemo)(() => w.length > 0 && d ? {
		tone: `warn`,
		message: d(w)
	} : s, [
		w,
		d,
		s
	]);
	return (0, Q.jsxs)(`fieldset`, {
		className: A(`m-0 flex min-w-0 flex-col gap-1.5 border-0 p-0`, y),
		children: [
			(0, Q.jsxs)(`legend`, {
				className: `mb-1.5 p-0 text-caption font-medium text-fg`,
				children: [e, (0, Q.jsx)(W, {
					isRequired: g,
					requiredLabel: _
				})]
			}),
			(0, Q.jsxs)(Ot, {
				"aria-label": r,
				isDisabled: v,
				getDropOperation: _d,
				onDrop: F,
				className: A(`flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border-strong bg-sunken px-4 py-5 text-center transition-colors sm:flex-row sm:gap-3`, `data-hovered:border-muted data-drop-target:border-solid data-drop-target:border-accent data-drop-target:bg-accent-soft data-disabled:cursor-not-allowed data-disabled:opacity-60`, D && `border-danger`, U),
				children: [
					(0, Q.jsx)(j, {
						name: `action.upload`,
						"aria-hidden": `true`,
						className: `size-5 shrink-0 text-muted`
					}),
					(0, Q.jsx)(kt, {
						onSelect: P,
						allowsMultiple: l,
						...c ? { acceptedFileTypes: c } : {},
						children: (0, Q.jsx)(V, {
							isDisabled: v,
							...L ? { "aria-describedby": L } : {},
							className: `inline-flex h-control-md items-center rounded-md border border-border-strong bg-surface px-3 text-body font-medium text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`,
							children: t
						})
					}),
					(0, Q.jsx)(`span`, {
						className: `text-caption break-words text-muted`,
						children: r
					})
				]
			}),
			a ? (0, Q.jsx)(`p`, {
				id: `${b}-description`,
				className: `text-caption break-words text-muted`,
				children: a
			}) : null,
			R ? (0, Q.jsx)(`output`, {
				className: `block text-caption`,
				children: (0, Q.jsx)(fe, { status: R })
			}) : null,
			D ? (0, Q.jsxs)(`p`, {
				id: `${b}-error`,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [(0, Q.jsx)(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), (0, Q.jsx)(`span`, {
					className: `min-w-0`,
					children: o
				})]
			}) : null,
			E.length > 0 ? (0, Q.jsx)(`ul`, {
				className: `flex flex-col divide-y divide-border rounded-md border border-border bg-surface`,
				children: E.map((e, t) => (0, Q.jsx)(yd, {
					file: e,
					index: t,
					size: k(e.size),
					removeLabel: i(e),
					onRemove: I,
					isDisabled: v
				}, `${e.name}-${e.size}-${e.lastModified}`))
			}) : null,
			f ? (0, Q.jsx)(`output`, {
				className: `block text-caption text-muted`,
				children: f(E.length)
			}) : null
		]
	});
}
function yd({ file: e, index: t, size: n, removeLabel: r, isDisabled: i, onRemove: a }) {
	let o = (0, X.useCallback)(() => a(t), [a, t]);
	return (0, Q.jsxs)(`li`, {
		className: `flex min-w-0 items-center gap-2.5 px-3 py-2`,
		children: [
			(0, Q.jsx)(j, {
				name: `file.document`,
				"aria-hidden": `true`,
				className: `size-4 shrink-0 text-muted`
			}),
			(0, Q.jsx)(`span`, {
				className: `min-w-0 flex-1 truncate text-body text-fg`,
				title: e.name,
				children: e.name
			}),
			(0, Q.jsx)(`span`, {
				className: `shrink-0 text-caption text-muted tabular-nums`,
				children: n
			}),
			(0, Q.jsx)(V, {
				"aria-label": r,
				isDisabled: i,
				onPress: o,
				className: ce,
				children: (0, Q.jsx)(j, {
					name: `action.close`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			})
		]
	});
}
function bd({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, icon: o, end: s, placeholder: c, className: l, ...u }) {
	return (0, Q.jsxs)(Ft, {
		...u,
		className: A(`group/field`, ge, l),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: u.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Q.jsxs)(`div`, {
				className: A(me, `group-data-disabled/field:cursor-not-allowed group-data-disabled/field:bg-sunken group-data-invalid/field:border-danger`),
				children: [
					(0, Q.jsx)(`span`, {
						"aria-hidden": `true`,
						className: `ml-2.5 flex shrink-0 text-muted [&>svg]:size-4`,
						children: o
					}),
					(0, Q.jsx)(Pe, {
						...c === void 0 ? {} : { placeholder: c },
						className: A(se, `pl-2`)
					}),
					s ? (0, Q.jsx)(`span`, {
						className: `flex shrink-0 items-center pr-2.5 text-body text-muted`,
						children: s
					}) : null
				]
			}),
			(0, Q.jsx)(le, {
				description: t,
				status: r
			}),
			(0, Q.jsx)(_e, { children: n })
		]
	});
}
var xd = [], Sd = 0;
function Cd() {
	return Sd += 1, Sd;
}
function wd(e, t = []) {
	return e.map((e, n) => ({
		...e,
		id: t[n]?.id ?? Cd()
	}));
}
function Td(e) {
	let t = new Set(), n = new Set();
	for (let { key: r } of e) {
		let e = r.trim();
		e && (t.has(e) && n.add(e), t.add(e));
	}
	return n;
}
function Ed({ row: e, index: t, baseId: n, isDuplicate: r, keyLabel: i, valueLabel: a, removeLabel: o, rowLabel: s, keyPlaceholder: c, valuePlaceholder: l, duplicateMessage: u, isDisabled: d, isReadOnly: f, onEdit: p, onRemove: m, inputs: h }) {
	let g = `${n}-${e.id}-error`, _ = (0, X.useCallback)((t) => {
		t ? h.current.set(e.id, t) : h.current.delete(e.id);
	}, [h, e.id]), v = (0, X.useCallback)((t) => p(e.id, { key: t.target.value }), [p, e.id]), y = (0, X.useCallback)((t) => p(e.id, { value: t.target.value }), [p, e.id]), b = (0, X.useCallback)(() => m(e.id), [m, e.id]);
	return (0, Q.jsx)(`li`, {
		className: `min-w-0 max-sm:rounded-md max-sm:border max-sm:border-border max-sm:p-2`,
		children: (0, Q.jsxs)(`div`, {
			...s ? {
				role: `group`,
				"aria-label": s(t)
			} : {},
			className: `grid min-w-0 grid-cols-[minmax(0,1fr)_2rem] gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem]`,
			children: [
				(0, Q.jsx)(Pe, {
					ref: _,
					"aria-label": i,
					value: e.key,
					onChange: v,
					...c === void 0 ? {} : { placeholder: c },
					disabled: d,
					readOnly: f,
					spellCheck: !1,
					autoComplete: `off`,
					...r ? {
						"aria-invalid": !0,
						"aria-describedby": g
					} : {},
					className: A(de, `font-mono`)
				}),
				(0, Q.jsx)(Pe, {
					"aria-label": a,
					value: e.value,
					onChange: y,
					...l === void 0 ? {} : { placeholder: l },
					disabled: d,
					readOnly: f,
					autoComplete: `off`,
					className: A(de, `col-start-1 sm:col-start-auto`)
				}),
				(0, Q.jsx)(It, {
					label: o(e.key, t),
					variant: `ghost`,
					size: `sm`,
					tooltip: !1,
					isDisabled: d || f,
					onPress: b,
					className: `col-start-2 row-span-2 row-start-1 self-center sm:col-start-auto sm:row-span-1 sm:row-start-auto`,
					children: (0, Q.jsx)(j, {
						name: `action.remove`,
						"aria-hidden": `true`,
						className: `size-4`
					})
				}),
				r && u ? (0, Q.jsxs)(`p`, {
					id: g,
					className: `col-span-full flex items-start gap-1.5 text-caption font-medium text-danger`,
					children: [(0, Q.jsx)(j, {
						name: `status.error`,
						"aria-hidden": `true`,
						className: `mt-px size-3.5 shrink-0`
					}), (0, Q.jsx)(`span`, {
						className: `min-w-0`,
						children: u(e.key.trim())
					})]
				}) : null
			]
		})
	});
}
function Dd({ label: e, keyLabel: t, valueLabel: n, addLabel: r, removeLabel: i, value: a, defaultValue: o = xd, onChange: s, description: c, rowLabel: l, keyPlaceholder: u, valuePlaceholder: d, duplicateMessage: f, emptyLabel: p, maxPairs: m, isRequired: h = !1, requiredLabel: g, isDisabled: _ = !1, isReadOnly: v = !1, name: y, className: b }) {
	let x = (0, X.useId)(), [S, C] = (0, X.useState)(() => wd(a ?? o)), w = (0, X.useMemo)(() => a === void 0 ? S : wd(a, S), [a, S]), T = (0, X.useRef)(null), E = (0, X.useRef)(new Map()), D = (0, X.useRef)(null);
	(0, X.useLayoutEffect)(() => {
		let e = T.current;
		e !== null && (T.current = null, e === `add` ? D.current?.focus() : E.current.get(e)?.focus());
	});
	let O = (0, X.useCallback)((e) => {
		C(e), s?.(e.map(({ key: e, value: t }) => ({
			key: e,
			value: t
		})));
	}, [s]), k = (0, X.useCallback)((e, t) => O(w.map((n) => n.id === e ? {
		...n,
		...t
	} : n)), [w, O]), M = (0, X.useCallback)(() => {
		let e = {
			id: Cd(),
			key: ``,
			value: ``
		};
		T.current = e.id, O([...w, e]);
	}, [w, O]), N = (0, X.useCallback)((e) => {
		let t = w.findIndex((t) => t.id === e), n = w.filter((t) => t.id !== e);
		T.current = n[t]?.id ?? n[t - 1]?.id ?? `add`, O(n);
	}, [w, O]), P = (0, X.useMemo)(() => Td(w), [w]), F = m !== void 0 && w.length >= m, I = (0, X.useMemo)(() => JSON.stringify(w.filter((e) => e.key.trim()).map(({ key: e, value: t }) => ({
		key: e,
		value: t
	}))), [w]);
	return (0, Q.jsxs)(`fieldset`, {
		className: A(`flex min-w-0 flex-col gap-2`, b),
		disabled: _,
		"aria-describedby": c ? `${x}-description` : void 0,
		children: [
			(0, Q.jsxs)(`legend`, {
				className: `mb-1.5 w-fit text-caption font-medium text-fg`,
				children: [e, (0, Q.jsx)(W, {
					isRequired: h,
					requiredLabel: g
				})]
			}),
			c ? (0, Q.jsx)(`p`, {
				id: `${x}-description`,
				className: `text-caption text-muted`,
				children: c
			}) : null,
			w.length > 0 ? (0, Q.jsxs)(`div`, {
				"aria-hidden": `true`,
				className: `hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem] gap-2 text-caption font-medium text-muted sm:grid`,
				children: [(0, Q.jsx)(`span`, { children: t }), (0, Q.jsx)(`span`, { children: n })]
			}) : p ? (0, Q.jsx)(`p`, {
				className: `text-caption text-muted`,
				children: p
			}) : null,
			(0, Q.jsx)(`ul`, {
				className: `flex min-w-0 flex-col gap-3 sm:gap-2`,
				children: w.map((e, r) => (0, Q.jsx)(Ed, {
					row: e,
					index: r,
					baseId: x,
					isDuplicate: P.has(e.key.trim()),
					keyLabel: t,
					valueLabel: n,
					removeLabel: i,
					rowLabel: l,
					keyPlaceholder: u,
					valuePlaceholder: d,
					duplicateMessage: f,
					isDisabled: _,
					isReadOnly: v,
					onEdit: k,
					onRemove: N,
					inputs: E
				}, e.id))
			}),
			v ? null : (0, Q.jsxs)(H, {
				ref: D,
				variant: `outline`,
				size: `sm`,
				isDisabled: _ || F,
				onPress: M,
				className: `self-start`,
				children: [(0, Q.jsx)(j, {
					name: `action.add`,
					"aria-hidden": `true`,
					className: `size-4`
				}), r]
			}),
			y ? (0, Q.jsx)(`input`, {
				type: `hidden`,
				name: y,
				value: I
			}) : null
		]
	});
}
function Od(e) {
	return new Intl.NumberFormat(`en`, {
		style: `currency`,
		currency: e
	}).resolvedOptions().maximumFractionDigits ?? 2;
}
function kd(e, t) {
	return Math.round(e * 10 ** Od(t));
}
function Ad(e, t) {
	return e / 10 ** Od(t);
}
function jd({ label: e, description: t, errorMessage: r, status: i, requiredLabel: a, optionalLabel: o, currency: s, value: c, defaultValue: l, onChange: u, minorUnits: d = !1, allowNegative: f = !1, currencyDisplay: p = `symbol`, currencies: m, onCurrencyChange: h, currencyLabel: g, container: _, className: v, minValue: y, maxValue: b, step: x, ...S }) {
	let { locale: C } = n(), w = (e) => e === void 0 || !d ? e : Ad(e, s), T = w(y), E = f ? T : Math.max(T ?? 0, 0), D = w(b), O = w(x), k = (0, X.useMemo)(() => ({
		style: `currency`,
		currency: s,
		currencyDisplay: p
	}), [s, p]), j = (0, X.useCallback)((e) => e == null ? NaN : d ? Ad(e, s) : e, [d, s]), M = (0, X.useCallback)((e) => {
		u && u(Number.isNaN(e) ? null : d ? kd(e, s) : e);
	}, [
		u,
		d,
		s
	]), N = (0, X.useMemo)(() => new Intl.DisplayNames([C], { type: `currency` }), [C]), P = (0, X.useMemo)(() => (m ?? []).map((e) => ({
		id: e,
		label: `${e} · ${N.of(e) ?? e}`
	})), [m, N]), F = (0, X.useCallback)((e) => {
		e !== null && h?.(String(e));
	}, [h]), I = P.length > 0 && !!g, L = (0, Q.jsxs)(Ue, {
		...S,
		...c === void 0 ? {} : { value: j(c) },
		...l === void 0 ? {} : { defaultValue: j(l) },
		onChange: M,
		formatOptions: k,
		...E === void 0 ? {} : { minValue: E },
		...D === void 0 ? {} : { maxValue: D },
		...O === void 0 ? {} : { step: O },
		className: A(ge, `min-w-0 flex-1`, !I && v),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: S.isRequired,
				requiredLabel: a,
				optionalLabel: o,
				children: e
			}),
			(0, Q.jsx)(Me, {
				className: me,
				children: (0, Q.jsx)(Pe, { className: A(se, `text-end tabular-nums`) })
			}),
			(0, Q.jsx)(le, {
				description: t,
				status: i
			}),
			(0, Q.jsx)(_e, { children: r })
		]
	});
	return I ? (0, Q.jsxs)(`div`, {
		className: A(`flex min-w-0 flex-wrap items-start gap-2`, v),
		children: [L, (0, Q.jsx)(Vt, {
			label: g,
			items: P,
			selectedKey: s,
			onSelectionChange: F,
			isDisabled: !!S.isDisabled || !!S.isReadOnly,
			..._ === void 0 ? {} : { container: _ },
			className: `w-44 max-w-full`
		})]
	}) : L;
}
function Md({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, items: o, placeholder: s, formatSelection: c, emptyLabel: l, container: u, className: d, ...f }) {
	let p = (0, X.useCallback)(({ isPlaceholder: e, selectedItems: t }) => {
		if (e) return s ?? ``;
		let n = t.flatMap((e) => e ? [e.label] : []);
		return (0, Q.jsx)(`span`, {
			className: `truncate`,
			children: c ? c(n) : n.join(`, `)
		});
	}, [s, c]), m = (0, X.useCallback)(() => (0, Q.jsx)(`p`, {
		className: `px-2 py-3 text-body text-muted`,
		children: l
	}), [l]);
	return (0, Q.jsxs)(Lt, {
		...f,
		...l ? { allowsEmptyCollection: !0 } : {},
		selectionMode: `multiple`,
		className: A(`group/field`, ge, d),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: f.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			(0, Q.jsxs)(V, {
				className: zt,
				children: [(0, Q.jsx)(Rt, {
					className: `flex min-w-0 flex-1 items-center gap-2 truncate data-placeholder:text-muted`,
					children: p
				}), (0, Q.jsx)(j, {
					name: `chevron.down`,
					"aria-hidden": `true`,
					className: `size-4 shrink-0 text-muted`
				})]
			}),
			(0, Q.jsx)(le, {
				description: t,
				status: r
			}),
			(0, Q.jsx)(_e, { children: n }),
			(0, Q.jsx)(pt, {
				...u ? { UNSTABLE_portalContainer: u } : {},
				offset: 4,
				className: A(he, `flex min-w-(--trigger-width) flex-col p-1`),
				children: (0, Q.jsx)(st, {
					items: o,
					...l ? { renderEmptyState: m } : {},
					className: `min-h-0 overflow-auto outline-none`,
					children: (e) => (0, Q.jsx)(Bt, {
						item: e,
						multiple: !0
					})
				})
			})
		]
	});
}
var Nd = [];
function Pd(e) {
	return e.normalize(`NFD`).replace(/\p{Diacritic}/gu, ``).replaceAll(`ł`, `l`).replaceAll(`Ł`, `l`).toLowerCase();
}
function Fd(e, t) {
	let n = Pd(t.trim());
	return n ? e.filter((e) => Pd(`${e.label} ${e.description ?? ``}`).includes(n)) : [...e];
}
var Id = () => !0, Ld = `inline-flex h-7 max-w-full min-w-0 cursor-default items-center gap-0.5 rounded-full border border-transparent bg-accent-soft pr-0.5 pl-2.5 text-caption font-medium text-accent-text outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:opacity-60 forced-colors:border-[CanvasText]`, Rd = `grid size-6 shrink-0 cursor-default place-items-center rounded-full outline-none data-hovered:bg-accent/15 data-pressed:bg-accent/25 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`;
async function zd(e, t, n, r) {
	try {
		let i = await e(t, n);
		n.aborted || r({
			query: t,
			items: i,
			failed: !1
		});
	} catch {
		n.aborted || r({
			query: t,
			items: [],
			failed: !0
		});
	}
}
function Bd(e, t, n, r) {
	let [i, a] = (0, X.useState)(null);
	if ((0, X.useEffect)(() => {
		if (!n) return;
		let t = new AbortController(), i = setTimeout(() => {
			zd(n, e, t.signal, a);
		}, r);
		return () => {
			clearTimeout(i), t.abort();
		};
	}, [
		e,
		n,
		r
	]), !n) return {
		items: Fd(t ?? Nd, e),
		isLoading: !1,
		failed: !1
	};
	let o = i?.query === e;
	return {
		items: i?.items ?? Nd,
		isLoading: !o,
		failed: o && !!i?.failed
	};
}
function Vd({ label: e, chosenLabel: t, removeLabel: n, value: r, defaultValue: i = Nd, onChange: a, options: o, loadOptions: s, multiple: c = !0, maxItems: l, placeholder: u, description: d, emptyLabel: f, loadingLabel: p, errorLabel: m, isRequired: g = !1, requiredLabel: _, isDisabled: v = !1, delay: y = 200, name: b, container: x, className: S }) {
	let C = (0, X.useId)(), [w, T] = (0, X.useState)(() => [...r ?? i]), E = r === void 0 ? w : r, [D, O] = (0, X.useState)(``), k = (0, X.useRef)(null), { items: M, isLoading: N, failed: P } = Bd(D, o, s, y), F = (0, X.useMemo)(() => new Set(E.map((e) => e.id)), [E]), I = (0, X.useMemo)(() => M.filter((e) => !F.has(e.id)), [M, F]), L = c && l !== void 0 && E.length >= l, R = (0, X.useCallback)((e) => {
		T(e), a?.(e);
	}, [a]), z = (0, X.useCallback)((e) => {
		if (e === null) return;
		let t = M.find((t) => t.id === String(e));
		t && (R(c ? [...E, t] : [t]), O(``));
	}, [
		M,
		c,
		E,
		R
	]), B = (0, X.useCallback)((e) => {
		R(E.filter((t) => !e.has(t.id))), E.length <= e.size && k.current?.focus();
	}, [E, R]), ee = (0, X.useCallback)(() => {
		let e = P ? m : N ? p : f;
		return e ? (0, Q.jsx)(`p`, {
			className: `m-0 px-3 py-2 text-body text-muted`,
			children: e
		}) : null;
	}, [
		P,
		m,
		N,
		p,
		f
	]), te = d ? `${C}-description` : void 0, ne = N && p && D ? p : ``;
	return (0, Q.jsxs)(`div`, {
		className: A(`flex min-w-0 flex-col gap-1.5`, S),
		children: [
			(0, Q.jsxs)(Wt, {
				inputValue: D,
				onInputChange: O,
				selectedKey: null,
				onSelectionChange: z,
				items: I,
				defaultFilter: Id,
				allowsEmptyCollection: !0,
				menuTrigger: `focus`,
				isDisabled: v || L,
				isRequired: g && E.length === 0,
				className: `group flex min-w-0 flex-col gap-1.5`,
				children: [
					(0, Q.jsxs)(h, {
						className: `w-fit text-caption font-medium text-fg`,
						children: [e, (0, Q.jsx)(W, {
							isRequired: g,
							requiredLabel: _
						})]
					}),
					(0, Q.jsxs)(`div`, {
						className: A(me, `gap-1 pe-1`),
						children: [
							(0, Q.jsx)(j, {
								name: `action.search`,
								"aria-hidden": `true`,
								className: `ms-2.5 size-4 shrink-0 text-muted`
							}),
							(0, Q.jsx)(Pe, {
								ref: k,
								...u === void 0 ? {} : { placeholder: u },
								...te ? { "aria-describedby": te } : {},
								className: se
							}),
							N && D ? (0, Q.jsx)(j, {
								name: `status.loading`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 animate-spin text-muted motion-reduce:animate-none`
							}) : null
						]
					}),
					d ? (0, Q.jsx)(Ie, {
						slot: `description`,
						id: te,
						className: `text-caption text-muted`,
						children: d
					}) : null,
					(0, Q.jsx)(pt, {
						...x ? { UNSTABLE_portalContainer: x } : {},
						offset: 6,
						className: `w-(--trigger-width) max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-surface text-fg shadow-lg data-entering:animate-fade`,
						children: (0, Q.jsx)(st, {
							renderEmptyState: ee,
							className: `max-h-[min(20rem,50vh)] overflow-y-auto overscroll-contain p-1 outline-none`,
							children: (e) => (0, Q.jsxs)(ot, {
								id: e.id,
								textValue: e.label,
								className: A(pe, `flex-col items-start gap-0`),
								children: [(0, Q.jsx)(`span`, {
									className: `min-w-0 font-medium`,
									children: e.label
								}), e.description ? (0, Q.jsx)(`span`, {
									className: `min-w-0 text-caption text-muted`,
									children: e.description
								}) : null]
							})
						})
					})
				]
			}),
			E.length > 0 ? (0, Q.jsx)(ve, {
				"aria-label": t,
				onRemove: B,
				...v ? { disabledKeys: E.map((e) => e.id) } : {},
				className: `min-w-0`,
				children: (0, Q.jsx)(ye, {
					items: E,
					className: `flex flex-wrap gap-1`,
					children: (e) => (0, Q.jsxs)(be, {
						id: e.id,
						textValue: e.label,
						className: Ld,
						children: [(0, Q.jsx)(`span`, {
							className: `truncate`,
							children: e.label
						}), (0, Q.jsx)(V, {
							slot: `remove`,
							"aria-label": n(e.label),
							className: Rd,
							children: (0, Q.jsx)(j, {
								name: `action.close`,
								"aria-hidden": `true`,
								className: `size-3.5`
							})
						})]
					})
				})
			}) : null,
			(0, Q.jsx)(`output`, {
				className: `sr-only`,
				children: ne
			}),
			b ? E.map((e) => (0, Q.jsx)(`input`, {
				type: `hidden`,
				name: b,
				value: e.id
			}, e.id)) : null
		]
	});
}
var Hd = `input:not([type="hidden"]), select, textarea, button, [tabindex]:not([tabindex="-1"])`;
function Ud({ item: e, index: t, total: n, itemId: r, labels: i, canRemove: a, isDisabled: o, headingLevel: s, onUpdate: c, onRemove: l, onMove: u, render: d, bodies: f }) {
	let p = `h${s}`, m = `${r}-heading`, h = (0, X.useCallback)((e) => c(t, e), [c, t]), g = (0, X.useCallback)(() => l(t), [l, t]), _ = (0, X.useCallback)((e) => u(t, e), [u, t]), v = (0, X.useCallback)((e) => {
		e ? f.current.set(r, e) : f.current.delete(r);
	}, [f, r]);
	return (0, Q.jsx)(`li`, {
		className: `min-w-0`,
		children: (0, Q.jsxs)(`section`, {
			ref: v,
			tabIndex: -1,
			"aria-labelledby": m,
			className: `flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-surface p-3`,
			children: [(0, Q.jsxs)(`div`, {
				"data-repeater-tools": !0,
				className: `flex min-w-0 items-center gap-2`,
				children: [
					(0, Q.jsx)(p, {
						id: m,
						className: `min-w-0 flex-1 truncate text-body font-semibold text-fg`,
						children: i.item(t)
					}),
					i.moveUp && i.moveDown && n > 1 ? (0, Q.jsx)(Gt, {
						className: `flex-row!`,
						previousLabel: i.moveUp(t),
						nextLabel: i.moveDown(t),
						isFirst: t === 0,
						isLast: t === n - 1,
						isDisabled: o,
						onMove: _
					}) : null,
					(0, Q.jsx)(It, {
						label: i.remove(t),
						variant: `ghost`,
						size: `sm`,
						tooltip: !1,
						isDisabled: o || !a,
						onPress: g,
						children: (0, Q.jsx)(j, {
							name: `action.delete`,
							"aria-hidden": `true`,
							className: `size-4`
						})
					})
				]
			}), d(e, h, t)]
		})
	});
}
function Wd({ label: e, items: t, onChange: n, getKey: r, create: i, labels: a, children: o, description: s, emptyLabel: c, min: l = 0, max: u, isRequired: d = !1, requiredLabel: f, isDisabled: p = !1, headingLevel: m = 3, className: h }) {
	let g = (0, X.useId)(), [_, v] = (0, X.useState)(``), y = (0, X.useRef)(new Map()), b = (0, X.useRef)(null), x = (0, X.useRef)(null), S = (0, X.useCallback)((e) => `${g}-${String(r(e))}`, [g, r]);
	(0, X.useLayoutEffect)(() => {
		let e = x.current;
		if (e === null) return;
		if (x.current = null, e === `add`) {
			b.current?.focus();
			return;
		}
		let t = y.current.get(e);
		([...t?.querySelectorAll(Hd) ?? []].find((e) => !e.closest(`[data-repeater-tools]`) && !e.hasAttribute(`disabled`)) ?? t)?.focus();
	});
	let C = (0, X.useCallback)((e, r) => n(t.map((t, n) => n === e ? r : t)), [t, n]), w = (0, X.useCallback)(() => {
		let e = i();
		x.current = S(e), n([...t, e]);
	}, [
		i,
		S,
		t,
		n
	]), T = (0, X.useCallback)((e) => {
		let r = t.filter((t, n) => n !== e), i = r[e] ?? r[e - 1];
		x.current = i ? S(i) : `add`, n(r), a.removed && v(a.removed(e));
	}, [
		t,
		S,
		n,
		a
	]), E = (0, X.useCallback)((e, r) => {
		let i = r === `previous` ? e - 1 : e + 1;
		if (i < 0 || i >= t.length) return;
		let o = [...t];
		o[e] = t[i], o[i] = t[e], n(o), a.moved && v(a.moved(i, t.length));
	}, [
		t,
		n,
		a
	]), D = t.length > l, O = u !== void 0 && t.length >= u, k = (0, X.useMemo)(() => t.map(S), [t, S]);
	return (0, Q.jsxs)(`fieldset`, {
		className: A(`flex min-w-0 flex-col gap-3`, h),
		disabled: p,
		"aria-describedby": s ? `${g}-description` : void 0,
		children: [
			(0, Q.jsxs)(`legend`, {
				className: `mb-1.5 w-fit text-caption font-medium text-fg`,
				children: [e, (0, Q.jsx)(W, {
					isRequired: d,
					requiredLabel: f
				})]
			}),
			s ? (0, Q.jsx)(`p`, {
				id: `${g}-description`,
				className: `text-caption text-muted`,
				children: s
			}) : null,
			t.length === 0 && c ? (0, Q.jsx)(`p`, {
				className: `text-caption text-muted`,
				children: c
			}) : null,
			(0, Q.jsx)(`ol`, {
				className: `flex min-w-0 flex-col gap-3`,
				children: t.map((e, n) => (0, Q.jsx)(Ud, {
					item: e,
					index: n,
					total: t.length,
					itemId: k[n] ?? ``,
					labels: a,
					canRemove: D,
					isDisabled: p,
					headingLevel: m,
					onUpdate: C,
					onRemove: T,
					onMove: E,
					render: o,
					bodies: y
				}, String(r(e))))
			}),
			(0, Q.jsxs)(H, {
				ref: b,
				variant: `outline`,
				size: `sm`,
				isDisabled: p || O,
				onPress: w,
				className: `self-start`,
				children: [(0, Q.jsx)(j, {
					name: `action.add`,
					"aria-hidden": `true`,
					className: `size-4`
				}), a.add]
			}),
			(0, Q.jsx)(`span`, {
				className: `sr-only`,
				"aria-live": `polite`,
				children: _
			})
		]
	});
}
var Gd = {};
function Kd(e) {
	let t = ``, n = e;
	do
		t = String.fromCodePoint(65 + n % 26) + t, n = Math.floor(n / 26) - 1;
	while (n >= 0);
	return t;
}
var qd = (e, t) => `${e}:${t}`;
function Jd(e, t, n, r) {
	let i = t[0]?.id, a = new Map(t.map((e) => [e.id, 0]));
	for (let t = 0; t < n; t += 1) for (let n = 0; n < r; n += 1) {
		let r = e[qd(t, n)] ?? i;
		r !== void 0 && a.has(r) && a.set(r, (a.get(r) ?? 0) + 1);
	}
	return t.map((e) => ({
		kind: e,
		count: a.get(e.id) ?? 0
	}));
}
function Yd(e, t, n, r) {
	if ((e[t] ?? r) === n) return e;
	let i = { ...e };
	return n === r ? delete i[t] : i[t] = n, i;
}
function Xd(e) {
	return e.target.closest(`[role="row"][data-key]`)?.dataset.key ?? null;
}
var Zd = {
	seat: `border-accent bg-accent-soft text-accent-text`,
	aisle: `border-dashed border-border bg-transparent text-muted`,
	blocked: `border-border-strong bg-sunken text-muted`,
	special: `border-info bg-info-soft text-info`
}, Qd = `grid size-9 cursor-pointer place-items-center rounded-md border-2 outline-none transition-colors duration-(--sk-duration-fast) data-hovered:brightness-95 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid forced-colors:border-[CanvasText]`;
function $d({ label: e, rows: t, columns: n, kinds: r, toolLabel: i, seatLabel: a, value: o, defaultValue: s = Gd, onChange: c, defaultKind: l, rowName: u = Kd, countsLabel: d, screenLabel: f, isReadOnly: p = !1, name: m, className: h }) {
	let [g, _] = (0, X.useState)(() => o ?? s), v = o ?? g, [y, b] = (0, X.useState)(l ?? r[1]?.id ?? r[0]?.id ?? ``), x = (0, X.useRef)(!1), S = (0, X.useMemo)(() => new Map(r.map((e) => [e.id, e])), [r]), C = r[0], w = (0, X.useCallback)((e) => {
		if (p) return;
		let t = Yd(v, e, y, C?.id);
		t !== v && (_(t), c?.(t));
	}, [
		p,
		v,
		y,
		C,
		c
	]), T = (0, X.useCallback)((e) => w(String(e)), [w]), E = (0, X.useCallback)((e) => {
		e.button === 0 && Xd(e) && (x.current = !0);
	}, []), D = (0, X.useCallback)((e) => {
		if (!x.current || e.buttons !== 1) return;
		let t = Xd(e);
		t && w(t);
	}, [w]), O = (0, X.useCallback)(() => {
		x.current = !1;
	}, []), k = (0, X.useMemo)(() => Array.from({ length: t * n }, (e, t) => {
		let r = Math.floor(t / n), i = t % n;
		return {
			id: qd(r, i),
			row: r,
			column: i
		};
	}), [t, n]), M = (0, X.useMemo)(() => Jd(v, r, t, n), [
		v,
		r,
		t,
		n
	]), N = (0, X.useMemo)(() => r.map((e) => ({
		value: e.id,
		label: e.label,
		...e.icon ? { icon: (0, Q.jsx)(j, {
			name: e.icon,
			"aria-hidden": `true`
		}) } : {}
	})), [r]), P = (0, X.useMemo)(() => Array.from({ length: n }, (e, t) => t + 1), [n]), F = (0, X.useMemo)(() => Array.from({ length: t }, (e, t) => u(t)), [t, u]), I = (0, X.useMemo)(() => ({ gridTemplateColumns: `repeat(${n}, 2.25rem)` }), [n]), L = (0, X.useMemo)(() => JSON.stringify({
		rows: t,
		columns: n,
		seats: v
	}), [
		t,
		n,
		v
	]), R = (0, X.useMemo)(() => [
		v,
		S,
		a,
		F
	], [
		v,
		S,
		a,
		F
	]), z = (0, X.useCallback)((e) => {
		let t = S.get(v[e.id] ?? ``) ?? C, n = a(F[e.row] ?? ``, e.column + 1, t?.label ?? ``);
		return (0, Q.jsx)(qt, {
			id: e.id,
			textValue: n,
			"aria-label": n,
			className: A(Qd, Zd[t?.look ?? `seat`]),
			children: t?.icon ? (0, Q.jsx)(j, {
				name: t.icon,
				"aria-hidden": `true`,
				className: `size-4`
			}) : null
		});
	}, [
		S,
		v,
		C,
		a,
		F
	]);
	return (0, Q.jsxs)(`div`, {
		className: A(`flex min-w-0 flex-col gap-3`, h),
		children: [
			p ? null : (0, Q.jsx)(Jt, {
				label: i,
				size: `sm`,
				options: N,
				value: y,
				onChange: b
			}),
			(0, Q.jsx)(`div`, {
				className: `min-w-0 overflow-x-auto pb-1`,
				children: (0, Q.jsxs)(`div`, {
					className: `mx-auto grid w-max grid-cols-[2rem_auto] gap-1`,
					children: [
						f ? (0, Q.jsx)(`div`, {
							"aria-hidden": `true`,
							className: `col-start-2 mx-auto mb-2 w-3/4 border-t-4 border-border-strong pt-1 text-center text-label tracking-wide text-muted uppercase`,
							children: f
						}) : null,
						(0, Q.jsx)(`div`, {
							"aria-hidden": `true`,
							className: `col-start-2 grid gap-1 text-center text-label text-muted tabular-nums`,
							style: I,
							children: P.map((e) => (0, Q.jsx)(`span`, { children: e }, e))
						}),
						(0, Q.jsx)(`div`, {
							"aria-hidden": `true`,
							className: `grid auto-rows-[2.25rem] gap-1`,
							children: F.map((e) => (0, Q.jsx)(`span`, {
								className: `grid place-items-center text-caption font-semibold text-muted`,
								children: e
							}, e))
						}),
						(0, Q.jsx)(`div`, {
							onPointerDownCapture: E,
							onPointerOver: D,
							onPointerUp: O,
							onPointerLeave: O,
							className: `touch-none select-none`,
							children: (0, Q.jsx)(Kt, {
								"aria-label": e,
								layout: `grid`,
								items: k,
								dependencies: R,
								onAction: T,
								className: `grid gap-1 outline-none`,
								style: I,
								children: z
							})
						})
					]
				})
			}),
			(0, Q.jsx)(`output`, {
				"aria-live": `polite`,
				className: `text-caption text-muted`,
				children: d ? d(M) : M.map(({ kind: e, count: t }) => `${e.label}: ${t}`).join(` · `)
			}),
			m ? (0, Q.jsx)(`input`, {
				type: `hidden`,
				name: m,
				value: L
			}) : null
		]
	});
}
function ef({ title: e, description: t, children: n, className: r, ...i }) {
	let a = (0, X.useId)(), o = {
		"aria-labelledby": `${a}-title`,
		...t ? { "aria-describedby": `${a}-description` } : {}
	};
	return (0, Q.jsxs)(`div`, {
		...i,
		className: A(`flex min-w-0 flex-col gap-3 border-b border-border py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-4`, r),
		children: [(0, Q.jsxs)(`div`, {
			className: `min-w-0 flex-1`,
			children: [(0, Q.jsx)(`p`, {
				id: `${a}-title`,
				className: `text-body font-semibold break-words text-fg`,
				children: e
			}), t ? (0, Q.jsx)(`p`, {
				id: `${a}-description`,
				className: `mt-0.5 text-caption/relaxed break-words text-muted`,
				children: t
			}) : null]
		}), (0, Q.jsx)(`div`, {
			className: `flex min-w-0 shrink-0 flex-wrap items-center gap-2`,
			children: typeof n == `function` ? n(o) : n
		})]
	});
}
function tf({ title: e, description: t, className: n, ...r }) {
	return (0, Q.jsxs)($t, {
		...r,
		className: A(`flex min-w-0 flex-col gap-0.5 border-b border-border py-3 last:border-b-0`, n),
		children: [(0, Q.jsxs)(Qt, {
			className: `group flex min-h-6 w-full cursor-default items-center justify-between gap-4 text-left text-body font-semibold text-fg data-disabled:cursor-not-allowed data-disabled:text-muted`,
			children: [(0, Q.jsx)(`span`, {
				className: `min-w-0 break-words`,
				children: e
			}), (0, Q.jsx)(Yt, {})]
		}), t ? (0, Q.jsx)(Ie, {
			slot: `description`,
			className: `pr-13 text-caption/relaxed break-words text-muted`,
			children: t
		}) : null]
	});
}
var nf = {
	gram: {
		kind: `mass`,
		size: 1
	},
	kilogram: {
		kind: `mass`,
		size: 1e3
	},
	ounce: {
		kind: `mass`,
		size: 28.349523125
	},
	pound: {
		kind: `mass`,
		size: 453.59237
	},
	stone: {
		kind: `mass`,
		size: 6350.29318
	},
	millimeter: {
		kind: `length`,
		size: .001
	},
	centimeter: {
		kind: `length`,
		size: .01
	},
	meter: {
		kind: `length`,
		size: 1
	},
	kilometer: {
		kind: `length`,
		size: 1e3
	},
	inch: {
		kind: `length`,
		size: .0254
	},
	foot: {
		kind: `length`,
		size: .3048
	},
	yard: {
		kind: `length`,
		size: .9144
	},
	mile: {
		kind: `length`,
		size: 1609.344
	},
	milliliter: {
		kind: `volume`,
		size: 1
	},
	liter: {
		kind: `volume`,
		size: 1e3
	},
	"fluid-ounce": {
		kind: `volume`,
		size: 29.5735295625
	},
	gallon: {
		kind: `volume`,
		size: 3785.411784
	}
};
function rf(e) {
	return nf[e]?.kind ?? null;
}
function af(e, t, n) {
	let r = nf[t], i = nf[n];
	return !r || !i || r.kind !== i.kind ? null : t === n ? e : Number((e * r.size / i.size).toPrecision(12));
}
function of(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
function sf(e, t, n) {
	return new Intl.NumberFormat(e, {
		style: `unit`,
		unit: t,
		unitDisplay: n
	}).formatToParts(1).find((e) => e.type === `unit`)?.value ?? t;
}
function cf({ label: e, description: t, errorMessage: r, status: i, requiredLabel: a, optionalLabel: o, unit: s, value: c, defaultValue: l, onChange: u, allowNegative: d = !1, unitDisplay: f = `short`, maximumFractionDigits: p = 3, units: m, onUnitChange: h, unitLabel: g, container: _, className: v, minValue: y, maxValue: b, ...x }) {
	let { locale: S } = n(), [C, w] = (0, X.useState)(l ?? null), T = c === void 0 ? C : c, E = d ? y : Math.max(y ?? 0, 0), D = (0, X.useMemo)(() => ({
		style: `unit`,
		unit: s,
		unitDisplay: f,
		maximumFractionDigits: p
	}), [
		s,
		f,
		p
	]), O = (0, X.useCallback)((e) => {
		w(e), u?.(e);
	}, [u]), k = (0, X.useCallback)((e) => O(Number.isNaN(e) ? null : e), [O]), j = rf(s), M = (0, X.useMemo)(() => (m ?? []).filter((e) => j !== null && rf(e) === j).map((e) => {
		let t = sf(S, e, `short`), n = sf(S, e, `long`);
		return {
			id: e,
			label: t === n ? t : `${t} · ${n}`
		};
	}), [
		m,
		j,
		S
	]), N = (0, X.useCallback)((e) => {
		if (e === null) return;
		let t = String(e);
		if (t !== s) {
			if (T !== null) {
				let e = af(T, s, t);
				e !== null && O(of(e, p));
			}
			h?.(t);
		}
	}, [
		s,
		T,
		O,
		p,
		h
	]), P = M.length > 1 && !!g, F = (0, Q.jsxs)(Ue, {
		...x,
		value: T ?? NaN,
		onChange: k,
		formatOptions: D,
		...E === void 0 ? {} : { minValue: E },
		...b === void 0 ? {} : { maxValue: b },
		className: A(ge, `min-w-0 flex-1`, !P && v),
		children: [
			(0, Q.jsx)(ue, {
				isRequired: x.isRequired,
				requiredLabel: a,
				optionalLabel: o,
				children: e
			}),
			(0, Q.jsx)(Me, {
				className: me,
				children: (0, Q.jsx)(Pe, { className: A(se, `text-end tabular-nums`) })
			}),
			(0, Q.jsx)(le, {
				description: t,
				status: i
			}),
			(0, Q.jsx)(_e, { children: r })
		]
	});
	return P ? (0, Q.jsxs)(`div`, {
		className: A(`flex min-w-0 flex-wrap items-start gap-2`, v),
		children: [F, (0, Q.jsx)(Vt, {
			label: g,
			items: M,
			selectedKey: s,
			onSelectionChange: N,
			isDisabled: !!x.isDisabled || !!x.isReadOnly,
			..._ === void 0 ? {} : { container: _ },
			className: `w-44 max-w-full`
		})]
	}) : F;
}
var lf = e({ default: () => Ff });
function uf({ children: e }) {
	let [t, n] = (0, X.useState)(null);
	return (0, Q.jsx)(`div`, {
		ref: n,
		children: e(t)
	});
}
var $ = `flex max-w-sm min-w-0 flex-col gap-4`, df = [
	`PLN`,
	`EUR`,
	`USD`
];
function ff({ box: e }) {
	let [t, n] = (0, X.useState)(`PLN`);
	return (0, Q.jsx)(jd, {
		label: `Amount`,
		currency: t,
		onCurrencyChange: n,
		currencies: df,
		currencyLabel: `Currency`,
		defaultValue: 49,
		description: `The travel budget of the team for the year.`,
		container: e
	});
}
var pf = [
	`kilogram`,
	`gram`,
	`pound`,
	`ounce`
];
function mf({ box: e }) {
	let [t, n] = (0, X.useState)(`kilogram`);
	return (0, Q.jsx)(cf, {
		label: `Weight`,
		unit: t,
		onUnitChange: n,
		units: pf,
		unitLabel: `Unit`,
		defaultValue: 1.5,
		description: `As the scale shows it.`,
		container: e
	});
}
var hf = {
	en: {
		label: `Project metadata`,
		description: `Shown in the table under the project description.`,
		key: `Name`,
		value: `Value`,
		add: `Add attribute`,
		remove: (e) => e ? `Remove the attribute ${e}` : `Remove the empty attribute`,
		row: (e) => `Attribute ${e + 1}`,
		duplicate: (e) => `The name ${e} is used twice. Each name can appear once.`,
		keyPlaceholder: `runtime`,
		valuePlaceholder: `Node 26`,
		empty: `No attributes yet.`,
		pairs: [
			{
				key: `runtime`,
				value: `Node 26`
			},
			{
				key: `licence`,
				value: `MIT`
			},
			{
				key: `owner`,
				value: `platform team`
			}
		]
	},
	pl: {
		label: `Metadane projektu`,
		description: `Widoczne w tabeli pod opisem projektu.`,
		key: `Nazwa`,
		value: `Wartość`,
		add: `Dodaj cechę`,
		remove: (e) => e ? `Usuń cechę ${e}` : `Usuń pustą cechę`,
		row: (e) => `Cecha ${e + 1}`,
		duplicate: (e) => `Nazwa ${e} występuje dwa razy. Każda nazwa może wystąpić raz.`,
		keyPlaceholder: `środowisko`,
		valuePlaceholder: `Node 26`,
		empty: `Brak cech.`,
		pairs: [
			{
				key: `środowisko`,
				value: `Node 26`
			},
			{
				key: `licencja`,
				value: `MIT`
			},
			{
				key: `właściciel`,
				value: `zespół platformy`
			}
		]
	}
};
function gf() {
	let e = hf[(0, X.useContext)(ie) === `pl` ? `pl` : `en`], [t, n] = (0, X.useState)(e.pairs);
	return (0, Q.jsxs)(`div`, {
		className: `flex max-w-xl min-w-0 flex-col gap-6`,
		children: [(0, Q.jsx)(Dd, {
			label: e.label,
			description: e.description,
			keyLabel: e.key,
			valueLabel: e.value,
			addLabel: e.add,
			removeLabel: e.remove,
			rowLabel: e.row,
			duplicateMessage: e.duplicate,
			keyPlaceholder: e.keyPlaceholder,
			valuePlaceholder: e.valuePlaceholder,
			emptyLabel: e.empty,
			value: t,
			onChange: n,
			maxPairs: 12,
			name: `attributes`
		}), (0, Q.jsx)(Dd, {
			label: e.label,
			keyLabel: e.key,
			valueLabel: e.value,
			addLabel: e.add,
			removeLabel: e.remove,
			defaultValue: e.pairs.slice(0, 2),
			isReadOnly: !0
		})]
	});
}
var _f = {
	en: {
		label: `Environments`,
		description: `Each environment is deployed from its own branch.`,
		name: `Name`,
		branch: `Branch`,
		empty: `No environments yet.`,
		labels: {
			item: (e) => `Environment ${e + 1}`,
			add: `Add environment`,
			remove: (e) => `Remove environment ${e + 1}`,
			moveUp: (e) => `Move environment ${e + 1} up`,
			moveDown: (e) => `Move environment ${e + 1} down`,
			moved: (e, t) => `Moved to place ${e + 1} of ${t}`,
			removed: (e) => `Environment ${e + 1} removed`
		},
		start: [{
			id: `staging`,
			name: `Staging`,
			branch: `develop`
		}, {
			id: `production`,
			name: `Production`,
			branch: `main`
		}]
	},
	pl: {
		label: `Środowiska`,
		description: `Każde środowisko jest wdrażane z własnej gałęzi.`,
		name: `Nazwa`,
		branch: `Gałąź`,
		empty: `Brak środowisk.`,
		labels: {
			item: (e) => `Środowisko ${e + 1}`,
			add: `Dodaj środowisko`,
			remove: (e) => `Usuń środowisko ${e + 1}`,
			moveUp: (e) => `Przesuń środowisko ${e + 1} wyżej`,
			moveDown: (e) => `Przesuń środowisko ${e + 1} niżej`,
			moved: (e, t) => `Przesunięto na miejsce ${e + 1} z ${t}`,
			removed: (e) => `Usunięto środowisko ${e + 1}`
		},
		start: [{
			id: `staging`,
			name: `Testowe`,
			branch: `develop`
		}, {
			id: `production`,
			name: `Produkcyjne`,
			branch: `main`
		}]
	}
}, vf = 0, yf = () => (vf += 1, {
	id: `environment-${vf}`,
	name: ``,
	branch: ``
}), bf = (e) => e.id;
function xf({ environment: e, update: t, t: n }) {
	return (0, Q.jsxs)(`div`, {
		className: `grid min-w-0 gap-3 sm:grid-cols-2`,
		children: [(0, Q.jsx)(Pt, {
			label: n.name,
			value: e.name,
			onChange: (n) => t({
				...e,
				name: n
			})
		}), (0, Q.jsx)(Pt, {
			label: n.branch,
			value: e.branch,
			onChange: (n) => t({
				...e,
				branch: n
			}),
			inputClassName: `font-mono`
		})]
	});
}
function Sf() {
	let e = _f[(0, X.useContext)(ie) === `pl` ? `pl` : `en`], [t, n] = (0, X.useState)(e.start);
	return (0, Q.jsx)(Wd, {
		label: e.label,
		description: e.description,
		emptyLabel: e.empty,
		items: t,
		onChange: n,
		getKey: bf,
		create: yf,
		labels: e.labels,
		min: 1,
		max: 6,
		headingLevel: 4,
		className: `max-w-xl`,
		children: (t, n) => (0, Q.jsx)(xf, {
			environment: t,
			update: n,
			t: e
		})
	});
}
var Cf = {
	en: {
		label: `Seat plan of hall 2`,
		tool: `Paint with`,
		screen: `Screen`,
		kinds: [
			{
				id: `seat`,
				label: `Seat`,
				look: `seat`,
				icon: `cinema.seat`
			},
			{
				id: `aisle`,
				label: `Aisle`,
				look: `aisle`
			},
			{
				id: `blocked`,
				label: `Blocked`,
				look: `blocked`,
				icon: `action.close`
			},
			{
				id: `wheelchair`,
				label: `Wheelchair space`,
				look: `special`,
				icon: `nav.accessibility`
			}
		],
		seat: (e, t, n) => `Row ${e}, seat ${t}, ${n}`
	},
	pl: {
		label: `Plan miejsc sali 2`,
		tool: `Maluj jako`,
		screen: `Ekran`,
		kinds: [
			{
				id: `seat`,
				label: `Miejsce`,
				look: `seat`,
				icon: `cinema.seat`
			},
			{
				id: `aisle`,
				label: `Przejście`,
				look: `aisle`
			},
			{
				id: `blocked`,
				label: `Zablokowane`,
				look: `blocked`,
				icon: `action.close`
			},
			{
				id: `wheelchair`,
				label: `Miejsce dla wózka`,
				look: `special`,
				icon: `nav.accessibility`
			}
		],
		seat: (e, t, n) => `Rząd ${e}, miejsce ${t}, ${n}`
	}
}, wf = {
	"0:4": `aisle`,
	"1:4": `aisle`,
	"2:4": `aisle`,
	"3:4": `aisle`,
	"4:4": `aisle`,
	"5:4": `aisle`,
	"5:0": `wheelchair`,
	"5:1": `wheelchair`,
	"2:7": `blocked`
};
function Tf() {
	let e = Cf[(0, X.useContext)(ie) === `pl` ? `pl` : `en`], [t, n] = (0, X.useState)(wf);
	return (0, Q.jsx)($d, {
		label: e.label,
		toolLabel: e.tool,
		screenLabel: e.screen,
		rows: 6,
		columns: 10,
		kinds: e.kinds,
		seatLabel: e.seat,
		value: t,
		onChange: n,
		name: `seats`
	});
}
var Ef = {
	en: {
		related: `Related issues`,
		relatedHint: `Shown under the issue as "Related". Up to four.`,
		author: `Author`,
		chosen: `Chosen issues`,
		chosenAuthor: `Chosen author`,
		remove: (e) => `Remove ${e}`,
		placeholder: `Search issues`,
		authorPlaceholder: `Search people`,
		empty: `No issue matches.`,
		emptyPeople: `No one matches.`,
		loading: `Searching issues`,
		areas: [
			`Sign-in`,
			`Search`,
			`Export`,
			`Import`,
			`Sidebar`,
			`Settings`,
			`Upload`,
			`Sync`
		],
		problems: [
			`is slow`,
			`fails offline`,
			`loses focus`,
			`needs a test`,
			`breaks on a phone`
		],
		project: {
			"Sign-in": `Id`,
			Search: `Docs`,
			Export: `Tracker`,
			Import: `Tracker`,
			Sidebar: `UI`,
			Settings: `Hub`,
			Upload: `Hub`,
			Sync: `Agent`
		}
	},
	pl: {
		related: `Powiązane zgłoszenia`,
		relatedHint: `Widoczne pod zgłoszeniem jako „Powiązane”. Najwyżej cztery.`,
		author: `Autor`,
		chosen: `Wybrane zgłoszenia`,
		chosenAuthor: `Wybrany autor`,
		remove: (e) => `Usuń ${e}`,
		placeholder: `Szukaj zgłoszeń`,
		authorPlaceholder: `Szukaj osób`,
		empty: `Żadne zgłoszenie nie pasuje.`,
		emptyPeople: `Nikt nie pasuje.`,
		loading: `Szukanie zgłoszeń`,
		areas: [
			`Logowanie`,
			`Wyszukiwanie`,
			`Eksport`,
			`Import`,
			`Panel boczny`,
			`Ustawienia`,
			`Przesyłanie`,
			`Synchronizacja`
		],
		problems: [
			`działa wolno`,
			`nie działa offline`,
			`gubi fokus`,
			`wymaga testu`,
			`psuje się na telefonie`
		],
		project: {
			Logowanie: `Id`,
			Wyszukiwanie: `Docs`,
			Eksport: `Tracker`,
			Import: `Tracker`,
			"Panel boczny": `UI`,
			Ustawienia: `Hub`,
			Przesyłanie: `Hub`,
			Synchronizacja: `Agent`
		}
	}
}, Df = [
	{
		id: `u1`,
		label: `Maja Wiśniewska`,
		description: `Maintainer`
	},
	{
		id: `u2`,
		label: `Jan Kowalczyk`,
		description: `Developer`
	},
	{
		id: `u3`,
		label: `Ola Zielińska`,
		description: `Designer`
	},
	{
		id: `u4`,
		label: `Piotr Łukasik`,
		description: `Developer`
	}
];
function Of(e) {
	return e.areas.flatMap((t, n) => e.problems.map((r, i) => ({
		id: `i-${n}-${i}`,
		label: `${t} ${r}`,
		description: e.project[t] ?? ``
	})));
}
function kf({ box: e }) {
	let t = Ef[(0, X.useContext)(ie) === `pl` ? `pl` : `en`], n = (0, X.useMemo)(() => Of(t), [t]), [r, i] = (0, X.useState)(() => n.slice(0, 2)), a = (0, X.useCallback)((e, t) => new Promise((r, i) => {
		let a = setTimeout(() => r(Fd(n, e).slice(0, 8)), 350);
		t.addEventListener(`abort`, () => {
			clearTimeout(a), i(Error(`aborted`));
		});
	}), [n]);
	return (0, Q.jsxs)(`div`, {
		className: `flex max-w-md min-w-0 flex-col gap-6`,
		children: [(0, Q.jsx)(Vd, {
			label: t.related,
			description: t.relatedHint,
			chosenLabel: t.chosen,
			removeLabel: t.remove,
			value: r,
			onChange: i,
			loadOptions: a,
			maxItems: 4,
			placeholder: t.placeholder,
			emptyLabel: t.empty,
			loadingLabel: t.loading,
			name: `related`,
			container: e
		}), (0, Q.jsx)(Vd, {
			label: t.author,
			chosenLabel: t.chosenAuthor,
			removeLabel: t.remove,
			options: Df,
			multiple: !1,
			defaultValue: Df.slice(0, 1),
			placeholder: t.authorPlaceholder,
			emptyLabel: t.emptyPeople,
			container: e
		})]
	});
}
var Af = [
	{
		id: `low`,
		label: `Low`
	},
	{
		id: `normal`,
		label: `Normal`
	},
	{
		id: `high`,
		label: `High`,
		description: `Shown at the top of the board`
	},
	{
		id: `urgent`,
		label: `Urgent`,
		description: `Notifies the whole team`,
		isDisabled: !0
	}
], jf = [
	{
		id: `bug`,
		label: `Bug`
	},
	{
		id: `design`,
		label: `Design`
	},
	{
		id: `docs`,
		label: `Documentation`
	},
	{
		id: `performance`,
		label: `Performance`
	},
	{
		id: `security`,
		label: `Security`
	}
];
function Mf() {
	let e = (0, X.useId)(), [t, n] = (0, X.useState)(!0), r = t ? [{
		fieldId: `${e}-title`,
		message: `Enter a title`
	}, {
		fieldId: `${e}-email`,
		message: `Enter an email address like name@example.com`
	}] : [];
	return (0, Q.jsxs)(`div`, {
		className: $,
		children: [
			(0, Q.jsx)(Mt, {
				title: `There are 2 problems with this form`,
				errors: r,
				autoFocus: !1,
				headingLevel: 4
			}),
			(0, Q.jsx)(Pt, {
				id: `${e}-title`,
				label: `Title`,
				isRequired: !0,
				isInvalid: t,
				errorMessage: `Enter a title`
			}),
			(0, Q.jsx)(Pt, {
				id: `${e}-email`,
				label: `Email`,
				type: `email`,
				isInvalid: t,
				errorMessage: `Enter an email address like name@example.com`,
				defaultValue: `dawid@`
			}),
			(0, Q.jsx)(H, {
				variant: `outline`,
				onPress: () => n((e) => !e),
				children: t ? `Clear the errors` : `Submit with errors`
			})
		]
	});
}
var Nf = [new File([`x`.repeat(48e3)], `brief.pdf`, { type: `application/pdf` })];
function Pf() {
	let [e, t] = (0, X.useState)(null);
	return (0, Q.jsxs)(`div`, {
		className: `flex flex-col gap-6`,
		children: [(0, Q.jsxs)(jt, {
			status: e,
			children: [(0, Q.jsx)(H, {
				variant: `outline`,
				onPress: () => t({
					tone: `danger`,
					message: `Could not save. Check your connection and try again.`
				}),
				children: `Fail`
			}), (0, Q.jsx)(H, {
				onPress: () => t({
					tone: `ok`,
					message: `Saved at 14:02`
				}),
				children: `Save changes`
			})]
		}), (0, Q.jsxs)(jt, {
			status: {
				tone: `warn`,
				message: `You have unsaved changes`
			},
			align: `between`,
			children: [(0, Q.jsx)(H, {
				variant: `ghost`,
				children: `Discard`
			}), (0, Q.jsx)(H, { children: `Save` })]
		})]
	});
}
var Ff = {
	title: `Forms`,
	status: `stable`,
	description: `Fields with one look and one message system: a label with a required or optional mark, help text, a status in the ok, info or warn tone, and an error with an icon. Every message is linked to its control, errors set aria-invalid, and a summary links to the fields after a failed submit. Built to WCAG 2.2 AA, from 320px up.`,
	pl: {
		title: `Formularze`,
		description: `Pola z jednym wyglądem i jednym systemem komunikatów: etykieta ze znakiem wymagane lub opcjonalne, tekst pomocy, status w tonie ok, info lub warn oraz błąd z ikoną. Każdy komunikat jest powiązany ze swoją kontrolką, błędy ustawiają aria-invalid, a po nieudanym wysłaniu podsumowanie linkuje do pól. Budowane z celem WCAG 2.2 AA, od 320 px.`
	},
	demos: [
		{
			name: `Field`,
			components: [`Field`],
			description: `Label, help, status and error around a control that is not one of this group, such as a native element or a widget from another library. Pick a ready field such as TextField when one fits.`,
			usage: `<Field label="Website" description="Shown on your profile." errorMessage={error}>
  {(control) => <input {...control} type="url" className="…" />}
</Field>`,
			accessibility: `The render function gets id, aria-describedby, aria-invalid and aria-required, so the label names the control and the help, status and error are read after it. The asterisk is hidden from screen readers, which hear "required" from aria-required. The status is an output element, a polite live region.`,
			pl: {
				description: `Etykieta, pomoc, status i błąd wokół kontrolki, która nie należy do tej grupy, takiej jak natywny element albo widżet z innej biblioteki. Wybierz gotowe pole, takie jak TextField, gdy któreś pasuje.`,
				accessibility: `Funkcja renderująca dostaje id, aria-describedby, aria-invalid i aria-required, więc etykieta nazywa kontrolkę, a pomoc, status i błąd są odczytywane po niej. Gwiazdka jest ukryta przed czytnikami ekranu, które słyszą „wymagane” z aria-required. Status jest elementem output, czyli regionem na żywo typu polite.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(hd, {
						label: `Website`,
						labelAside: `Optional link`,
						description: `Shown on your public profile.`,
						children: (e) => (0, Q.jsx)(`input`, {
							...e,
							type: `url`,
							placeholder: `https://`,
							className: de
						})
					}),
					(0, Q.jsx)(hd, {
						label: `Handle`,
						isRequired: !0,
						status: {
							tone: `ok`,
							message: `This handle is free`
						},
						children: (e) => (0, Q.jsx)(`input`, {
							...e,
							defaultValue: `dawid`,
							className: de
						})
					}),
					(0, Q.jsx)(hd, {
						label: `Project key`,
						isRequired: !0,
						requiredLabel: `required`,
						errorMessage: `Use 2 to 6 capital letters, such as WEB.`,
						children: (e) => (0, Q.jsx)(`input`, {
							...e,
							defaultValue: `web-1`,
							className: de
						})
					})
				]
			})
		},
		{
			name: `FormErrorSummary`,
			components: [`FormErrorSummary`],
			description: `The list of problems after a submit fails, placed at the top of the form. Use it with inline errors on each field, never instead of them.`,
			usage: `<FormErrorSummary
  title="There are 2 problems with this form"
  errors={[{ fieldId: 'title', message: 'Enter a title' }]}
/>`,
			accessibility: `It is an assertive alert and takes focus when it appears, so keyboard and screen reader users land on it after submitting. Each item is a link that moves focus to its field and scrolls it into view. The heading level is a prop, to fit the page outline. The demo keeps autoFocus off, so the gallery does not jump.`,
			pl: {
				description: `Lista problemów po nieudanym wysłaniu, umieszczona na górze formularza. Używaj jej razem z błędami przy każdym polu, nigdy zamiast nich.`,
				accessibility: `Jest komunikatem typu assertive i przejmuje fokus, gdy się pojawi, więc użytkownicy klawiatury i czytników ekranu trafiają na nią po wysłaniu. Każda pozycja jest linkiem, który przenosi fokus do swojego pola i przewija je do widoku. Poziom nagłówka jest propem, aby pasował do struktury strony. Przykład ma wyłączone autoFocus, aby galeria nie skakała.`
			},
			render: () => (0, Q.jsx)(Mf, {})
		},
		{
			name: `Input`,
			components: [`Input`],
			description: `The bare text box, for building a field from React Aria parts or for a Field around it. Most forms want TextField, which includes the label.`,
			usage: `<Field label="Domain">{(control) => <Input {...control} />}</Field>`,
			accessibility: `On its own it has no name: put it in a Field, a React Aria field, or give it an aria-label. Text is 16px under the sm breakpoint so iOS does not zoom in. The focus ring comes from the page defaults and stays visible in forced colours.`,
			pl: {
				description: `Samo pole tekstowe, do budowania pola z części React Aria albo dla Field wokół niego. Większość formularzy potrzebuje TextField, który zawiera etykietę.`,
				accessibility: `Samo nie ma nazwy: umieść je w Field, w polu React Aria albo nadaj mu aria-label. Tekst ma 16 px poniżej breakpointu sm, aby iOS nie powiększał widoku. Obwódka fokusa pochodzi z domyślnych stylów strony i pozostaje widoczna w trybie wymuszonych kolorów.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(hd, {
						label: `Domain`,
						description: `Without https://`,
						children: (e) => (0, Q.jsx)(Nt, {
							...e,
							placeholder: `docs.example.com`
						})
					}),
					(0, Q.jsx)(hd, {
						label: `Read only`,
						children: (e) => (0, Q.jsx)(Nt, {
							...e,
							readOnly: !0,
							value: `Fixed by your workspace`
						})
					}),
					(0, Q.jsx)(hd, {
						label: `Disabled`,
						children: (e) => (0, Q.jsx)(Nt, {
							...e,
							disabled: !0,
							value: `Not available`
						})
					})
				]
			})
		},
		{
			name: `TextField`,
			components: [`TextField`],
			description: `A labelled single-line field: names, titles, emails, URLs. It shows the four message tones: help in muted text, ok, info and warn with an icon, and the error.`,
			usage: `<TextField label="Email" type="email" isRequired
  errorMessage="Enter an email address like name@example.com" />`,
			accessibility: `The label, description, status and error are linked by React Aria; an invalid field sets aria-invalid and lists the error first. With isRequired and native validation the browser message shows on submit. Long words in messages wrap instead of overflowing.`,
			pl: {
				description: `Jednoliniowe pole z etykietą: imiona, tytuły, e-maile, adresy URL. Pokazuje cztery tony komunikatów: pomoc wyciszonym tekstem, ok, info i warn z ikoną oraz błąd.`,
				accessibility: `Etykieta, opis, status i błąd są powiązane przez React Aria; niepoprawne pole ustawia aria-invalid i wymienia błąd jako pierwszy. Z isRequired i natywną walidacją komunikat przeglądarki pokazuje się przy wysłaniu. Długie słowa w komunikatach się zawijają zamiast się przepełniać.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(Pt, {
						label: `Name`,
						description: `Shown to your team.`,
						placeholder: `Ada Lovelace`
					}),
					(0, Q.jsx)(Pt, {
						label: `Email`,
						type: `email`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Enter an email address like name@example.com`,
						defaultValue: `dawid@`
					}),
					(0, Q.jsx)(Pt, {
						label: `Username`,
						defaultValue: `dawid`,
						status: {
							tone: `ok`,
							message: `This username is free`
						}
					}),
					(0, Q.jsx)(Pt, {
						label: `Address`,
						defaultValue: `team@example.com`,
						status: {
							tone: `warn`,
							message: `Everyone in this group will get replies`
						}
					}),
					(0, Q.jsx)(Pt, {
						label: `Phone`,
						optionalLabel: `(optional)`,
						status: {
							tone: `info`,
							message: `Used only for sign-in codes`
						}
					}),
					(0, Q.jsx)(Pt, {
						label: `Workspace`,
						isDisabled: !0,
						defaultValue: `Skribly`
					})
				]
			})
		},
		{
			name: `Textarea`,
			components: [`Textarea`],
			description: `Multi-line text, such as a description or a note. Turn on monospace for Markdown or code, and add a counter when there is a limit.`,
			usage: "<Textarea label=\"Description\" maxLength={280}\n  formatCount={(count, max) => `${count} / ${max}`} />",
			accessibility: `The counter sits in the description, so it is read when the field gets focus rather than on every key. Resize stays vertical so the page never scrolls sideways.`,
			pl: {
				description: `Tekst wieloliniowy, taki jak opis albo notatka. Włącz monospace dla Markdowna albo kodu i dodaj licznik, gdy jest limit.`,
				accessibility: `Licznik jest w opisie, więc jest odczytywany, gdy pole dostaje fokus, a nie przy każdym klawiszu. Zmiana rozmiaru zostaje pionowa, aby strona nigdy nie przewijała się na boki.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(Zt, {
						label: `Summary`,
						description: `Plain text, shown in lists.`,
						maxLength: 140,
						defaultValue: `Rebuild the settings screen with the new fields.`,
						formatCount: (e, t) => `${e} / ${t}`
					}),
					(0, Q.jsx)(Zt, {
						label: `Description`,
						monospace: !0,
						rows: 5,
						placeholder: `## Steps to reproduce`,
						optionalLabel: `(optional)`
					}),
					(0, Q.jsx)(Zt, {
						label: `Reason`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Tell the reviewer why this change is needed.`
					})
				]
			})
		},
		{
			name: `Select`,
			components: [`Select`],
			description: `One choice from a list of up to about fifteen options. For more, or when people know what to type, a searchable combo box fits better.`,
			usage: `<Select label="Priority" placeholder="Choose a priority"
  items={[{ id: 'low', label: 'Low' }, { id: 'high', label: 'High' }]} />`,
			accessibility: `Space, Enter or the arrow keys open the list; typing a letter jumps to an option, also while closed. The chosen option has a check mark and bold text, not only a colour. Disabled options stay in the list and are skipped. The list is as wide as the trigger and never wider than the screen.`,
			pl: {
				description: `Jeden wybór z listy do około piętnastu opcji. Dla większej liczby albo gdy ludzie wiedzą, co wpisać, lepsze jest pole kombinowane z wyszukiwaniem.`,
				accessibility: `Spacja, Enter lub klawisze strzałek otwierają listę; wpisanie litery przeskakuje do opcji, także gdy lista jest zamknięta. Wybrana opcja ma znacznik i pogrubiony tekst, a nie tylko kolor. Wyłączone opcje zostają na liście i są pomijane. Lista ma szerokość elementu otwierającego i nigdy nie jest szersza niż ekran.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(Vt, {
						label: `Priority`,
						placeholder: `Choose a priority`,
						items: Af,
						container: e,
						description: `Urgent needs an owner.`
					}),
					(0, Q.jsx)(Vt, {
						label: `Status`,
						items: Af,
						defaultSelectedKey: `normal`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Pick a status that fits the board.`,
						container: e
					}),
					(0, Q.jsx)(Vt, {
						label: `Board`,
						placeholder: `No boards yet`,
						items: [],
						emptyLabel: `Create a board first`,
						container: e,
						isDisabled: !0
					})
				]
			}) })
		},
		{
			name: `MultiSelect`,
			components: [`MultiSelect`],
			description: `Several choices from a known list, such as labels or channels. For free text that becomes tags, use ChipInput.`,
			usage: `<MultiSelect label="Labels" items={labels}
  formatSelection={(names) => names.length > 2 ? \`\${names.length} labels\` : names.join(', ')} />`,
			accessibility: `The list stays open while choosing; Space or Enter toggles an option and Escape closes. Each row shows a check box glyph as well as the selected state React Aria announces. The trigger text is cut with an ellipsis, so give formatSelection a count for long choices.`,
			pl: {
				description: `Kilka wyborów ze znanej listy, takich jak etykiety albo kanały. Dla swobodnego tekstu, który zamienia się w tagi, użyj ChipInput.`,
				accessibility: `Lista zostaje otwarta podczas wybierania; Spacja lub Enter przełącza opcję, a Escape zamyka listę. Każdy wiersz pokazuje znak pola wyboru, a także stan zaznaczenia, który ogłasza React Aria. Tekst elementu otwierającego jest ucinany wielokropkiem, więc dla długich wyborów daj formatSelection liczbę.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [(0, Q.jsx)(Md, {
					label: `Labels`,
					placeholder: `No labels`,
					items: jf,
					defaultValue: [`bug`, `design`],
					container: e,
					formatSelection: (e) => e.length > 2 ? `${e.length} labels` : e.join(`, `)
				}), (0, Q.jsx)(Md, {
					label: `Notify`,
					items: jf,
					isInvalid: !0,
					errorMessage: `Choose at least one label.`,
					container: e
				})]
			}) })
		},
		{
			name: `Checkbox`,
			components: [`Checkbox`, `CheckboxGroup`],
			description: `A Checkbox is one yes or no answer saved with the form, such as accepting terms. A CheckboxGroup is several independent choices under one label.`,
			usage: `<CheckboxGroup label="Notify me about" defaultValue={['mentions']}>
  <Checkbox value="mentions">Mentions</Checkbox>
  <Checkbox value="reviews">Review requests</Checkbox>
</CheckboxGroup>`,
			accessibility: `Space toggles; the label is part of the target, so the row clears 24px. Checked shows a tick and indeterminate shows a dash, both kept in forced colours. A group has one label, one description and one error for the set.`,
			pl: {
				description: `Checkbox to jedna odpowiedź tak lub nie zapisana razem z formularzem, na przykład akceptacja regulaminu. CheckboxGroup to kilka niezależnych wyborów pod jedną etykietą.`,
				accessibility: `Spacja przełącza; etykieta jest częścią celu, więc wiersz przekracza 24 px. Zaznaczone pokazuje ptaszek, a stan pośredni kreskę, oba zachowane w trybie wymuszonych kolorów. Grupa ma jedną etykietę, jeden opis i jeden błąd dla całego zestawu.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsxs)(id, {
						label: `Notify me about`,
						description: `Sent to your email.`,
						defaultValue: [`mentions`],
						children: [
							(0, Q.jsx)(ae, {
								value: `mentions`,
								children: `Mentions`
							}),
							(0, Q.jsx)(ae, {
								value: `reviews`,
								description: `When someone asks you to look at a change.`,
								children: `Review requests`
							}),
							(0, Q.jsx)(ae, {
								value: `digest`,
								isDisabled: !0,
								children: `Weekly digest`
							})
						]
					}),
					(0, Q.jsx)(ae, {
						isIndeterminate: !0,
						children: `Select all issues in this column, including the ones hidden by the current filter`
					}),
					(0, Q.jsx)(ae, {
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Accept the terms to continue.`,
						children: `I accept the terms`
					})
				]
			})
		},
		{
			name: `RadioGroup`,
			components: [`Radio`, `RadioGroup`],
			description: `One choice from two to six options that should all be visible. For more, use Select.`,
			usage: `<RadioGroup label="Visibility" defaultValue="team">
  <Radio value="private">Only me</Radio>
  <Radio value="team">My team</Radio>
</RadioGroup>`,
			accessibility: `Tab enters the group at the chosen option; the arrow keys move and choose. The chosen option shows a dot, a shape that survives forced colours. A horizontal group wraps on a narrow screen.`,
			pl: {
				description: `Jeden wybór z dwóch do sześciu opcji, które mają być widoczne naraz. Dla większej liczby użyj Select.`,
				accessibility: `Tab wchodzi do grupy na wybranej opcji; klawisze strzałek przesuwają i wybierają. Wybrana opcja pokazuje kropkę, kształt, który przetrwa tryb wymuszonych kolorów. Grupa pozioma zawija się na wąskim ekranie.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsxs)(Ut, {
						label: `Visibility`,
						defaultValue: `team`,
						description: `You can change it later.`,
						children: [
							(0, Q.jsx)(Ht, {
								value: `private`,
								children: `Only me`
							}),
							(0, Q.jsx)(Ht, {
								value: `team`,
								description: `Everyone in Skribly team`,
								children: `My team`
							}),
							(0, Q.jsx)(Ht, {
								value: `public`,
								isDisabled: !0,
								children: `Anyone with the link`
							})
						]
					}),
					(0, Q.jsxs)(Ut, {
						label: `Density`,
						orientation: `horizontal`,
						defaultValue: `comfortable`,
						children: [(0, Q.jsx)(Ht, {
							value: `comfortable`,
							children: `Comfortable`
						}), (0, Q.jsx)(Ht, {
							value: `compact`,
							children: `Compact`
						})]
					}),
					(0, Q.jsxs)(Ut, {
						label: `Plan`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Choose a plan.`,
						children: [(0, Q.jsx)(Ht, {
							value: `free`,
							children: `Free`
						}), (0, Q.jsx)(Ht, {
							value: `team`,
							children: `Team`
						})]
					})
				]
			})
		},
		{
			name: `Switch`,
			components: [`Switch`],
			description: `An on and off setting that takes effect at once, with no save button. For a choice saved with a form, use Checkbox.`,
			usage: `<Switch defaultSelected onChange={setOn}>Sound on finish</Switch>`,
			accessibility: `It is announced as a switch with its on or off state. The knob moves and shows a tick when on, so the state is a position and a glyph. Forced colours keep the knob in system colours.`,
			pl: {
				description: `Ustawienie włączone i wyłączone, które działa od razu, bez przycisku zapisu. Dla wyboru zapisywanego z formularzem użyj Checkbox.`,
				accessibility: `Jest ogłaszany jako przełącznik z jego stanem włączony lub wyłączony. Gałka się przesuwa i po włączeniu pokazuje ptaszek, więc stan to pozycja i znak. Tryb wymuszonych kolorów zachowuje gałkę w kolorach systemowych.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(Xt, {
						defaultSelected: !0,
						children: `Sound when an agent finishes`
					}),
					(0, Q.jsx)(Xt, {
						description: `Pauses the animations and transitions of the app.`,
						children: `Reduce motion`
					}),
					(0, Q.jsx)(Xt, {
						labelPosition: `start`,
						children: `Show line numbers`
					}),
					(0, Q.jsx)(Xt, {
						isDisabled: !0,
						children: `Sync over mobile data`
					})
				]
			})
		},
		{
			name: `Range`,
			components: [`Range`],
			description: `A value on a scale where the exact number matters less than the feel, such as text size or a zoom level. Pass an array for two thumbs.`,
			usage: `<Range label="Text size" minValue={80} maxValue={160} step={10} defaultValue={100}
  formatOptions={{ style: 'unit', unit: 'percent' }} />`,
			accessibility: `Arrow keys step, Page Up and Page Down jump, Home and End reach the ends. The value is printed above the track and announced with its unit. The 20px thumb has a 24px hit area; two-thumb ranges need thumbLabels.`,
			pl: {
				description: `Wartość na skali, gdzie dokładna liczba ma mniejsze znaczenie niż wyczucie, na przykład rozmiar tekstu albo poziom powiększenia. Przekaż tablicę, aby mieć dwa uchwyty.`,
				accessibility: `Klawisze strzałek zmieniają o krok, Page Up i Page Down skaczą, Home i End docierają do końców. Wartość jest wypisana nad torem i ogłaszana z jednostką. Uchwyt 20 px ma pole trafienia 24 px; zakresy z dwoma uchwytami potrzebują thumbLabels.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(rt, {
						label: `Text size`,
						minValue: 80,
						maxValue: 160,
						step: 10,
						defaultValue: 100,
						showBounds: !0,
						formatOptions: { style: `percent` },
						description: `Scales the whole interface.`
					}),
					(0, Q.jsx)(rt, {
						label: `Timeout`,
						minValue: 0,
						maxValue: 5e3,
						step: 100,
						defaultValue: [800, 2400],
						thumbLabels: [`Minimum`, `Maximum`],
						formatOptions: {
							style: `unit`,
							unit: `millisecond`
						}
					}),
					(0, Q.jsx)(rt, {
						label: `Volume`,
						isDisabled: !0,
						defaultValue: 40
					})
				]
			})
		},
		{
			name: `FileInput`,
			components: [`FileInput`],
			description: `Attach files by picking, dropping or pasting them. It checks type and size and lists what was chosen with a remove button each.`,
			usage: `<FileInput label="Attachments" buttonLabel="Choose files" dropLabel="or drop them here"
  removeLabel={(file) => \`Remove \${file.name}\`} allowsMultiple acceptedFileTypes={['.pdf', 'image/*']} />`,
			accessibility: `The button opens the picker. The drop area has its own focus stop where keyboard drag and drop and pasting a copied file work. Files left out by type or size raise a polite warning; each remove button names its file.`,
			pl: {
				description: `Dołącz pliki, wybierając je, upuszczając albo wklejając. Sprawdza typ i rozmiar i wypisuje wybrane pliki, każdy z przyciskiem usuwania.`,
				accessibility: `Przycisk otwiera okno wyboru. Obszar upuszczania ma własny przystanek fokusa, na którym działa przeciąganie z klawiatury i wklejanie skopiowanego pliku. Pliki odrzucone przez typ albo rozmiar wywołują ostrzeżenie typu polite; każdy przycisk usuwania nazywa swój plik.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [(0, Q.jsx)(vd, {
					label: `Attachments`,
					buttonLabel: `Choose files`,
					dropLabel: `or drop them here`,
					removeLabel: (e) => `Remove ${e.name}`,
					description: `PDF or images, up to 5 MB each.`,
					acceptedFileTypes: [`.pdf`, `image/*`],
					maxFileSize: 5e6,
					allowsMultiple: !0,
					defaultFiles: Nf,
					rejectedMessage: (e) => `Left out: ${e.map((e) => e.name).join(`, `)}. Use PDF or images under 5 MB.`,
					formatCount: (e) => e === 1 ? `1 file chosen` : `${e} files chosen`
				}), (0, Q.jsx)(vd, {
					label: `Avatar`,
					buttonLabel: `Choose an image`,
					dropLabel: `or drop it here`,
					removeLabel: (e) => `Remove ${e.name}`,
					isRequired: !0,
					errorMessage: `Add an image to continue.`
				})]
			})
		},
		{
			name: `ColorInput`,
			components: [`ColorInput`],
			description: `A colour as a hex value, typed or picked. Presets keep choices within a palette, such as label or brand colours.`,
			usage: `<ColorInput label="Label colour" pickerLabel="Pick a colour" hueLabel="Hue"
  defaultValue="#d97706" swatches={['#d97706', '#2563eb']} swatchesLabel="Presets" />`,
			accessibility: `The hex field accepts typing and arrow keys. The swatch button opens a dialog with a 2D colour area, a hue slider and presets, all keyboard operable; the presets are a listbox named by the required swatchesLabel, and React Aria names each colour in words. The hex text says the value, so the swatch is never the only cue.`,
			pl: {
				description: `Kolor jako wartość szesnastkowa, wpisana albo wybrana. Gotowe kolory utrzymują wybór w obrębie palety, na przykład kolorów etykiet albo marki.`,
				accessibility: `Pole szesnastkowe przyjmuje wpisywanie i klawisze strzałek. Przycisk próbki otwiera okno z dwuwymiarowym obszarem koloru, suwakiem odcienia i gotowymi kolorami, wszystko obsługiwane z klawiatury; gotowe kolory są listą wyboru nazwaną przez wymagane swatchesLabel, a React Aria nazywa każdy kolor słowami. Tekst szesnastkowy podaje wartość, więc próbka nigdy nie jest jedyną wskazówką.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [(0, Q.jsx)(ld, {
					label: `Label colour`,
					pickerLabel: `Pick a colour`,
					areaLabel: `Saturation and brightness`,
					hueLabel: `Hue`,
					defaultValue: `#d97706`,
					swatches: [
						`#d97706`,
						`#b45309`,
						`#16a34a`,
						`#2563eb`,
						`#7c3aed`,
						`#db2777`
					],
					swatchesLabel: `Presets`,
					description: `Used for the label dot and its badge.`,
					container: e
				}), (0, Q.jsx)(ld, {
					label: `Accent`,
					pickerLabel: `Pick an accent`,
					hueLabel: `Hue`,
					defaultValue: `#2563eb`,
					isDisabled: !0,
					container: e
				})]
			}) })
		},
		{
			name: `DateInput`,
			components: [`DateInput`],
			description: `A day, typed segment by segment or picked in a calendar, such as a due date. The order of day, month and year follows the locale.`,
			usage: `<DateInput label="Due date" defaultValue={parseDate('2026-11-20')} />`,
			accessibility: `Each segment is a spin button: type digits or use the arrow keys, and Tab moves on. The calendar button opens a dialog where arrow keys move by day, Page Up and Page Down by month. Today is bold and underlined; the chosen day is filled.`,
			pl: {
				description: `Dzień wpisywany segment po segmencie albo wybierany w kalendarzu, na przykład termin. Kolejność dnia, miesiąca i roku zależy od ustawień regionalnych.`,
				accessibility: `Każdy segment jest polem z przyciskami zmiany wartości: wpisz cyfry albo użyj klawiszy strzałek, a Tab przechodzi dalej. Przycisk kalendarza otwiera okno, w którym klawisze strzałek przesuwają o dzień, a Page Up i Page Down o miesiąc. Dzisiejszy dzień jest pogrubiony i podkreślony; wybrany dzień jest wypełniony.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(pd, {
						label: `Due date`,
						defaultValue: oi(`2026-11-20`),
						description: `The board marks it red after this day.`,
						container: e
					}),
					(0, Q.jsx)(pd, {
						label: `Start date`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Pick a start date before the due date.`,
						container: e
					}),
					(0, Q.jsx)(pd, {
						label: `Created`,
						isDisabled: !0,
						defaultValue: oi(`2026-01-04`),
						container: e
					})
				]
			}) })
		},
		{
			name: `DateTimeInput`,
			components: [`DateTimeInput`],
			description: `A day and a time in one field, such as a reminder or a release. Pass a ZonedDateTime to show the time zone.`,
			usage: `<DateTimeInput label="Remind me" defaultValue={parseDateTime('2026-11-20T09:30')} />`,
			accessibility: `The hour and minute segments take digits or arrow keys; the hour cycle follows the locale unless hourCycle is set. The calendar stays open after picking a day, so the time can be checked before closing with Escape.`,
			pl: {
				description: `Dzień i godzina w jednym polu, na przykład przypomnienie albo wydanie. Przekaż ZonedDateTime, aby pokazać strefę czasową.`,
				accessibility: `Segmenty godziny i minuty przyjmują cyfry albo klawisze strzałek; cykl godzin zależy od ustawień regionalnych, chyba że ustawiono hourCycle. Kalendarz zostaje otwarty po wybraniu dnia, więc godzinę można sprawdzić przed zamknięciem klawiszem Escape.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [(0, Q.jsx)(md, {
					label: `Remind me`,
					defaultValue: si(`2026-11-20T09:30`),
					container: e
				}), (0, Q.jsx)(md, {
					label: `Release`,
					hourCycle: 24,
					status: {
						tone: `info`,
						message: `Times are in your local time zone`
					},
					container: e
				})]
			}) })
		},
		{
			name: `MoneyInput`,
			components: [`MoneyInput`],
			description: `An amount of money, typed and shown in the currency format of the locale with the decimals that currency has. The value is in major units, or in whole minor units with minorUnits, and null when empty. An optional currency choice sits beside the amount.`,
			usage: `<MoneyInput label="Amount" currency="PLN" value={amount} onChange={setAmount} />`,
			accessibility: `The amount is a text field: the arrow keys step it, and the formatted value with its currency is read out. Without allowNegative the minus sign cannot be typed. The currency choice is a separate labelled select, and each currency is named in the locale, not only by its code.`,
			pl: {
				description: `Kwota pieniędzy, wpisywana i pokazywana w formacie waluty danego języka, z liczbą miejsc po przecinku właściwą dla tej waluty. Wartość jest w jednostkach głównych albo z minorUnits w całych groszach lub centach, a puste pole daje null. Obok kwoty może stać wybór waluty.`,
				accessibility: `Kwota to pole tekstowe: klawisze strzałek zmieniają ją, a czytnik odczytuje sformatowaną wartość z walutą. Bez allowNegative nie da się wpisać minusa. Wybór waluty to osobne pole wyboru z etykietą, a każda waluta ma nazwę w danym języku, nie tylko kod.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(ff, { box: e }),
					(0, Q.jsx)(jd, {
						label: `Donation`,
						currency: `EUR`,
						defaultValue: 1250,
						minorUnits: !0
					}),
					(0, Q.jsx)(jd, {
						label: `Correction`,
						currency: `JPY`,
						allowNegative: !0,
						isInvalid: !0,
						errorMessage: `Enter the amount from the expense report.`
					})
				]
			}) })
		},
		{
			name: `UnitInput`,
			components: [`UnitInput`],
			description: `A measure, typed and shown with its unit in the format of the locale. The value is a number in the unit that is set, and null when empty. An optional unit choice sits beside it, limited to units of the same kind (mass, length, volume); picking one converts the value.`,
			usage: `<UnitInput label="Weight" unit="kilogram" value={weight} onChange={setWeight} />`,
			accessibility: `The measure is a text field: the arrow keys step it, and the formatted value with its unit is read out. Without allowNegative the minus sign cannot be typed. The unit choice is a separate labelled select, each unit named short and in full in the locale; it is locked while the field is read-only or disabled.`,
			pl: {
				description: `Wymiar lub waga, wpisywane i pokazywane z jednostką w formacie danego języka. Wartość to liczba w ustawionej jednostce, a puste pole daje null. Obok może stać wybór jednostki, ograniczony do jednostek tego samego rodzaju (masa, długość, objętość); wybór innej przelicza wartość.`,
				accessibility: `Wymiar to pole tekstowe: klawisze strzałek zmieniają go, a czytnik odczytuje sformatowaną wartość z jednostką. Bez allowNegative nie da się wpisać minusa. Wybór jednostki to osobne pole wyboru z etykietą, a każda jednostka ma nazwę krótką i pełną w danym języku; jest zablokowany, gdy pole jest tylko do odczytu lub wyłączone.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(mf, { box: e }),
					(0, Q.jsx)(cf, {
						label: `Width`,
						unit: `centimeter`,
						defaultValue: 30,
						unitDisplay: `long`
					}),
					(0, Q.jsx)(cf, {
						label: `Volume`,
						unit: `liter`,
						isReadOnly: !0,
						defaultValue: .75
					}),
					(0, Q.jsx)(cf, {
						label: `Height`,
						unit: `centimeter`,
						isInvalid: !0,
						errorMessage: `Enter a height in centimetres.`
					})
				]
			}) })
		},
		{
			name: `KeyValueEditor`,
			components: [`KeyValueEditor`],
			description: `Pairs of a name and a value, such as the metadata of a project, the variables of an environment or the headers of a webhook. Add and remove rows; a name used twice is marked with a message, and the pairs go into a form as JSON in a hidden input when the editor has a name. The second editor is read-only.`,
			usage: "<KeyValueEditor label=\"Project metadata\" keyLabel=\"Name\" valueLabel=\"Value\"\n  addLabel=\"Add attribute\" removeLabel={(key) => `Remove the attribute ${key}`}\n  duplicateMessage={(key) => `The name ${key} is used twice.`} value={pairs} onChange={setPairs} name=\"attributes\" />",
			accessibility: `A fieldset named by its legend; with rowLabel each pair is a group with its own name, and every field is labelled. Add puts the focus in the new name; remove hands it to the next pair, or to the add button after the last. A duplicate name sets aria-invalid on its field and describes it with the message, which has an icon and words. The column headings are visual only, because every field carries its own label.`,
			pl: {
				description: `Pary nazwy i wartości, na przykład metadane projektu, zmienne środowiska albo nagłówki webhooka. Dodawaj i usuwaj wiersze; nazwa użyta dwa razy jest oznaczona komunikatem, a gdy edytor ma name, pary trafiają do formularza jako JSON w ukrytym polu. Drugi edytor jest tylko do odczytu.`,
				accessibility: `Grupa pól nazwana legendą; z rowLabel każda para jest grupą z własną nazwą, a każde pole ma etykietę. Dodanie przenosi fokus do nowej nazwy; usunięcie oddaje go następnej parze albo przyciskowi dodawania po ostatniej. Powtórzona nazwa ustawia aria-invalid na swoim polu i opisuje je komunikatem z ikoną i słowami. Nagłówki kolumn są tylko wizualne, bo każde pole ma własną etykietę.`
			},
			render: () => (0, Q.jsx)(gf, {})
		},
		{
			name: `RelationPicker`,
			components: [`RelationPicker`],
			description: `Links a record to other records: the related issues of an issue, the author of a change, the labels of a project. It searches a list you give or asks your loader, which gets the query and an abort signal after a short pause; chosen records become chips and leave the list. The first field allows four related issues from a list of forty that answers after a delay; the second takes one author.`,
			usage: `<RelationPicker label="Related issues" chosenLabel="Chosen issues"
  removeLabel={(issue) => \`Remove \${issue}\`} value={related} onChange={setRelated}
  loadOptions={(query, signal) => api.issues.search(query, { signal })} maxItems={4}
  emptyLabel="No issue matches." loadingLabel="Searching issues" name="related" />`,
			accessibility: `A labelled combobox: typing filters, the arrow keys move through the records, Enter chooses one and empties the field for the next, and Escape closes the list. Letters with Polish diacritics match without them. The chosen records are a named grid of chips; Delete, Backspace or the named button removes one, and focus returns to the field when the last goes. "Searching" is said politely while the loader works, and the empty and error texts appear in the open list.`,
			pl: {
				description: `Łączy rekord z innymi rekordami: zgłoszenia powiązane ze zgłoszeniem, autora zmiany, etykiety projektu. Przeszukuje podaną listę albo pyta Twój loader, który po krótkiej przerwie dostaje zapytanie i sygnał przerwania; wybrane rekordy stają się chipami i znikają z listy. Pierwsze pole pozwala na cztery powiązane zgłoszenia z listy czterdziestu, która odpowiada z opóźnieniem; drugie przyjmuje jednego autora.`,
				accessibility: `Pole kombi z etykietą: wpisywanie filtruje, klawisze strzałek przechodzą po rekordach, Enter wybiera jeden i czyści pole dla następnego, a Escape zamyka listę. Litery z polskimi znakami pasują też bez nich. Wybrane rekordy są nazwaną siatką chipów; Delete, Backspace albo nazwany przycisk usuwa jeden, a fokus wraca do pola, gdy znika ostatni. Podczas pracy loadera odczytywane jest „Szukanie”, a teksty pustego wyniku i błędu pojawiają się w otwartej liście.`
			},
			render: () => (0, Q.jsx)(uf, { children: (e) => (0, Q.jsx)(kf, { box: e }) })
		},
		{
			name: `RepeaterField`,
			components: [`RepeaterField`],
			description: `A group of fields that repeats, such as the environments of a project, the dates of an event or the questions of a form. The app draws the fields of one item and gets the whole list back after every change; items can be added, removed and moved, between a minimum and a maximum.`,
			usage: `<RepeaterField label="Environments" items={environments} onChange={setEnvironments} getKey={(e) => e.id}
  create={() => ({ id: crypto.randomUUID(), name: '' })} min={1} max={6}
  labels={{ item: (i) => \`Environment \${i + 1}\`, add: 'Add environment', remove: (i) => \`Remove environment \${i + 1}\` }}>
  {(environment, update) => <TextField label="Name" value={environment.name} onChange={(name) => update({ ...environment, name })} />}
</RepeaterField>`,
			accessibility: `A fieldset named by its legend, with an ordered list of items; each item is a region named by its heading. Add puts the focus in the first field of the new item; remove hands it to the next item, or to the add button after the last; the move buttons keep it on the moved item. The removal and the new place are said in a polite status. Remove is off at the minimum and add at the maximum.`,
			pl: {
				description: `Grupa pól, która się powtarza, na przykład środowiska projektu, terminy wydarzenia albo pytania formularza. Aplikacja rysuje pola jednej pozycji i po każdej zmianie dostaje całą listę; pozycje można dodawać, usuwać i przesuwać, między minimum a maksimum.`,
				accessibility: `Grupa pól nazwana legendą, z uporządkowaną listą pozycji; każda pozycja jest regionem nazwanym swoim nagłówkiem. Dodanie przenosi fokus do pierwszego pola nowej pozycji; usunięcie oddaje go następnej pozycji albo przyciskowi dodawania po ostatniej; przyciski przesuwania zostawiają go na przesuniętej pozycji. Usunięcie i nowe miejsce są odczytywane w statusie typu polite. Usuwanie jest wyłączone przy minimum, a dodawanie przy maksimum.`
			},
			render: () => (0, Q.jsx)(Sf, {})
		},
		{
			name: `SeatMapEditor`,
			components: [`SeatMapEditor`],
			description: `The seat plan of a room, such as a lecture hall or a cinema. Pick a kind and paint it on a seat with a press, a drag across seats, or Enter after moving with the arrow keys; the first kind is the default of every seat. The counts per kind sit under the plan, and the plan goes into a form as JSON when the editor has a name.`,
			usage: "<SeatMapEditor label=\"Seat plan of hall 2\" toolLabel=\"Paint with\" screenLabel=\"Screen\"\n  rows={6} columns={10} kinds={kinds} value={plan} onChange={setPlan} name=\"seats\"\n  seatLabel={(row, seat, kind) => `Row ${row}, seat ${seat}, ${kind}`} />",
			accessibility: `The kind picker is a radio group. The plan is a named grid: the arrow keys, Home and End move between seats, and Enter or Space paints the focused seat. Every seat is named with its row, number and kind, and every kind has a word and, where given, a glyph as well as a look, so it never rests on colour. The row letters and seat numbers are visual only, because each seat says them. The counts are said politely after a change.`,
			pl: {
				description: `Plan miejsc sali, na przykład sali wykładowej albo kina. Wybierz rodzaj i maluj go na miejscu naciśnięciem, przeciągnięciem po miejscach albo Enterem po przejściu klawiszami strzałek; pierwszy rodzaj jest domyślny dla każdego miejsca. Liczby miejsc każdego rodzaju są pod planem, a gdy edytor ma name, plan trafia do formularza jako JSON.`,
				accessibility: `Wybór rodzaju jest grupą przycisków radiowych. Plan jest nazwaną siatką: klawisze strzałek, Home i End przechodzą między miejscami, a Enter albo spacja maluje miejsce z fokusem. Każde miejsce ma nazwę z rzędem, numerem i rodzajem, a każdy rodzaj ma słowo i, jeśli podano, znak oprócz wyglądu, więc nigdy nie opiera się na samym kolorze. Litery rzędów i numery miejsc są tylko wizualne, bo każde miejsce je podaje. Po zmianie liczby są odczytywane w statusie typu polite.`
			},
			render: () => (0, Q.jsx)(Tf, {})
		},
		{
			name: `SearchField`,
			components: [`SearchField`],
			description: `Text that filters or searches, with a clear button and an optional key hint. Without a visible label give it an aria-label.`,
			usage: `<SearchField aria-label="Search issues" placeholder="Search issues" shortcut="/" />`,
			accessibility: `It is a searchbox: Escape clears it and Enter submits. The clear button has a name and shows only when there is text. While loading, loadingLabel is announced politely; the spinner stops when reduced motion is on.`,
			pl: {
				description: `Tekst, który filtruje albo wyszukuje, z przyciskiem czyszczenia i opcjonalną podpowiedzią klawisza. Bez widocznej etykiety nadaj mu aria-label.`,
				accessibility: `Jest polem searchbox: Escape je czyści, a Enter wysyła. Przycisk czyszczenia ma nazwę i pokazuje się tylko wtedy, gdy jest tekst. Podczas ładowania loadingLabel jest ogłaszane w trybie polite; wskaźnik zatrzymuje się przy ograniczonym ruchu.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(at, {
						"aria-label": `Search issues`,
						placeholder: `Search issues`,
						shortcut: `/`,
						clearLabel: `Clear search`
					}),
					(0, Q.jsx)(at, {
						label: `Find a member`,
						defaultValue: `dawid`,
						isLoading: !0,
						loadingLabel: `Searching`,
						clearLabel: `Clear search`
					}),
					(0, Q.jsx)(at, {
						label: `Filter`,
						isDisabled: !0,
						placeholder: `Nothing to filter`
					})
				]
			})
		},
		{
			name: `InputWithIcon`,
			components: [`InputWithIcon`],
			description: `A text field with a leading icon and optional end text, such as a unit or a domain. The icon is a hint, never the label.`,
			usage: `<InputWithIcon label="Website" icon={<Icon name="nav.web" />} placeholder="example.com" />`,
			accessibility: `The icon is hidden from screen readers and the end text is plain text after the input, so the label must say everything. Long values scroll inside the box.`,
			pl: {
				description: `Pole tekstowe z ikoną na początku i opcjonalnym tekstem na końcu, takim jak jednostka albo domena. Ikona jest wskazówką, nigdy etykietą.`,
				accessibility: `Ikona jest ukryta przed czytnikami ekranu, a tekst na końcu to zwykły tekst po polu, więc etykieta musi powiedzieć wszystko. Długie wartości przewijają się wewnątrz pola.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [
					(0, Q.jsx)(bd, {
						label: `Website`,
						icon: (0, Q.jsx)(j, { name: `nav.web` }),
						placeholder: `example.com`
					}),
					(0, Q.jsx)(bd, {
						label: `Subdomain`,
						icon: (0, Q.jsx)(j, { name: `action.link` }),
						end: `.skribly.pl`,
						defaultValue: `docs`
					}),
					(0, Q.jsx)(bd, {
						label: `Handle`,
						icon: (0, Q.jsx)(j, { name: `content.mention` }),
						isInvalid: !0,
						errorMessage: `Use letters, digits and dashes.`,
						defaultValue: `dawid w`
					})
				]
			})
		},
		{
			name: `ChipInput`,
			components: [`ChipInput`],
			description: `Free text that turns into removable chips, such as topics or email addresses. For a fixed list of options, use MultiSelect.`,
			usage: `<ChipInput label="Topics" removeLabel="Remove" defaultValue={['design']}
  duplicateMessage={(chip) => \`"\${chip}" is already in the list\`} />`,
			accessibility: `Enter or a comma adds a chip, and pasting a list splits it. The chips are one tab stop: arrow keys move, Delete or Backspace removes, and each remove button reads "Remove" and the chip. Backspace in the empty box moves to the last chip; a duplicate raises a polite warning.`,
			pl: {
				description: `Swobodny tekst, który zamienia się w chipy z możliwością usunięcia, takie jak tematy albo adresy e-mail. Dla stałej listy opcji użyj MultiSelect.`,
				accessibility: `Enter albo przecinek dodaje chip, a wklejenie listy ją dzieli. Chipy są jednym przystankiem w kolejności Tab: klawisze strzałek przesuwają, Delete lub Backspace usuwa, a każdy przycisk usuwania odczytuje „Remove” i chip. Backspace w pustym polu przechodzi do ostatniego chipa; duplikat wywołuje ostrzeżenie typu polite.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: $,
				children: [(0, Q.jsx)(sd, {
					label: `Topics`,
					description: `Press Enter or type a comma after each topic.`,
					removeLabel: `Remove`,
					defaultValue: [
						`design`,
						`accessibility`,
						`a-very-long-topic-name-that-has-to-truncate-inside-its-chip`
					],
					placeholder: `Add a topic`,
					duplicateMessage: (e) => `"${e}" is already in the list`
				}), (0, Q.jsx)(sd, {
					label: `Invite`,
					removeLabel: `Remove`,
					isRequired: !0,
					errorMessage: `Add at least one email address.`,
					placeholder: `name@example.com`
				})]
			})
		},
		{
			name: `SettingRow`,
			components: [`SettingRow`],
			description: `One line of a settings list: the title and explanation on the left, any control on the right. On a narrow screen the control moves below.`,
			usage: `<SettingRow title="Interface language" description="Applies after a reload.">
  {(control) => <select {...control}>…</select>}
</SettingRow>`,
			accessibility: `Pass a function to get aria-labelledby and aria-describedby for the control, so the row title names it. Rows are separated by a border, not only by spacing.`,
			pl: {
				description: `Jedna linia listy ustawień: tytuł i objaśnienie po lewej, dowolna kontrolka po prawej. Na wąskim ekranie kontrolka przechodzi pod spód.`,
				accessibility: `Przekaż funkcję, aby dostać aria-labelledby i aria-describedby dla kontrolki, dzięki czemu tytuł wiersza ją nazywa. Wiersze są rozdzielone ramką, a nie tylko odstępem.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: `max-w-xl rounded-lg border border-border bg-surface px-4`,
				children: [(0, Q.jsx)(ef, {
					title: `Interface language`,
					description: `Applies to menus and messages after a reload.`,
					children: (e) => (0, Q.jsxs)(`select`, {
						...e,
						defaultValue: `en`,
						className: `${de} w-auto pr-8`,
						children: [(0, Q.jsx)(`option`, {
							value: `en`,
							children: `English`
						}), (0, Q.jsx)(`option`, {
							value: `pl`,
							children: `Polski`
						})]
					})
				}), (0, Q.jsx)(ef, {
					title: `Defaults`,
					description: `Restores every setting in this section.`,
					children: (0, Q.jsx)(H, {
						variant: `outline`,
						size: `sm`,
						children: `Restore defaults`
					})
				})]
			})
		},
		{
			name: `ToggleRow`,
			components: [`ToggleRow`],
			description: `A settings line that is one switch, such as a reader preference. It takes effect at once.`,
			usage: `<ToggleRow title="Underline links" description="Links stand out by more than colour." />`,
			accessibility: `The title and the switch are one wide target. The switch is named by the title and described by the text below it, and announces on or off.`,
			pl: {
				description: `Linia ustawień, która jest jednym przełącznikiem, na przykład preferencja czytelnika. Działa od razu.`,
				accessibility: `Tytuł i przełącznik są jednym szerokim celem. Przełącznik jest nazwany tytułem i opisany tekstem pod nim, a ogłasza stan włączony lub wyłączony.`
			},
			render: () => (0, Q.jsxs)(`div`, {
				className: `max-w-xl rounded-lg border border-border bg-surface px-4`,
				children: [
					(0, Q.jsx)(tf, {
						title: `High contrast`,
						description: `Strengthens text and borders in the day and night themes.`
					}),
					(0, Q.jsx)(tf, {
						title: `Underline links`,
						description: `Links stand out by more than colour.`,
						defaultSelected: !0
					}),
					(0, Q.jsx)(tf, {
						title: `Strong focus ring`,
						description: `A thick outline around the element chosen with the keyboard.`
					}),
					(0, Q.jsx)(tf, {
						title: `Sync settings`,
						description: `Needs a signed-in account.`,
						isDisabled: !0
					})
				]
			})
		},
		{
			name: `FormActions`,
			components: [`FormActions`],
			description: `The button row at the end of a form, with the result of the last submit. Put the main button last.`,
			usage: `<FormActions status={{ tone: 'ok', message: 'Saved' }}>
  <Button variant="outline">Cancel</Button>
  <Button type="submit">Save</Button>
</FormActions>`,
			accessibility: `A failed save is an assertive alert; ok, info and warn messages are polite. Each message has an icon and words. Both regions stay mounted, so a message that appears later is announced. Buttons stack at full width on a narrow screen with the main one on top.`,
			pl: {
				description: `Rząd przycisków na końcu formularza, z wynikiem ostatniego wysłania. Główny przycisk umieść jako ostatni.`,
				accessibility: `Nieudany zapis jest komunikatem typu assertive; komunikaty ok, info i warn są typu polite. Każdy komunikat ma ikonę i słowa. Oba regiony zostają zamontowane, więc komunikat, który pojawia się później, jest ogłaszany. Na wąskim ekranie przyciski układają się w stos na pełną szerokość, z głównym na górze.`
			},
			render: () => (0, Q.jsx)(Pf, {})
		}
	]
};
export { lf as t };

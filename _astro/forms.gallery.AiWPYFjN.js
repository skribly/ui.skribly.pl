import { n as e, r as t } from "./rolldown-runtime.BLXQ4ufn.js";
import { $ as N, $t as ne, At as i, Ct as a, D as o, E as s, F as c, Gt as l, H as u, Ht as d, I as f, Jt as p, L as m, M as h, Mt as g, N as _, P as v, Pt as y, T as b, Tt as x, Ut as S, Vt as C, Wt as w, X as T, Xt as E, Yt as D, Z as O, Zt as k, _ as A, d as j, en as M, g as n, it as P, j as F, k as I, kt as L, nn as R, qt as z, tt as B, v as ee, x as te, y as V } from "./useOverflow.B66oVrUV.js";
import { n as r, t as re } from "./react-dom.D67QX-DD.js";
import { a as ie } from "./doc.BrzFd5Td.js";
import { t as H } from "./Button.BowyvRdH.js";
import { t as ae } from "./Checkbox._k2HYcSJ.js";
import { n as oe } from "./Checkbox.Dzyh568_.js";
import { a as se, c as ce, d as le, f as ue, l as de, m as fe, n as U, o as pe, p as W, r as me, s as he, t as ge, u as _e } from "./styles.Cf-t-_1x.js";
import { n as et, r as tt, t as nt } from "./TagGroup.D6XhNvkb.js";
import { i as rt, n as it, r as at, t as ot } from "./useLocalizedStringFormatter.AOiQPsR6.js";
import { r as st, t as ct } from "./useFormReset.6gptUsZy.js";
import { t as lt } from "./useMove.Di13k7fz.js";
import { n as ut, t as dt } from "./VisuallyHidden.BbnccEVX.js";
import { t as ft } from "./useControlledState.CEBVubR6.js";
import { n as pt, t as mt } from "./Group.Bu8pTxgc.js";
import { n as ht, r as gt } from "./useTextField.Cx9944x6.js";
import { n as _t, t as en } from "./Text.h36NFjvb.js";
import { a as tn, i as nn, n as rn, o as an, r as on, s as sn, t as cn } from "./NumberField.BeRlPz0b.js";
import { c as ln, i as un, n as dn, o as fn, t as pn } from "./useFormValidation.Op5tptm0.js";
import { a as mn, c as hn, i as gn, l as _n, n as er, o as tr, r as nr, s as rr, t as ir } from "./Range.CKNayju2.js";
import { n as ar, t as or } from "./SearchField.CmMFZEGn.js";
import { i as sr, t as cr } from "./ListBox.DpyfXM7Z.js";
import { d as lr, i as ur, n as dr, r as fr, t as pr, u as mr, v as hr, y as gr } from "./Dialog.DW1XNDfu.js";
import { n as _r, r as ei, t as ti } from "./useDateFormatter.Df062mD2.js";
import { t as ni } from "./useUpdateEffect.ENjwACy3.js";
import { l as ri } from "./useLoadMoreSentinel.BjxyiktT.js";
import { h as ii, m as ai } from "./useCollection.B72urF6F.js";
import { i as oi, r as si } from "./FocusScope.DUyiifMt.js";
import { t as ci } from "./useEvent.CgKw39Dc.js";
import { t as li } from "./useFilter.DXmnHvr3.js";
import { t as ui } from "./useOverlayTriggerState.WnjWp6S5.js";
import { t as di } from "./DropZone.qgzuH79h.js";
import { t as fi } from "./FileTrigger.Cpq3KqZx.js";
import { x as pi } from "./useDrop.rI9qI3Ty.js";
import { t as mi } from "./FormActions.CeFp0c1K.js";
import { t as hi } from "./FormErrorSummary.Qn5Zus2_.js";
import { n as gi, t as _i } from "./TextField.DSMwerz7.js";
import { t as ea } from "./TextField.BqOBg4tw.js";
import { t as ta } from "./IconButton.BjJkKtVw.js";
import { a as na, i as ra, n as ia, r as aa, t as oa } from "./Select.BockZKcE.js";
import { n as sa, t as ca } from "./RadioGroup.D94Dcxx1.js";
import { t as la } from "./ComboBox.D1lpsMl4.js";
import { t as ua } from "./NudgeButtons.CTS6804_.js";
import { n as da, r as fa } from "./GridList.WnqZ7Zdt.js";
import { t as pa } from "./Segmented.iRyBeQZG.js";
import { n as ma, t as ha } from "./Switch.B7sic2BX.js";
import { t as ga } from "./Textarea.xf54hNKO.js";
import { n as _a, t as eo } from "./Switch.a6Fk-U6G.js";
var to = {};
to = {
	dateRange: (e) => `${e.startDate} إلى ${e.endDate}`,
	dateSelected: (e) => `${e.date} المحدد`,
	finishRangeSelectionPrompt: `انقر لإنهاء عملية تحديد نطاق التاريخ`,
	maximumDate: `آخر تاريخ متاح`,
	minimumDate: `أول تاريخ متاح`,
	next: `التالي`,
	previous: `السابق`,
	selectedDateDescription: (e) => `تاريخ محدد: ${e.date}`,
	selectedRangeDescription: (e) => `المدى الزمني المحدد: ${e.dateRange}`,
	startRangeSelectionPrompt: `انقر لبدء عملية تحديد نطاق التاريخ`,
	todayDate: (e) => `اليوم، ${e.date}`,
	todayDateSelected: (e) => `اليوم، ${e.date} محدد`
};
var no = {};
no = {
	dateRange: (e) => `${e.startDate} до ${e.endDate}`,
	dateSelected: (e) => `Избрано е ${e.date}`,
	finishRangeSelectionPrompt: `Натиснете, за да довършите избора на времеви интервал`,
	maximumDate: `Последна налична дата`,
	minimumDate: `Първа налична дата`,
	next: `Напред`,
	previous: `Назад`,
	selectedDateDescription: (e) => `Избрана дата: ${e.date}`,
	selectedRangeDescription: (e) => `Избран диапазон: ${e.dateRange}`,
	startRangeSelectionPrompt: `Натиснете, за да пристъпите към избора на времеви интервал`,
	todayDate: (e) => `Днес, ${e.date}`,
	todayDateSelected: (e) => `Днес, ${e.date} са избрани`
};
var ro = {};
ro = {
	dateRange: (e) => `${e.startDate} až ${e.endDate}`,
	dateSelected: (e) => `Vybráno ${e.date}`,
	finishRangeSelectionPrompt: `Kliknutím dokončíte výběr rozsahu dat`,
	maximumDate: `Poslední dostupné datum`,
	minimumDate: `První dostupné datum`,
	next: `Další`,
	previous: `Předchozí`,
	selectedDateDescription: (e) => `Vybrané datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrané období: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknutím zahájíte výběr rozsahu dat`,
	todayDate: (e) => `Dnes, ${e.date}`,
	todayDateSelected: (e) => `Dnes, vybráno ${e.date}`
};
var io = {};
io = {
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
var ao = {};
ao = {
	dateRange: (e) => `${e.startDate} bis ${e.endDate}`,
	dateSelected: (e) => `${e.date} ausgewählt`,
	finishRangeSelectionPrompt: `Klicken, um die Auswahl des Datumsbereichs zu beenden`,
	maximumDate: `Letztes verfügbares Datum`,
	minimumDate: `Erstes verfügbares Datum`,
	next: `Weiter`,
	previous: `Zurück`,
	selectedDateDescription: (e) => `Ausgewähltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgewählter Bereich: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klicken, um die Auswahl des Datumsbereichs zu beginnen`,
	todayDate: (e) => `Heute, ${e.date}`,
	todayDateSelected: (e) => `Heute, ${e.date} ausgewählt`
};
var oo = {};
oo = {
	dateRange: (e) => `${e.startDate} έως ${e.endDate}`,
	dateSelected: (e) => `Επιλέχθηκε ${e.date}`,
	finishRangeSelectionPrompt: `Κάντε κλικ για να ολοκληρώσετε την επιλογή εύρους ημερομηνιών`,
	maximumDate: `Τελευταία διαθέσιμη ημερομηνία`,
	minimumDate: `Πρώτη διαθέσιμη ημερομηνία`,
	next: `Επόμενο`,
	previous: `Προηγούμενο`,
	selectedDateDescription: (e) => `Επιλεγμένη ημερομηνία: ${e.date}`,
	selectedRangeDescription: (e) => `Επιλεγμένο εύρος: ${e.dateRange}`,
	startRangeSelectionPrompt: `Κάντε κλικ για να ξεκινήσετε την επιλογή εύρους ημερομηνιών`,
	todayDate: (e) => `Σήμερα, ${e.date}`,
	todayDateSelected: (e) => `Σήμερα, επιλέχτηκε ${e.date}`
};
var so = {};
so = {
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
var co = {};
co = {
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
var lo = {};
lo = {
	dateRange: (e) => `${e.startDate} kuni ${e.endDate}`,
	dateSelected: (e) => `${e.date} valitud`,
	finishRangeSelectionPrompt: `Klõpsake kuupäevavahemiku valimise lõpetamiseks`,
	maximumDate: `Viimane saadaolev kuupäev`,
	minimumDate: `Esimene saadaolev kuupäev`,
	next: `Järgmine`,
	previous: `Eelmine`,
	selectedDateDescription: (e) => `Valitud kuupäev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klõpsake kuupäevavahemiku valimiseks`,
	todayDate: (e) => `Täna, ${e.date}`,
	todayDateSelected: (e) => `Täna, ${e.date} valitud`
};
var uo = {};
uo = {
	dateRange: (e) => `${e.startDate} – ${e.endDate}`,
	dateSelected: (e) => `${e.date} valittu`,
	finishRangeSelectionPrompt: `Lopeta päivämääräalueen valinta napsauttamalla tätä.`,
	maximumDate: `Viimeinen varattavissa oleva päivämäärä`,
	minimumDate: `Ensimmäinen varattavissa oleva päivämäärä`,
	next: `Seuraava`,
	previous: `Edellinen`,
	selectedDateDescription: (e) => `Valittu päivämäärä: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikaväli: ${e.dateRange}`,
	startRangeSelectionPrompt: `Aloita päivämääräalueen valinta napsauttamalla tätä.`,
	todayDate: (e) => `Tänään, ${e.date}`,
	todayDateSelected: (e) => `Tänään, ${e.date} valittu`
};
var fo = {};
fo = {
	dateRange: (e) => `${e.startDate} à ${e.endDate}`,
	dateSelected: (e) => `${e.date} sélectionné`,
	finishRangeSelectionPrompt: `Cliquer pour finir de sélectionner la plage de dates`,
	maximumDate: `Dernière date disponible`,
	minimumDate: `Première date disponible`,
	next: `Suivant`,
	previous: `Précédent`,
	selectedDateDescription: (e) => `Date sélectionnée\xA0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage sélectionnée\xA0: ${e.dateRange}`,
	startRangeSelectionPrompt: `Cliquer pour commencer à sélectionner la plage de dates`,
	todayDate: (e) => `Aujourd'hui, ${e.date}`,
	todayDateSelected: (e) => `Aujourd’hui, ${e.date} sélectionné`
};
var po = {};
po = {
	dateRange: (e) => `${e.startDate} עד ${e.endDate}`,
	dateSelected: (e) => `${e.date} נבחר`,
	finishRangeSelectionPrompt: `חץ כדי לסיים את בחירת טווח התאריכים`,
	maximumDate: `תאריך פנוי אחרון`,
	minimumDate: `תאריך פנוי ראשון`,
	next: `הבא`,
	previous: `הקודם`,
	selectedDateDescription: (e) => `תאריך נבחר: ${e.date}`,
	selectedRangeDescription: (e) => `טווח נבחר: ${e.dateRange}`,
	startRangeSelectionPrompt: `לחץ כדי להתחיל בבחירת טווח התאריכים`,
	todayDate: (e) => `היום, ${e.date}`,
	todayDateSelected: (e) => `היום, ${e.date} נבחר`
};
var mo = {};
mo = {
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
var ho = {};
ho = {
	dateRange: (e) => `${e.startDate}–${e.endDate}`,
	dateSelected: (e) => `${e.date} kiválasztva`,
	finishRangeSelectionPrompt: `Kattintson a dátumtartomány kijelölésének befejezéséhez`,
	maximumDate: `Utolsó elérhető dátum`,
	minimumDate: `Az első elérhető dátum`,
	next: `Következő`,
	previous: `Előző`,
	selectedDateDescription: (e) => `Kijelölt dátum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijelölt tartomány: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kattintson a dátumtartomány kijelölésének indításához`,
	todayDate: (e) => `Ma, ${e.date}`,
	todayDateSelected: (e) => `Ma, ${e.date} kijelölve`
};
var go = {};
go = {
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
var _o = {};
_o = {
	dateRange: (e) => `${e.startDate} から ${e.endDate}`,
	dateSelected: (e) => `${e.date} を選択`,
	finishRangeSelectionPrompt: `クリックして日付範囲の選択を終了`,
	maximumDate: `最終利用可能日`,
	minimumDate: `最初の利用可能日`,
	next: `次へ`,
	previous: `前へ`,
	selectedDateDescription: (e) => `選択した日付 : ${e.date}`,
	selectedRangeDescription: (e) => `選択範囲 : ${e.dateRange}`,
	startRangeSelectionPrompt: `クリックして日付範囲の選択を開始`,
	todayDate: (e) => `本日、${e.date}`,
	todayDateSelected: (e) => `本日、${e.date} を選択`
};
var es = {};
es = {
	dateRange: (e) => `${e.startDate} ~ ${e.endDate}`,
	dateSelected: (e) => `${e.date} 선택됨`,
	finishRangeSelectionPrompt: `날짜 범위 선택을 완료하려면 클릭하십시오.`,
	maximumDate: `마지막으로 사용 가능한 일자`,
	minimumDate: `처음으로 사용 가능한 일자`,
	next: `다음`,
	previous: `이전`,
	selectedDateDescription: (e) => `선택 일자: ${e.date}`,
	selectedRangeDescription: (e) => `선택 범위: ${e.dateRange}`,
	startRangeSelectionPrompt: `날짜 범위 선택을 시작하려면 클릭하십시오.`,
	todayDate: (e) => `오늘, ${e.date}`,
	todayDateSelected: (e) => `오늘, ${e.date} 선택됨`
};
var ts = {};
ts = {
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
	todayDate: (e) => `Šiandien, ${e.date}`,
	todayDateSelected: (e) => `Šiandien, pasirinkta ${e.date}`
};
var ns = {};
ns = {
	dateRange: (e) => `No ${e.startDate} līdz ${e.endDate}`,
	dateSelected: (e) => `Atlasīts: ${e.date}`,
	finishRangeSelectionPrompt: `Noklikšķiniet, lai pabeigtu datumu diapazona atlasi`,
	maximumDate: `Pēdējais pieejamais datums`,
	minimumDate: `Pirmais pieejamais datums`,
	next: `Tālāk`,
	previous: `Atpakaļ`,
	selectedDateDescription: (e) => `Atlasītais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlasītais diapazons: ${e.dateRange}`,
	startRangeSelectionPrompt: `Noklikšķiniet, lai sāktu datumu diapazona atlasi`,
	todayDate: (e) => `Šodien, ${e.date}`,
	todayDateSelected: (e) => `Atlasīta šodiena, ${e.date}`
};
var rs = {};
rs = {
	dateRange: (e) => `${e.startDate} til ${e.endDate}`,
	dateSelected: (e) => `${e.date} valgt`,
	finishRangeSelectionPrompt: `Klikk for å fullføre valg av datoområde`,
	maximumDate: `Siste tilgjengelige dato`,
	minimumDate: `Første tilgjengelige dato`,
	next: `Neste`,
	previous: `Forrige`,
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt område: ${e.dateRange}`,
	startRangeSelectionPrompt: `Klikk for å starte valg av datoområde`,
	todayDate: (e) => `I dag, ${e.date}`,
	todayDateSelected: (e) => `I dag, ${e.date} valgt`
};
var is = {};
is = {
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
var as = {};
as = {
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
var os = {};
os = {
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
var ss = {};
ss = {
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
var cs = {};
cs = {
	dateRange: (e) => `De la ${e.startDate} până la ${e.endDate}`,
	dateSelected: (e) => `${e.date} selectată`,
	finishRangeSelectionPrompt: `Apăsaţi pentru a finaliza selecţia razei pentru dată`,
	maximumDate: `Ultima dată disponibilă`,
	minimumDate: `Prima dată disponibilă`,
	next: `Următorul`,
	previous: `Înainte`,
	selectedDateDescription: (e) => `Dată selectată: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: ${e.dateRange}`,
	startRangeSelectionPrompt: `Apăsaţi pentru a începe selecţia razei pentru dată`,
	todayDate: (e) => `Astăzi, ${e.date}`,
	todayDateSelected: (e) => `Azi, ${e.date} selectată`
};
var ls = {};
ls = {
	dateRange: (e) => `С ${e.startDate} по ${e.endDate}`,
	dateSelected: (e) => `Выбрано ${e.date}`,
	finishRangeSelectionPrompt: `Щелкните, чтобы завершить выбор диапазона дат`,
	maximumDate: `Последняя доступная дата`,
	minimumDate: `Первая доступная дата`,
	next: `Далее`,
	previous: `Назад`,
	selectedDateDescription: (e) => `Выбранная дата: ${e.date}`,
	selectedRangeDescription: (e) => `Выбранный диапазон: ${e.dateRange}`,
	startRangeSelectionPrompt: `Щелкните, чтобы начать выбор диапазона дат`,
	todayDate: (e) => `Сегодня, ${e.date}`,
	todayDateSelected: (e) => `Сегодня, выбрано ${e.date}`
};
var us = {};
us = {
	dateRange: (e) => `Od ${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `Vybratý dátum ${e.date}`,
	finishRangeSelectionPrompt: `Kliknutím dokončíte výber rozsahu dátumov`,
	maximumDate: `Posledný dostupný dátum`,
	minimumDate: `Prvý dostupný dátum`,
	next: `Nasledujúce`,
	previous: `Predchádzajúce`,
	selectedDateDescription: (e) => `Vybratý dátum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybratý rozsah: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknutím spustíte výber rozsahu dátumov`,
	todayDate: (e) => `Dnes ${e.date}`,
	todayDateSelected: (e) => `Vybratý dnešný dátum ${e.date}`
};
var ds = {};
ds = {
	dateRange: (e) => `${e.startDate} do ${e.endDate}`,
	dateSelected: (e) => `${e.date} izbrano`,
	finishRangeSelectionPrompt: `Kliknite za dokončanje izbire datumskega obsega`,
	maximumDate: `Zadnji razpoložljivi datum`,
	minimumDate: `Prvi razpoložljivi datum`,
	next: `Naprej`,
	previous: `Nazaj`,
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano območje: ${e.dateRange}`,
	startRangeSelectionPrompt: `Kliknite za začetek izbire datumskega obsega`,
	todayDate: (e) => `Danes, ${e.date}`,
	todayDateSelected: (e) => `Danes, ${e.date} izbrano`
};
var fs = {};
fs = {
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
var ps = {};
ps = {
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
var ms = {};
ms = {
	dateRange: (e) => `${e.startDate} - ${e.endDate}`,
	dateSelected: (e) => `${e.date} seçildi`,
	finishRangeSelectionPrompt: `Tarih aralığı seçimini tamamlamak için tıklayın`,
	maximumDate: `Son müsait tarih`,
	minimumDate: `İlk müsait tarih`,
	next: `Sonraki`,
	previous: `Önceki`,
	selectedDateDescription: (e) => `Seçilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Seçilen Aralık: ${e.dateRange}`,
	startRangeSelectionPrompt: `Tarih aralığı seçimini başlatmak için tıklayın`,
	todayDate: (e) => `Bugün, ${e.date}`,
	todayDateSelected: (e) => `Bugün, ${e.date} seçildi`
};
var hs = {};
hs = {
	dateRange: (e) => `${e.startDate} — ${e.endDate}`,
	dateSelected: (e) => `Вибрано ${e.date}`,
	finishRangeSelectionPrompt: `Натисніть, щоб завершити вибір діапазону дат`,
	maximumDate: `Остання доступна дата`,
	minimumDate: `Перша доступна дата`,
	next: `Наступний`,
	previous: `Попередній`,
	selectedDateDescription: (e) => `Вибрана дата: ${e.date}`,
	selectedRangeDescription: (e) => `Вибраний діапазон: ${e.dateRange}`,
	startRangeSelectionPrompt: `Натисніть, щоб почати вибір діапазону дат`,
	todayDate: (e) => `Сьогодні, ${e.date}`,
	todayDateSelected: (e) => `Сьогодні, вибрано ${e.date}`
};
var gs = {};
gs = {
	dateRange: (e) => `${e.startDate} 至 ${e.endDate}`,
	dateSelected: (e) => `已选择 ${e.date}`,
	finishRangeSelectionPrompt: `单击以完成选择日期范围`,
	maximumDate: `最后一个可用日期`,
	minimumDate: `第一个可用日期`,
	next: `下一页`,
	previous: `上一页`,
	selectedDateDescription: (e) => `选定的日期：${e.date}`,
	selectedRangeDescription: (e) => `选定的范围：${e.dateRange}`,
	startRangeSelectionPrompt: `单击以开始选择日期范围`,
	todayDate: (e) => `今天，即 ${e.date}`,
	todayDateSelected: (e) => `已选择今天，即 ${e.date}`
};
var _s = {};
_s = {
	dateRange: (e) => `${e.startDate} 至 ${e.endDate}`,
	dateSelected: (e) => `已選取 ${e.date}`,
	finishRangeSelectionPrompt: `按一下以完成選取日期範圍`,
	maximumDate: `最後一個可用日期`,
	minimumDate: `第一個可用日期`,
	next: `下一頁`,
	previous: `上一頁`,
	selectedDateDescription: (e) => `選定的日期：${e.date}`,
	selectedRangeDescription: (e) => `選定的範圍：${e.dateRange}`,
	startRangeSelectionPrompt: `按一下以開始選取日期範圍`,
	todayDate: (e) => `今天，${e.date}`,
	todayDateSelected: (e) => `已選取今天，${e.date}`
};
var ec = {};
ec = {
	"ar-AE": to,
	"bg-BG": no,
	"cs-CZ": ro,
	"da-DK": io,
	"de-DE": ao,
	"el-GR": oo,
	"en-US": so,
	"es-ES": co,
	"et-EE": lo,
	"fi-FI": uo,
	"fr-FR": fo,
	"he-IL": po,
	"hr-HR": mo,
	"hu-HU": ho,
	"it-IT": go,
	"ja-JP": _o,
	"ko-KR": es,
	"lt-LT": ts,
	"lv-LV": ns,
	"nb-NO": rs,
	"nl-NL": is,
	"pl-PL": as,
	"pt-BR": os,
	"pt-PT": ss,
	"ro-RO": cs,
	"ru-RU": ls,
	"sk-SK": us,
	"sl-SI": ds,
	"sr-SP": fs,
	"sv-SE": ps,
	"tr-TR": ms,
	"uk-UA": hs,
	"zh-CN": gs,
	"zh-TW": _s
};
function tc(e, t) {
	return e - t * Math.floor(e / t);
}
var nc = 1721426;
function rc(e, t, n, r) {
	t = ac(e, t);
	let i = t - 1, a = -2;
	return n <= 2 ? a = 0 : ic(t) && (a = -1), 1721425 + 365 * i + Math.floor(i / 4) - Math.floor(i / 100) + Math.floor(i / 400) + Math.floor((367 * n - 362) / 12 + a + r);
}
function ic(e) {
	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
}
function ac(e, t) {
	return e === `BC` ? 1 - t : t;
}
function oc(e) {
	let t = `AD`;
	return e <= 0 && (t = `BC`, e = 1 - e), [t, e];
}
var sc = {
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
		let t = e, n = t - nc, r = Math.floor(n / 146097), i = tc(n, 146097), a = Math.floor(i / 36524), o = tc(i, 36524), s = Math.floor(o / 1461), c = tc(o, 1461), l = Math.floor(c / 365), [u, d] = oc(r * 400 + a * 100 + s * 4 + l + +(a !== 4 && l !== 4)), f = t - rc(u, d, 1, 1), p = 2;
		t < rc(u, d, 3, 1) ? p = 0 : ic(d) && (p = 1);
		let m = Math.floor(((f + p) * 12 + 373) / 367);
		return new Y(u, d, m, t - rc(u, d, m, 1) + 1);
	}
	toJulianDay(e) {
		return rc(e.era, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		return sc[ic(e.year) ? `leapyear` : `standard`][e.month - 1];
	}
	getMonthsInYear(e) {
		return 12;
	}
	getDaysInYear(e) {
		return ic(e.year) ? 366 : 365;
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
}, cc = {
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
function lc(e, t) {
	return uc(e.calendar, t.calendar) && K(e, t);
}
function uc(e, t) {
	return e.isEqual?.(t) ?? t.isEqual?.(e) ?? e.identifier === t.identifier;
}
function dc(e, t) {
	return K(e, hc(t));
}
var fc = {
	sun: 0,
	mon: 1,
	tue: 2,
	wed: 3,
	thu: 4,
	fri: 5,
	sat: 6
};
function pc(e, t, n) {
	let r = e.calendar.toJulianDay(e), i = n ? fc[n] : function(e) {
		let t = ll.get(e);
		if (!t) {
			if (Intl.Locale) {
				let n = new Intl.Locale(e);
				if (`getWeekInfo` in n && (t = n.getWeekInfo())) return ll.set(e, t), t.firstDay;
			}
			let n = function(e) {
				if (Intl.Locale) {
					let t = cl.get(e);
					return t || (t = new Intl.Locale(e).maximize().region) && cl.set(e, t), t;
				}
				let t = e.split(`-`)[1];
				return t === `u` ? void 0 : t;
			}(e);
			if (e.includes(`-fw-`)) {
				let n = e.split(`-fw-`)[1].split(`-`)[0];
				t = n === `mon` ? { firstDay: 1 } : n === `tue` ? { firstDay: 2 } : n === `wed` ? { firstDay: 3 } : n === `thu` ? { firstDay: 4 } : n === `fri` ? { firstDay: 5 } : n === `sat` ? { firstDay: 6 } : { firstDay: 0 };
			} else t = e.includes(`-ca-iso8601`) ? { firstDay: 1 } : { firstDay: n && cc[n] || 0 };
			ll.set(e, t);
		}
		return t.firstDay;
	}(t), a = Math.ceil(r + 1 - i) % 7;
	return a < 0 && (a += 7), a;
}
function mc(e) {
	return nu(Date.now(), e);
}
function hc(e) {
	return q(mc(e));
}
function gc(e, t) {
	return e.calendar.toJulianDay(e) - t.calendar.toJulianDay(t);
}
function _c(e, t) {
	return el(e) - el(t);
}
function el(e) {
	return e.hour * 36e5 + e.minute * 6e4 + e.second * 1e3 + e.millisecond;
}
var tl = null, nl = !1;
function rl() {
	return tl ??= new Intl.DateTimeFormat().resolvedOptions().timeZone;
}
function il() {
	return nl;
}
function al(e) {
	return e.subtract({ days: e.day - 1 });
}
function ol(e) {
	return e.add({ days: e.calendar.getDaysInMonth(e) - e.day });
}
function sl(e, t, n) {
	let r = pc(e, t, n);
	return e.subtract({ days: r });
}
var cl = new Map(), ll = new Map();
function ul(e, t) {
	return e && t ? e.compare(t) <= 0 ? e : t : e || t;
}
function dl(e, t) {
	return e && t ? e.compare(t) >= 0 ? e : t : e || t;
}
function fl(e) {
	return e = J(e, new G()), pl(ac(e.era, e.year), e.month, e.day, e.hour, e.minute, e.second, e.millisecond);
}
function pl(e, t, n, r, i, a, o) {
	let s = new Date();
	return s.setUTCHours(r, i, a, o), s.setUTCFullYear(e, t - 1, n), s.getTime();
}
function ml(e, t) {
	if (t === `UTC`) return 0;
	if (e > 0 && t === rl() && !il()) return new Date(e).getTimezoneOffset() * -6e4;
	let { year: n, month: r, day: i, hour: a, minute: o, second: s } = gl(e, t);
	return pl(n, r, i, a, o, s, 0) - Math.floor(e / 1e3) * 1e3;
}
var hl = new Map();
function gl(e, t) {
	let n = hl.get(t);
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
	}), hl.set(t, n));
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
var _l = 864e5;
function eu(e, t, n = `compatible`) {
	let r = ru(e);
	if (t === `UTC`) return fl(r);
	if (t === rl() && n === `compatible` && !il()) {
		r = J(r, new G());
		let e = new Date(), t = ac(r.era, r.year);
		return e.setFullYear(t, r.month - 1, r.day), e.setHours(r.hour, r.minute, r.second, r.millisecond), e.getTime();
	}
	let i = fl(r), a = ml(i - _l, t), o = ml(i + _l, t), s = function(e, t, n, r) {
		return (n === r ? [n] : [n, r]).filter((n) => function(e, t, n) {
			let r = gl(n, t);
			return e.year === r.year && e.month === r.month && e.day === r.day && e.hour === r.hour && e.minute === r.minute && e.second === r.second;
		}(e, t, n));
	}(r, t, i - a, i - o);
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
function tu(e, t, n = `compatible`) {
	return new Date(eu(e, t, n));
}
function nu(e, t) {
	let n = ml(e, t), r = new Date(e + n), i = r.getUTCFullYear(), a = r.getUTCMonth() + 1, o = r.getUTCDate(), s = r.getUTCHours(), c = r.getUTCMinutes(), l = r.getUTCSeconds(), u = r.getUTCMilliseconds();
	return new ef(i < 1 ? `BC` : `AD`, i < 1 ? -i + 1 : i, a, o, t, n, s, c, l, u);
}
function q(e) {
	return new Y(e.calendar, e.era, e.year, e.month, e.day);
}
function ru(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	if (`timeZone` in e) ({hour: n, minute: r, second: i, millisecond: a} = e);
	else if (`hour` in e && !t) return e;
	return t && ({hour: n, minute: r, second: i, millisecond: a} = t), new _d(e.calendar, e.era, e.year, e.month, e.day, n, r, i, a);
}
function J(e, t) {
	if (uc(e.calendar, t)) return e;
	let n = t.fromJulianDay(e.calendar.toJulianDay(e)), r = e.copy();
	return r.calendar = t, r.era = n.era, r.year = n.year, r.month = n.month, r.day = n.day, du(r), r;
}
function iu(e, t, n) {
	return e instanceof ef ? e.timeZone === t ? e : au(e, t) : nu(eu(e, t, n), t);
}
function au(e, t) {
	return J(nu(fl(e) - e.offset, t), e.calendar);
}
var ou = 36e5;
function su(e, t) {
	let n = e.copy(), r = `hour` in n ? ed(n, t) : 0;
	cu(n, t.years || 0), n.calendar.balanceYearMonth && n.calendar.balanceYearMonth(n, e), n.month += t.months || 0, lu(n), uu(n), n.day += (t.weeks || 0) * 7, n.day += t.days || 0, n.day += r, function(e) {
		for (; e.day < 1;) e.month--, lu(e), e.day += e.calendar.getDaysInMonth(e);
		for (; e.day > e.calendar.getDaysInMonth(e);) e.day -= e.calendar.getDaysInMonth(e), e.month++, lu(e);
	}(n), n.calendar.balanceDate && n.calendar.balanceDate(n), n.year < 1 && (n.year = 1, n.month = 1, n.day = 1);
	let i = n.calendar.getYearsInEra(n);
	if (n.year > i) {
		let e = n.calendar.isInverseEra?.(n);
		n.year = i, n.month = e ? 1 : n.calendar.getMonthsInYear(n), n.day = e ? 1 : n.calendar.getDaysInMonth(n);
	}
	n.month < 1 && (n.month = 1, n.day = 1);
	let a = n.calendar.getMonthsInYear(n);
	return n.month > a && (n.month = a, n.day = n.calendar.getDaysInMonth(n)), n.day = Math.max(1, Math.min(n.calendar.getDaysInMonth(n), n.day)), n;
}
function cu(e, t) {
	e.calendar.isInverseEra?.(e) && (t = -t), e.year += t;
}
function lu(e) {
	for (; e.month < 1;) cu(e, -1), e.month += e.calendar.getMonthsInYear(e);
	let t = 0;
	for (; e.month > (t = e.calendar.getMonthsInYear(e));) e.month -= t, cu(e, 1);
}
function uu(e) {
	e.month = Math.max(1, Math.min(e.calendar.getMonthsInYear(e), e.month)), e.day = Math.max(1, Math.min(e.calendar.getDaysInMonth(e), e.day));
}
function du(e) {
	e.calendar.constrainDate && e.calendar.constrainDate(e), e.year = Math.max(1, Math.min(e.calendar.getYearsInEra(e), e.year)), uu(e);
}
function fu(e) {
	let t = {};
	for (let n in e) typeof e[n] == `number` && (t[n] = -e[n]);
	return t;
}
function pu(e, t) {
	return su(e, fu(t));
}
function mu(e, t) {
	let n = e.copy();
	return t.era != null && (n.era = t.era), t.year != null && (n.year = t.year), t.month != null && (n.month = t.month), t.day != null && (n.day = t.day), du(n), n;
}
function hu(e, t) {
	let n = e.copy();
	return t.hour != null && (n.hour = t.hour), t.minute != null && (n.minute = t.minute), t.second != null && (n.second = t.second), t.millisecond != null && (n.millisecond = t.millisecond), gu(n), n;
}
function gu(e) {
	e.millisecond = Math.max(0, Math.min(e.millisecond, 999)), e.second = Math.max(0, Math.min(e.second, 59)), e.minute = Math.max(0, Math.min(e.minute, 59)), e.hour = Math.max(0, Math.min(e.hour, 23));
}
function _u(e, t) {
	let n = e % t;
	return n < 0 && (n += t), n;
}
function ed(e, t) {
	return e.hour += t.hours || 0, e.minute += t.minutes || 0, e.second += t.seconds || 0, e.millisecond += t.milliseconds || 0, function(e) {
		e.second += Math.floor(e.millisecond / 1e3), e.millisecond = _u(e.millisecond, 1e3), e.minute += Math.floor(e.second / 60), e.second = _u(e.second, 60), e.hour += Math.floor(e.minute / 60), e.minute = _u(e.minute, 60);
		let t = Math.floor(e.hour / 24);
		return e.hour = _u(e.hour, 24), t;
	}(e);
}
function td(e, t) {
	let n = e.copy();
	return ed(n, t), n;
}
function nd(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case `era`: {
			let t = e.calendar.getEras(), a = t.indexOf(e.era);
			if (a < 0) throw Error(`Invalid era: ` + e.era);
			a = id(a, n, 0, t.length - 1, r?.round), i.era = t[a], du(i);
			break;
		}
		case `year`:
			i.calendar.isInverseEra?.(i) && (n = -n), i.year = id(e.year, n, -1 / 0, 9999, r?.round), i.year === -1 / 0 && (i.year = 1), i.calendar.balanceYearMonth && i.calendar.balanceYearMonth(i, e);
			break;
		case `month`:
			i.month = id(e.month, n, 1, e.calendar.getMonthsInYear(e), r?.round);
			break;
		case `day`:
			i.day = id(e.day, n, 1, e.calendar.getDaysInMonth(e), r?.round);
			break;
		default: throw Error(`Unsupported field ` + t);
	}
	return e.calendar.balanceDate && e.calendar.balanceDate(i), du(i), i;
}
function rd(e, t, n, r) {
	let i = e.copy();
	switch (t) {
		case `hour`: {
			let t = e.hour, a = 0, o = 23;
			if (r?.hourCycle === 12) {
				let e = t >= 12;
				a = e ? 12 : 0, o = e ? 23 : 11;
			}
			i.hour = id(t, n, a, o, r?.round);
			break;
		}
		case `minute`:
			i.minute = id(e.minute, n, 0, 59, r?.round);
			break;
		case `second`:
			i.second = id(e.second, n, 0, 59, r?.round);
			break;
		case `millisecond`:
			i.millisecond = id(e.millisecond, n, 0, 999, r?.round);
			break;
		default: throw Error(`Unsupported field ` + t);
	}
	return i;
}
function id(e, t, n, r, i = !1) {
	if (i) {
		(e += Math.sign(t)) < n && (e = r);
		let i = Math.abs(t);
		(e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i) > r && (e = n);
	} else (e += t) < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function ad(e, t) {
	let n;
	return n = t.years != null && t.years !== 0 || t.months != null && t.months !== 0 || t.weeks != null && t.weeks !== 0 || t.days != null && t.days !== 0 ? eu(su(ru(e), {
		years: t.years,
		months: t.months,
		weeks: t.weeks,
		days: t.days
	}), e.timeZone) : fl(e) - e.offset, n += t.milliseconds || 0, n += (t.seconds || 0) * 1e3, n += (t.minutes || 0) * 6e4, n += (t.hours || 0) * 36e5, J(nu(n, e.timeZone), e.calendar);
}
var od = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})$/, sd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?$/, cd = /^([+-]\d{6}|\d{4})-(\d{2})-(\d{2})(?:T(\d{2}))?(?::(\d{2}))?(?::(\d{2}))?(\.\d+)?(?:(?:([+-]\d{2})(?::?(\d{2}))?)|Z)$/;
function ld(e) {
	let t = e.match(od);
	if (!t) throw cd.test(e) ? Error(`Invalid ISO 8601 date string: ${e}. Use parseAbsolute() instead.`) : Error(`Invalid ISO 8601 date string: ` + e);
	let n = new Y(dd(t[1], 0, 9999), dd(t[2], 1, 12), 1);
	return n.day = dd(t[3], 1, n.calendar.getDaysInMonth(n)), n;
}
function ud(e) {
	let t = e.match(sd);
	if (!t) throw cd.test(e) ? Error(`Invalid ISO 8601 date time string: ${e}. Use parseAbsolute() instead.`) : Error(`Invalid ISO 8601 date time string: ` + e);
	let n = dd(t[1], -9999, 9999), r = new _d(n < 1 ? `BC` : `AD`, n < 1 ? -n + 1 : n, dd(t[2], 1, 12), 1, t[4] ? dd(t[4], 0, 23) : 0, t[5] ? dd(t[5], 0, 59) : 0, t[6] ? dd(t[6], 0, 59) : 0, t[7] ? dd(t[7], 0, 1 / 0) * 1e3 : 0);
	return r.day = dd(t[3], 0, r.calendar.getDaysInMonth(r)), r;
}
function dd(e, t, n) {
	let r = Number(e);
	if (r < t || r > n) throw RangeError(`Value out of range: ${t} <= ${r} <= ${n}`);
	return r;
}
function fd(e) {
	return `${String(e.hour).padStart(2, `0`)}:${String(e.minute).padStart(2, `0`)}:${String(e.second).padStart(2, `0`)}${e.millisecond ? String(e.millisecond / 1e3).slice(1) : ``}`;
}
function pd(e) {
	let t = J(e, new G()), n;
	return n = t.era === `BC` ? t.year === 1 ? `0000` : `-` + String(Math.abs(1 - t.year)).padStart(6, `00`) : String(t.year).padStart(4, `0`), `${n}-${String(t.month).padStart(2, `0`)}-${String(t.day).padStart(2, `0`)}`;
}
function md(e) {
	return `${pd(e)}T${fd(e)}`;
}
function hd(e) {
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
		let [t, n, r, i, a] = hd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, du(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day) : new e(this.calendar, this.year, this.month, this.day);
	}
	add(e) {
		return su(this, e);
	}
	subtract(e) {
		return pu(this, e);
	}
	set(e) {
		return mu(this, e);
	}
	cycle(e, t, n) {
		return nd(this, e, t, n);
	}
	toDate(e) {
		return tu(this, e);
	}
	toString() {
		return pd(this);
	}
	compare(e) {
		return gc(this, e);
	}
}, gd = class e {
	constructor(e = 0, t = 0, n = 0, r = 0) {
		this.hour = e, this.minute = t, this.second = n, this.millisecond = r, gu(this);
	}
	copy() {
		return new e(this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return td(this, e);
	}
	subtract(e) {
		return function(e, t) {
			return td(e, fu(t));
		}(this, e);
	}
	set(e) {
		return hu(this, e);
	}
	cycle(e, t, n) {
		return rd(this, e, t, n);
	}
	toString() {
		return fd(this);
	}
	compare(e) {
		return _c(this, e);
	}
}, _d = class e {
	constructor(...e) {
		let [t, n, r, i, a] = hd(e);
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, du(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return su(this, e);
	}
	subtract(e) {
		return pu(this, e);
	}
	set(e) {
		return mu(hu(this, e), e);
	}
	cycle(e, t, n) {
		switch (e) {
			case `era`:
			case `year`:
			case `month`:
			case `day`: return nd(this, e, t, n);
			default: return rd(this, e, t, n);
		}
	}
	toDate(e, t) {
		return tu(this, e, t);
	}
	toString() {
		return md(this);
	}
	compare(e) {
		let t = gc(this, e);
		return t === 0 ? _c(this, ru(e)) : t;
	}
}, ef = class e {
	constructor(...e) {
		let [t, n, r, i, a] = hd(e), o = e.shift(), s = e.shift();
		this.calendar = t, this.era = n, this.year = r, this.month = i, this.day = a, this.timeZone = o, this.offset = s, this.hour = e.shift() || 0, this.minute = e.shift() || 0, this.second = e.shift() || 0, this.millisecond = e.shift() || 0, du(this);
	}
	copy() {
		return this.era ? new e(this.calendar, this.era, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond) : new e(this.calendar, this.year, this.month, this.day, this.timeZone, this.offset, this.hour, this.minute, this.second, this.millisecond);
	}
	add(e) {
		return ad(this, e);
	}
	subtract(e) {
		return function(e, t) {
			return ad(e, fu(t));
		}(this, e);
	}
	set(e, t) {
		return function(e, t, n) {
			let r = ru(e), i = hu(mu(r, t), t);
			return i.compare(r) === 0 ? e : J(nu(eu(i, e.timeZone, n), e.timeZone), e.calendar);
		}(this, e, t);
	}
	cycle(e, t, n) {
		return function(e, t, n, r) {
			switch (t) {
				case `hour`: {
					let t = 0, i = 23;
					if (r?.hourCycle === 12) {
						let n = e.hour >= 12;
						t = n ? 12 : 0, i = n ? 23 : 11;
					}
					let a = ru(e), o = J(hu(a, { hour: t }), new G()), s = [eu(o, e.timeZone, `earlier`), eu(o, e.timeZone, `later`)].filter((t) => nu(t, e.timeZone).day === o.day)[0], c = J(hu(a, { hour: i }), new G()), l = [eu(c, e.timeZone, `earlier`), eu(c, e.timeZone, `later`)].filter((t) => nu(t, e.timeZone).day === c.day).pop(), u = fl(e) - e.offset, d = Math.floor(u / ou), f = u % ou;
					return u = id(d, n, Math.floor(s / ou), Math.floor(l / ou), r?.round) * ou + f, J(nu(u, e.timeZone), e.calendar);
				}
				case `minute`:
				case `second`:
				case `millisecond`: return rd(e, t, n, r);
				case `era`:
				case `year`:
				case `month`:
				case `day`: return J(nu(eu(nd(ru(e), t, n, r), e.timeZone), e.timeZone), e.calendar);
				default: throw Error(`Unsupported field ` + t);
			}
		}(this, e, t, n);
	}
	toDate() {
		return function(e) {
			let t = fl(e) - e.offset;
			return new Date(t);
		}(this);
	}
	toString() {
		return function(e) {
			return `${md(e)}${function(e) {
				let t = Math.sign(e) < 0 ? `-` : `+`;
				e = Math.abs(e);
				let n = Math.floor(e / 36e5), r = Math.floor(e % 36e5 / 6e4), i = Math.floor(e % 36e5 % 6e4 / 1e3), a = `${t}${String(n).padStart(2, `0`)}:${String(r).padStart(2, `0`)}`;
				return i !== 0 && (a += `:${String(i).padStart(2, `0`)}`), a;
			}(e.offset)}[${e.timeZone}]`;
		}(this);
	}
	toAbsoluteString() {
		return this.toDate().toISOString();
	}
	compare(e) {
		return this.toDate().getTime() - iu(e, this.timeZone).toDate().getTime();
	}
}, tf = [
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
], nf = [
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
], rf = [
	1867,
	1911,
	1925,
	1988,
	2018
], af = [
	`meiji`,
	`taisho`,
	`showa`,
	`heisei`,
	`reiwa`
];
function of(e) {
	let t = tf.findIndex(([t, n, r]) => e.year < t || e.year === t && e.month < n || e.year === t && e.month === n && e.day < r);
	return t === -1 ? tf.length - 1 : t === 0 ? 0 : t - 1;
}
function sf(e) {
	let t = rf[af.indexOf(e.era)];
	if (!t) throw Error(`Unknown era: ` + e.era);
	return new Y(e.year + t, e.month, e.day);
}
var cf = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = of(t);
		return new Y(this, af[n], t.year - rf[n], t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(sf(e));
	}
	balanceDate(e) {
		let t = sf(e), n = of(t);
		af[n] !== e.era && (e.era = af[n], e.year = t.year - rf[n]), this.constrainDate(e);
	}
	constrainDate(e) {
		let t = af.indexOf(e.era), n = nf[t];
		if (n != null) {
			let [r, i, a] = n, o = r - rf[t];
			e.year = Math.max(1, Math.min(o, e.year)), e.year === o && (e.month = Math.min(i, e.month), e.month === i && (e.day = Math.min(a, e.day)));
		}
		if (e.year === 1 && t >= 0) {
			let [, n, r] = tf[t];
			e.month = Math.max(n, e.month), e.month === n && (e.day = Math.max(r, e.day));
		}
	}
	getEras() {
		return af;
	}
	getYearsInEra(e) {
		let t = af.indexOf(e.era), n = tf[t], r = tf[t + 1];
		if (r == null) return 9999 - n[0] + 1;
		let i = r[0] - n[0];
		return (e.month < r[1] || e.month === r[1] && e.day < r[2]) && i++, i;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(sf(e));
	}
	getMinimumMonthInYear(e) {
		let t = lf(e);
		return t ? t[1] : 1;
	}
	getMinimumDayInMonth(e) {
		let t = lf(e);
		return t && e.month === t[1] ? t[2] : 1;
	}
	constructor(...e) {
		super(...e), this.identifier = `japanese`;
	}
};
function lf(e) {
	if (e.year === 1) return tf[af.indexOf(e.era)];
}
var uf = -543, df = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = ac(t.era, t.year);
		return new Y(this, n - uf, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(ff(e));
	}
	getEras() {
		return [`BE`];
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(ff(e));
	}
	balanceDate() {}
	constructor(...e) {
		super(...e), this.identifier = `buddhist`;
	}
};
function ff(e) {
	let [t, n] = oc(e.year + uf);
	return new Y(t, n, e.month, e.day);
}
var pf = 1911;
function mf(e) {
	return e.era === `minguo` ? e.year + pf : 1 - e.year + pf;
}
function hf(e) {
	let t = e - pf;
	return t > 0 ? [`minguo`, t] : [`before_minguo`, 1 - t];
}
var gf = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), [n, r] = hf(ac(t.era, t.year));
		return new Y(this, n, r, t.month, t.day);
	}
	toJulianDay(e) {
		return super.toJulianDay(_f(e));
	}
	getEras() {
		return [`before_minguo`, `minguo`];
	}
	balanceDate(e) {
		let [t, n] = hf(mf(e));
		e.era = t, e.year = n;
	}
	isInverseEra(e) {
		return e.era === `before_minguo`;
	}
	getDaysInMonth(e) {
		return super.getDaysInMonth(_f(e));
	}
	getYearsInEra(e) {
		return e.era === `before_minguo` ? 9999 : 8088;
	}
	constructor(...e) {
		super(...e), this.identifier = `roc`;
	}
};
function _f(e) {
	let [t, n] = oc(mf(e));
	return new Y(t, n, e.month, e.day);
}
var ep = 1948320, tp = [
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
], np = class {
	fromJulianDay(e) {
		let t = e - ep, n = 1 + Math.floor((33 * t + 3) / 12053), r = t - (365 * (n - 1) + Math.floor((8 * n + 21) / 33)), i = Math.floor(r < 216 ? r / 31 : (r - 6) / 30), a = r - tp[i] + 1;
		return new Y(this, n, i + 1, a);
	}
	toJulianDay(e) {
		let t = 1948319 + 365 * (e.year - 1) + Math.floor((8 * e.year + 21) / 33);
		return t += tp[e.month - 1], t += e.day;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInMonth(e) {
		return e.month <= 6 ? 31 : e.month <= 11 || tc(25 * e.year + 11, 33) < 8 ? 30 : 29;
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
}, rp = 78, ip = 80, ap = class extends G {
	fromJulianDay(e) {
		let t = super.fromJulianDay(e), n = t.year - rp, r = e - rc(t.era, t.year, 1, 1), i, a, o;
		if (r < ip ? (n--, i = ic(t.year - 1) ? 31 : 30, r += i + 155 + 90 + 10) : (i = ic(t.year) ? 31 : 30, r -= ip), r < i) a = 1, o = r + 1;
		else {
			let e = r - i;
			e < 155 ? (a = Math.floor(e / 31) + 2, o = e % 31 + 1) : (e -= 155, a = Math.floor(e / 30) + 7, o = e % 30 + 1);
		}
		return new Y(this, n, a, o);
	}
	toJulianDay(e) {
		let [t, n] = oc(e.year + rp), r, i;
		return ic(n) ? (r = 31, i = rc(t, n, 3, 21)) : (r = 30, i = rc(t, n, 3, 22)), e.month === 1 ? i + e.day - 1 : (i += r + Math.min(e.month - 2, 5) * 31, e.month >= 8 && (i += (e.month - 7) * 30), i += e.day - 1);
	}
	getDaysInMonth(e) {
		return e.month === 1 && ic(e.year + rp) || e.month >= 2 && e.month <= 6 ? 31 : 30;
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
}, op = 1948440, sp = 1948439, cp = 1300, lp = 1600, up = 460322;
function dp(e, t, n, r) {
	return r + Math.ceil(29.5 * (n - 1)) + (t - 1) * 354 + Math.floor((3 + 11 * t) / 30) + e - 1;
}
function fp(e, t, n) {
	let r = Math.floor((30 * (n - t) + 10646) / 10631), i = Math.min(12, Math.ceil((n - (29 + dp(t, r, 1, 1))) / 29.5) + 1);
	return new Y(e, r, i, n - dp(t, r, i, 1) + 1);
}
function pp(e) {
	return (14 + 11 * e) % 30 < 11;
}
var mp = class {
	fromJulianDay(e) {
		return fp(this, op, e);
	}
	toJulianDay(e) {
		return dp(op, e.year, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = 29 + e.month % 2;
		return e.month === 12 && pp(e.year) && t++, t;
	}
	getMonthsInYear() {
		return 12;
	}
	getDaysInYear(e) {
		return pp(e.year) ? 355 : 354;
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
}, hp = class extends mp {
	fromJulianDay(e) {
		return fp(this, sp, e);
	}
	toJulianDay(e) {
		return dp(sp, e.year, e.month, e.day);
	}
	constructor(...e) {
		super(...e), this.identifier = `islamic-tbla`;
	}
}, gp = `qgpUDckO1AbqBmwDrQpVBakGkgepC9QF2gpcBS0NlQZKB1QLagutBa4ETwoXBYsGpQbVCtYCWwmdBE0KJg2VDawFtgm6AlsKKwWVCsoG6Qr0AnYJtgJWCcoKpAvSC9kF3AJtCU0FpQpSC6ULtAW2CVcFlwJLBaMGUgdlC2oFqworBZUMSg2lDcoF1gpXCasESwmlClILagt1BXYCtwhbBFUFqQW0BdoJ3QRuAjYJqgpUDbIN1QXaAlsJqwRVCkkLZAtxC7QFtQpVCiUNkg7JDtQG6QprCasEkwpJDaQNsg25CroEWworBZUKKgtVC1wFvQQ9Ah0JlQpKC1oLbQW2AjsJmwRVBqkGVAdqC2wFrQpVBSkLkgupC9QF2gpaBasKlQVJB2QHqgu1BbYCVgpNDiULUgtqC60FrgIvCZcESwalBqwG1gpdBZ0ETQoWDZUNqgW1BdoCWwmtBJUFygbkBuoK9QS2AlYJqgpUC9IL2QXqAm0JrQSVCkoLpQuyBbUJ1gSXCkcFkwZJB1ULagVrCisFiwpGDaMNygXWCtsEawJLCaUKUgtpC3UFdgG3CFsCKwVlBbQF2gntBG0BtgimClINqQ3UBdoKWwmrBFMGKQdiB6kLsgW1ClUFJQuSDckO0gbpCmsFqwRVCikNVA2qDbUJugQ7CpsETQqqCtUK2gJdCV4ELgqaDFUNsga5BroEXQotBZUKUguoC7QLuQXaAloJSgukDdEO6AZqC20FNQWVBkoNqA3UDdoGWwWdAisGFQtKC5ULqgWuCi4JjwwnBZUGqgbWCl0FnQI=`, _p, em;
function tm(e) {
	return up + em[e - cp];
}
function nm(e, t) {
	let n = e - cp, r = 1 << 11 - (t - 1);
	return (_p[n] & r) === 0 ? 29 : 30;
}
function rm(e, t) {
	let n = tm(e);
	for (let r = 1; r < t; r++) n += nm(e, r);
	return n;
}
function im(e) {
	return em[e + 1 - cp] - em[e - cp];
}
var am = class extends mp {
	constructor() {
		if (super(), this.identifier = `islamic-umalqura`, _p ||= new Uint16Array(Uint8Array.from(atob(gp), (e) => e.charCodeAt(0)).buffer), !em) {
			em = new Uint32Array(301);
			let e = 0;
			for (let t = cp; t <= lp; t++) {
				em[t - cp] = e;
				for (let n = 1; n <= 12; n++) e += nm(t, n);
			}
		}
	}
	fromJulianDay(e) {
		let t = e - op, n = tm(cp), r = tm(lp);
		if (t < n || t > r) return super.fromJulianDay(e);
		{
			let e = 1299, n = 1, r = 1;
			for (; r > 0;) {
				e++, r = t - tm(e) + 1;
				let i = im(e);
				if (r === i) {
					n = 12;
					break;
				}
				if (r < i) {
					let t = nm(e, n);
					for (n = 1; r > t;) r -= t, n++, t = nm(e, n);
					break;
				}
			}
			return new Y(this, e, n, t - rm(e, n) + 1);
		}
	}
	toJulianDay(e) {
		return e.year < cp || e.year > lp ? super.toJulianDay(e) : op + rm(e.year, e.month) + (e.day - 1);
	}
	getDaysInMonth(e) {
		return e.year < cp || e.year > lp ? super.getDaysInMonth(e) : nm(e.year, e.month);
	}
	getDaysInYear(e) {
		return e.year < cp || e.year > lp ? super.getDaysInYear(e) : im(e.year);
	}
}, om = 347997, sm = 25920, cm = 765433;
function lm(e) {
	return tc(e * 7 + 1, 19) < 7;
}
function um(e) {
	let t = Math.floor((235 * e - 234) / 19), n = 12084 + 13753 * t, r = t * 29 + Math.floor(n / 25920);
	return tc(3 * (r + 1), 7) < 3 && (r += 1), r;
}
function dm(e) {
	return um(e) + function(e) {
		let t = um(e - 1), n = um(e);
		return um(e + 1) - n === 356 ? 2 : +(n - t === 382);
	}(e);
}
function fm(e) {
	return dm(e + 1) - dm(e);
}
function pm(e, t) {
	if (t >= 6 && !lm(e) && t++, t === 4 || t === 7 || t === 9 || t === 11 || t === 13) return 29;
	let n = function(e) {
		let t = fm(e);
		switch (t > 380 && (t -= 30), t) {
			case 353: return 0;
			case 354: return 1;
			case 355: return 2;
		}
	}(e);
	return t === 2 ? n === 2 ? 30 : 29 : t === 3 ? n === 0 ? 29 : 30 : t === 6 ? lm(e) ? 30 : 0 : 30;
}
var mm = class {
	fromJulianDay(e) {
		let t = e - om, n = t * sm / cm, r = Math.floor((19 * n + 234) / 235) + 1, i = dm(r), a = Math.floor(t - i);
		for (; a < 1;) r--, i = dm(r), a = Math.floor(t - i);
		let o = 1, s = 0;
		for (; s < a;) s += pm(r, o), o++;
		o--, s -= pm(r, o);
		let c = a - s;
		return new Y(this, r, o, c);
	}
	toJulianDay(e) {
		let t = dm(e.year);
		for (let n = 1; n < e.month; n++) t += pm(e.year, n);
		return t + e.day + om;
	}
	getDaysInMonth(e) {
		return pm(e.year, e.month);
	}
	getMonthsInYear(e) {
		return lm(e.year) ? 13 : 12;
	}
	getDaysInYear(e) {
		return fm(e.year);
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
		t.year !== e.year && (lm(t.year) && !lm(e.year) && t.month > 6 ? e.month-- : !lm(t.year) && lm(e.year) && t.month > 6 && e.month++);
	}
	constructor() {
		this.identifier = `hebrew`;
	}
}, hm = 1723856, gm = 1824665, _m = 5500;
function eh(e, t, n, r) {
	return e + 365 * t + Math.floor(t / 4) + 30 * (n - 1) + r - 1;
}
function th(e, t) {
	let n = Math.floor(4 * (t - e) / 1461);
	t >= eh(e, n + 1, 1, 1) && n++;
	let r = 1 + Math.floor((t - eh(e, n, 1, 1)) / 30), i = t + 1 - eh(e, n, r, 1);
	return [
		n,
		r,
		i
	];
}
function nh(e) {
	return Math.floor(e % 4 / 3);
}
function rh(e, t) {
	return t % 13 == 0 ? nh(e) + 5 : 30;
}
var ih = class {
	fromJulianDay(e) {
		let [t, n, r] = th(hm, e), i = `AM`;
		return t <= 0 && (i = `AA`, t += _m), new Y(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === `AA` && (t -= _m), eh(hm, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		return rh(e.year, e.month);
	}
	getMonthsInYear() {
		return 13;
	}
	getDaysInYear(e) {
		return 365 + nh(e.year);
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
}, ah = class extends ih {
	fromJulianDay(e) {
		let [t, n, r] = th(hm, e);
		return t += _m, new Y(this, `AA`, t, n, r);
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
}, oh = class extends ih {
	fromJulianDay(e) {
		let [t, n, r] = th(gm, e), i = `CE`;
		return t <= 0 && (i = `BCE`, t = 1 - t), new Y(this, i, t, n, r);
	}
	toJulianDay(e) {
		let t = e.year;
		return e.era === `BCE` && (t = 1 - t), eh(gm, t, e.month, e.day);
	}
	getDaysInMonth(e) {
		let t = e.year;
		return e.era === `BCE` && (t = 1 - t), rh(t, e.month);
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
function sh(e) {
	switch (e) {
		case `buddhist`: return new df();
		case `ethiopic`: return new ih();
		case `ethioaa`: return new ah();
		case `coptic`: return new oh();
		case `hebrew`: return new mm();
		case `indian`: return new ap();
		case `islamic-civil`: return new mp();
		case `islamic-tbla`: return new hp();
		case `islamic-umalqura`: return new am();
		case `japanese`: return new cf();
		case `persian`: return new np();
		case `roc`: return new gf();
		default: return new G();
	}
}
var X = t(r(), 1);
function ch(e) {
	return e && e.__esModule ? e.default : e;
}
var lh = new WeakMap();
function uh(e) {
	return e?.calendar.identifier === `gregory` && e.era === `BC` ? `short` : void 0;
}
function dh(e, t, n, r) {
	let i = it(ch(ec), `@react-aria/calendar`), a = uh(e) || uh(t), o = ti({
		month: `long`,
		year: `numeric`,
		era: a,
		calendar: e.calendar.identifier,
		timeZone: n
	}), s = ti({
		month: `long`,
		year: `numeric`,
		day: `numeric`,
		era: a,
		calendar: e.calendar.identifier,
		timeZone: n
	});
	return X.useMemo(() => {
		if (K(e, al(e))) {
			let a = e, s = t;
			if (e.calendar.getFormattableMonth && (a = e.calendar.getFormattableMonth(e)), t.calendar.getFormattableMonth && (s = t.calendar.getFormattableMonth(t)), K(t, ol(e))) return o.format(a.toDate(n));
			if (K(t, ol(t))) return r ? fh(o, i, a, s, n) : o.formatRange(a.toDate(n), s.toDate(n));
		}
		return r ? fh(s, i, e, t, n) : s.formatRange(e.toDate(n), t.toDate(n));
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
function fh(e, t, n, r, i) {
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
function ph(e, t, n) {
	return t != null && e.compare(t) < 0 || n != null && e.compare(n) > 0;
}
function mh(e, t, n, r, i) {
	let a = {};
	for (let e in t) a[e] = Math.floor(t[e] / 2), a[e] > 0 && t[e] % 2 == 0 && a[e]--;
	return _h(e, hh(e, t, n).subtract(a), t, n, r, i);
}
function hh(e, t, n, r, i) {
	let a = e;
	return t.years ? a = function(e) {
		return al(e.subtract({ months: e.month - 1 }));
	}(e) : t.months ? a = al(e) : (t.weeks || t.days && t.days > 7) && (a = sl(e, n)), _h(e, a, t, n, r, i);
}
function gh(e, t, n, r, i) {
	let a = { ...t };
	return a.days ? a.days-- : a.weeks ? a.weeks-- : a.months ? a.months-- : a.years && a.years--, _h(e, hh(e, t, n).subtract(a), t, n, r, i);
}
function _h(e, t, n, r, i, a) {
	if (i && e.compare(i) >= 0) {
		let e = dl(t, hh(q(i), n, r));
		e && (t = e);
	}
	if (a && e.compare(a) <= 0) {
		let e = ul(t, gh(q(a), n, r));
		e && (t = e);
	}
	return t;
}
function eg(e, t, n) {
	if (t) {
		let n = dl(e, q(t));
		n && (e = n);
	}
	if (n) {
		let t = ul(e, q(n));
		t && (e = t);
	}
	return e;
}
function tg(e) {
	let t = { ...e };
	for (let n in e) t[n] = 1;
	return t;
}
var ng = t(re(), 1), rg = X.createContext(null), ig = X.createContext(null), ag = X.createContext(null), og = X.createContext(null), sg = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, rg);
	let { locale: n } = N(), r = function(e) {
		let t = X.useMemo(() => new _r(e.locale), [e.locale]), n = X.useMemo(() => t.resolvedOptions(), [t]), { locale: r, createCalendar: i, visibleDuration: a = { months: 1 }, minValue: o, maxValue: s, selectionAlignment: c, isDateUnavailable: l, pageBehavior: u = `visible`, selectionMode: d = `single`, firstDayOfWeek: f, weeksInMonth: p } = e, m = X.useMemo(() => i(n.calendar), [i, n.calendar]), [h, g] = ft(e.value, e.defaultValue ?? null, e.onChange), _ = X.useMemo(() => Array.isArray(h) ? h.map((e) => J(q(e), m)) : h ? J(q(h), m) : null, [h, m]), v = X.useMemo(() => {
			let e = Array.isArray(h) ? h[0] : h;
			return e && `timeZone` in e ? e.timeZone : n.timeZone;
		}, [h, n.timeZone]), y = X.useMemo(() => e.focusedValue ? eg(J(q(e.focusedValue), m), o, s) : void 0, [
			e.focusedValue,
			m,
			o,
			s
		]), b = X.useMemo(() => e.defaultFocusedValue ? eg(J(q(e.defaultFocusedValue), m), o, s) : eg(_ ? Array.isArray(_) ? _[0] : _ : J(hc(v), m), o, s), [
			e.defaultFocusedValue,
			_,
			v,
			m,
			o,
			s
		]), [x, S] = ft(y, b, e.onFocusChange), C = () => {
			switch (c) {
				case `start`: return hh(x, a, r, o, s);
				case `end`: return gh(x, a, r, o, s);
				default: return mh(x, a, r, o, s);
			}
		}, [w, T] = X.useState(C), [E, D] = X.useState(e.autoFocus || !1), [O, k] = X.useState(a);
		(function(e, t) {
			return e === t || e.days === t.days && e.weeks === t.weeks && e.months === t.months && e.years === t.years;
		})(a, O) || (k(a), T(C()));
		let A = X.useMemo(() => {
			let e = { ...a };
			return e.days ? e.days-- : e.days = -1, w.add(e);
		}, [w, a]), [j, M] = X.useState(m);
		if (!uc(m, j)) {
			let e = J(x, m);
			T(mh(e, a, r, o, s)), S(e), M(m);
		}
		ph(x, o, s) ? S(eg(x, o, s)) : x.compare(w) < 0 ? T(gh(x, a, r, o, s)) : x.compare(A) > 0 && T(hh(x, a, r, o, s));
		function N(e) {
			e = eg(e, o, s), S(e);
		}
		function P(e) {
			let t = eg(e, o, s), n = function(e, t, n) {
				if (!n) return e;
				for (; e.compare(t) >= 0 && n(e);) e = e.subtract({ days: 1 });
				return e.compare(t) >= 0 ? e : null;
			}(t, o ?? ul(t, w), l);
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
		let I = X.useMemo(() => _ ? Array.isArray(_) ? _.some((e) => l?.(e) || ph(e, o, s)) : l?.(_) || ph(_, o, s) : !1, [
			_,
			l,
			o,
			s
		]), L = e.isInvalid || e.validationState === `invalid` || I, R = L ? `invalid` : null, z = X.useMemo(() => u === `visible` ? a : tg(a), [u, a]);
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
				S(eg(x.add(z), o, s)), T(hh(_h(x, e, z, r, o, s), z, r));
			},
			focusPreviousPage() {
				let e = w.subtract(z);
				S(eg(x.subtract(z), o, s)), T(hh(_h(x, e, z, r, o, s), z, r));
			},
			focusSectionStart() {
				a.days ? N(w) : a.weeks ? N(sl(x, r)) : (a.months || a.years) && N(al(x));
			},
			focusSectionEnd() {
				a.days ? N(A) : a.weeks ? N(function(e, t, n) {
					return sl(e, t, n).add({ days: 6 });
				}(x, r)) : (a.months || a.years) && N(ol(x));
			},
			focusNextSection(e) {
				!e && !a.days ? N(x.add(tg(a))) : a.days ? this.focusNextPage() : a.weeks ? N(x.add({ months: 1 })) : (a.months || a.years) && N(x.add({ years: 1 }));
			},
			focusPreviousSection(e) {
				!e && !a.days ? N(x.subtract(tg(a))) : a.days ? this.focusPreviousPage() : a.weeks ? N(x.subtract({ months: 1 })) : (a.months || a.years) && N(x.subtract({ years: 1 }));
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
				return ph(e, o, s);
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
					n = sl(n, r, f);
					let e = pc(n, r, f);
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
				let t = p || function(e, t, n) {
					let r = e.calendar.getDaysInMonth(e);
					return Math.ceil((pc(al(e), t, n) + r) / 7);
				}(e, r, f);
				return (a.weeks || a.days) && (t = a.weeks ?? 0, a.days && (t += Math.ceil(a.days / 7))), t;
			}
		};
	}({
		...e,
		locale: n,
		createCalendar: e.createCalendar || sh
	}), { calendarProps: i, prevButtonProps: a, nextButtonProps: o, errorMessageProps: s, title: c } = function(e, t) {
		return function(e, t) {
			let n = it(function(e) {
				return e && e.__esModule ? e.default : e;
			}(ec), `@react-aria/calendar`), r = u(e), i = dh(t.visibleRange.start, t.visibleRange.end, t.timeZone, !1), a = dh(t.visibleRange.start, t.visibleRange.end, t.timeZone, !0);
			ni(() => {
				t.isFocused || te(a);
			}, [a]);
			let o = function(e) {
				let t = it(ch(ec), `@react-aria/calendar`), n, r;
				`highlightedRange` in e ? {start: n, end: r} = e.highlightedRange || {} : (n = Array.isArray(e.value) ? e.value[0] : e.value ?? void 0, r = Array.isArray(e.value) ? e.value.at(-1) : e.value ?? void 0);
				let i = ti({
					weekday: `long`,
					month: `long`,
					year: `numeric`,
					day: `numeric`,
					era: uh(n) || uh(r),
					timeZone: e.timeZone
				}), { locale: a } = N(), o = X.useMemo(() => new Intl.ListFormat(a), [a]), s = `anchorDate` in e ? e.anchorDate : null;
				return X.useMemo(() => {
					if (!s && n && r) {
						if (K(n, r)) {
							let r = i.format(n.toDate(e.timeZone));
							return t.format(`selectedDateDescription`, { date: r });
						}
						if (`highlightedRange` in e) {
							let a = fh(i, t, n, r, e.timeZone);
							return t.format(`selectedRangeDescription`, { dateRange: a });
						}
						if (Array.isArray(e.value)) {
							let n = e.value.map((t) => i.format(t.toDate(e.timeZone))), r = o.format(n);
							return t.format(`selectedDateDescription`, { date: r });
						}
					}
					return ``;
				}, [
					n,
					r,
					s,
					e,
					t,
					i,
					o
				]);
			}(t);
			ni(() => {
				o && te(o, `polite`, 4e3);
			}, [o]);
			let s = ne([
				!!e.errorMessage,
				e.isInvalid,
				e.validationState
			]);
			lh.set(t, {
				ariaLabel: e[`aria-label`],
				ariaLabelledBy: e[`aria-labelledby`],
				errorMessageId: s,
				selectedDateDescription: o
			});
			let [c, l] = X.useState(!1), d = e.isDisabled || t.isNextVisibleRangeInvalid();
			d && c && (l(!1), t.setFocused(!0));
			let [f, p] = X.useState(!1), m = e.isDisabled || t.isPreviousVisibleRangeInvalid();
			m && f && (p(!1), t.setFocused(!0));
			let h = B({
				id: e.id,
				"aria-label": [e[`aria-label`], a].filter(Boolean).join(`, `),
				"aria-labelledby": e[`aria-labelledby`]
			});
			return {
				calendarProps: k(r, h, {
					role: `application`,
					"aria-details": e[`aria-details`] || void 0,
					"aria-describedby": e[`aria-describedby`] || void 0
				}),
				nextButtonProps: {
					onPress: () => t.focusNextPage(),
					"aria-label": n.format(`next`),
					isDisabled: d,
					onFocusChange: l
				},
				prevButtonProps: {
					onPress: () => t.focusPreviousPage(),
					"aria-label": n.format(`previous`),
					isDisabled: m,
					onFocusChange: p
				},
				errorMessageProps: { id: s },
				title: i
			};
		}(e, t);
	}(e, r), l = S({
		...e,
		values: {
			state: r,
			isDisabled: e.isDisabled || !1,
			isInvalid: r.isValueInvalid
		},
		defaultClassName: `react-aria-Calendar`
	}), f = u(e, { global: !0 });
	return X.createElement(z.div, {
		...k(f, l, i),
		ref: t,
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-invalid": r.isValueInvalid || void 0
	}, X.createElement(C, { values: [
		[ee, { slots: {
			previous: a,
			next: o
		} }],
		[gr, {
			"aria-hidden": !0,
			level: 2,
			children: c
		}],
		[ag, r],
		[rg, e],
		[_t, { slots: { errorMessage: s } }]
	] }, X.createElement(dt, null, X.createElement(`h2`, null, i[`aria-label`])), l.children, X.createElement(dt, null, X.createElement(`button`, {
		"aria-label": o[`aria-label`],
		disabled: o.isDisabled,
		onClick: () => r.focusNextPage(),
		tabIndex: -1
	}))));
}), cg = X.createContext(null), lg = X.forwardRef(function(e, t) {
	let n = X.useContext(ag), r = X.useContext(og), i = D(rg), a = D(ig), o = n ?? r, s = o.visibleRange.start;
	e.offset && (s = s.add(e.offset));
	let c = i?.firstDayOfWeek ?? a?.firstDayOfWeek, { gridProps: l, headerProps: d, weekDays: f, weeksInMonth: p } = function(e, t) {
		let { startDate: n = t.visibleRange.start, endDate: r = t.visibleRange.end, firstDayOfWeek: i } = e, { direction: a } = N(), { keyboardProps: o } = T({ shortcuts: {
			End: () => {
				t.focusSectionEnd();
			},
			Home: () => {
				t.focusSectionStart();
			},
			Escape: () => (`setAnchorDate` in t && t.setAnchorDate(null), !1)
		} }), { keyboardProps: s } = T({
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
					a === `rtl` ? t.focusNextDay() : t.focusPreviousDay();
				},
				ArrowUp: () => {
					t.focusPreviousRow();
				},
				ArrowRight: () => {
					a === `rtl` ? t.focusPreviousDay() : t.focusNextDay();
				},
				ArrowDown: () => {
					t.focusNextRow();
				}
			},
			allowRepeats: !0
		}), c = dh(n, r, t.timeZone, !0), { ariaLabel: l, ariaLabelledBy: u } = lh.get(t), d = B({
			"aria-label": [l, c].filter(Boolean).join(`, `),
			"aria-labelledby": u
		}), f = ti({
			weekday: e.weekdayStyle || `narrow`,
			timeZone: t.timeZone
		}), { locale: p } = N(), m = X.useMemo(() => {
			let e = t.visibleDuration.days && t.visibleDuration.days < 7, r = e ? n : sl(hc(t.timeZone), p, i), a = e ? t.visibleDuration.days : 7;
			return [...Array(a).keys()].map((e) => {
				let n = r.add({ days: e }).toDate(t.timeZone);
				return f.format(n);
			});
		}, [
			p,
			t.timeZone,
			f,
			i,
			n,
			t.visibleDuration.days
		]), h = t.getWeeksInMonth(n);
		return {
			gridProps: k(d, {
				role: `grid`,
				"aria-readonly": t.isReadOnly || void 0,
				"aria-disabled": t.isDisabled || void 0,
				"aria-multiselectable": `highlightedRange` in t || t.selectionMode === `multiple` || void 0,
				onFocus: () => t.setFocused(!0),
				onBlur: () => t.setFocused(!1)
			}, o, s),
			headerProps: { "aria-hidden": !0 },
			weekDays: m,
			weeksInMonth: h
		};
	}({
		startDate: s,
		endDate: ol(s),
		weekdayStyle: e.weekdayStyle,
		firstDayOfWeek: c
	}, o), m = u(e, { global: !0 });
	return X.createElement(cg.Provider, { value: {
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
	}, typeof e.children == `function` ? X.createElement(X.Fragment, null, X.createElement(ug, null, (e) => X.createElement(dg, null, e)), X.createElement(fg, null, e.children)) : e.children));
}), ug = X.forwardRef(function(e, t) {
	let { children: n, style: r, className: i } = e, { headerProps: a, weekDays: o } = X.useContext(cg), s = u(e, { global: !0 });
	return X.createElement(z.thead, {
		render: e.render,
		...k(s, a),
		ref: t,
		style: r,
		className: i ?? `react-aria-CalendarGridHeader`
	}, X.createElement(`tr`, null, o.map((e, t) => X.cloneElement(n(e), { key: t }))));
}), dg = X.forwardRef(function(e, t) {
	let { children: n, style: r, className: i } = e, a = u(e, { global: !0 });
	return X.createElement(z.th, {
		render: e.render,
		...a,
		ref: t,
		style: r,
		className: i || `react-aria-CalendarHeaderCell`
	}, n);
}), fg = X.forwardRef(function(e, t) {
	let { children: n, style: r, className: i } = e, a = X.useContext(ag), o = X.useContext(og), s = a ?? o, { startDate: c, weeksInMonth: l } = X.useContext(cg), d = u(e, { global: !0 });
	return X.createElement(z.tbody, {
		render: e.render,
		...d,
		ref: t,
		style: r,
		className: i ?? `react-aria-CalendarGridBody`
	}, [...Array(l).keys()].map((e) => X.createElement(`tr`, { key: e }, s.getDatesInWeek(e, c).map((e, t) => e ? X.cloneElement(n(e), { key: t }) : X.createElement(`td`, { key: t })))));
}), pg = X.forwardRef(function({ date: e, ...t }, n) {
	let r = X.useContext(ag), i = X.useContext(og), a = r ?? i, { startDate: o } = X.useContext(cg) ?? { startDate: a.visibleRange.start }, s = a.visibleDuration.days || a.visibleDuration.weeks ? !1 : !function(e, t) {
		return t = J(t, e.calendar), e = al(e), t = al(t), e.era === t.era && e.year === t.year && e.month === t.month;
	}(o, e), c = dc(e, a.timeZone), l = X.useRef(null), { cellProps: d, buttonProps: p, ...m } = function(e, t, n) {
		let { date: r, isDisabled: i } = e, { errorMessageId: a, selectedDateDescription: o } = lh.get(t), s = it(function(e) {
			return e && e.__esModule ? e.default : e;
		}(ec), `@react-aria/calendar`), c = ti({
			weekday: `long`,
			day: `numeric`,
			month: `long`,
			year: `numeric`,
			era: uh(r),
			timeZone: t.timeZone
		}), l = t.isCellFocused(r) && !e.isOutsideMonth;
		i = i || t.isCellDisabled(r) || !!e.isOutsideMonth;
		let u = t.isCellUnavailable(r), d = !i && !u, p = t.isSelected(r) && d, m = !1;
		t.isValueInvalid && (`highlightedRange` in t ? m = !t.anchorDate && t.highlightedRange != null && r.compare(t.highlightedRange.start) >= 0 && r.compare(t.highlightedRange.end) <= 0 : Array.isArray(t.value) ? m = t.value.some((e) => K(e, r)) : t.value && (m = K(t.value, r))), m && !i && (p = !0), r = ei(r, lc);
		let h = X.useMemo(() => r.toDate(t.timeZone), [r, t.timeZone]), _ = dc(r, t.timeZone), v = X.useMemo(() => {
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
		let x = ai(b), S = X.useRef(!1), C = X.useRef(!1), w = X.useRef(void 0), { pressProps: T, isPressed: E } = f({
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
		i || (D = K(r, t.focusedDate) ? 0 : -1), X.useEffect(() => {
			l && n.current && (L(n.current), P() !== `pointer` && g() === n.current && ii(n.current, { containingElement: ri(n.current) }));
		}, [l, n]);
		let O = ti({
			day: `numeric`,
			timeZone: t.timeZone,
			calendar: r.calendar.identifier
		}), A = X.useMemo(() => O.formatToParts(h).find((e) => e.type === `day`).value, [O, h]);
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
	}({
		date: e,
		isOutsideMonth: s
	}, a, l), { hoverProps: h, isHovered: b } = _({
		...t,
		isDisabled: m.isDisabled || m.isUnavailable
	}), { focusProps: x, isFocusVisible: C } = v();
	C &&= m.isFocused;
	let w = !1, T = !1;
	`highlightedRange` in a && a.highlightedRange && (w = K(e, a.highlightedRange.start), T = K(e, a.highlightedRange.end));
	let E = S({
		...t,
		defaultChildren: m.formattedDate,
		defaultClassName: `react-aria-CalendarCell`,
		values: {
			date: e,
			isHovered: b,
			isOutsideMonth: s,
			isFocusVisible: C,
			isSelectionStart: w,
			isSelectionEnd: T,
			isToday: c,
			...m
		}
	}), D = {
		"data-focused": m.isFocused || void 0,
		"data-hovered": b || void 0,
		"data-pressed": m.isPressed || void 0,
		"data-unavailable": m.isUnavailable || void 0,
		"data-disabled": m.isDisabled || void 0,
		"data-focus-visible": C || void 0,
		"data-outside-visible-range": m.isOutsideVisibleRange || void 0,
		"data-outside-month": s || void 0,
		"data-selected": m.isSelected || void 0,
		"data-selection-start": w || void 0,
		"data-selection-end": T || void 0,
		"data-invalid": m.isInvalid || void 0,
		"data-today": c || void 0
	}, O = u(t, { global: !0 });
	return X.createElement(`td`, {
		...d,
		ref: n
	}, X.createElement(z.div, {
		...k(O, p, x, h, D, E),
		ref: l
	}));
}), mg = X.createContext(null), hg = X.forwardRef(function(e, t) {
	let { state: n, thumbProps: r, inputXRef: i, inputYRef: a, xInputProps: o, yInputProps: s, isDisabled: c = !1 } = X.useContext(mg), { focusProps: l, isFocused: d, isFocusVisible: f } = v(), { hoverProps: p, isHovered: m } = _(e), h = S({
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
}), gg = {};
gg = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `أداة انتقاء اللون`,
	colorSwatch: `تغيير الألوان`,
	transparent: `شفاف`,
	twoDimensionalSlider: `مُنزلق 2D`
};
var _g = {};
_g = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Средство за избиране на цвят`,
	colorSwatch: `цветна мостра`,
	transparent: `прозрачен`,
	twoDimensionalSlider: `2D плъзгач`
};
var e_ = {};
e_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Výběr barvy`,
	colorSwatch: `barevný vzorek`,
	transparent: `průhledný`,
	twoDimensionalSlider: `2D posuvník`
};
var t_ = {};
t_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Farvevælger`,
	colorSwatch: `farveprøve`,
	transparent: `gennemsigtig`,
	twoDimensionalSlider: `2D-skyder`
};
var n_ = {};
n_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Farbwähler`,
	colorSwatch: `Farbfeld`,
	transparent: `transparent`,
	twoDimensionalSlider: `2D-Schieberegler`
};
var r_ = {};
r_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Επιλογέας χρωμάτων`,
	colorSwatch: `χρωματικό δείγμα`,
	transparent: `διαφανές`,
	twoDimensionalSlider: `Ρυθμιστικό 2D`
};
var i_ = {};
i_ = {
	colorPicker: `Color picker`,
	twoDimensionalSlider: `2D slider`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorSwatch: `color swatch`,
	transparent: `transparent`
};
var a_ = {};
a_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selector de color`,
	colorSwatch: `muestra de color`,
	transparent: `transparente`,
	twoDimensionalSlider: `Regulador 2D`
};
var o_ = {};
o_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Värvivalija`,
	colorSwatch: `värvinäidis`,
	transparent: `läbipaistev`,
	twoDimensionalSlider: `2D-liugur`
};
var s_ = {};
s_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Värimuokkain`,
	colorSwatch: `värimalli`,
	transparent: `läpinäkyvä`,
	twoDimensionalSlider: `2D-liukusäädin`
};
var c_ = {};
c_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}\xa0: ${e.value}`,
	colorPicker: `Sélecteur de couleurs`,
	colorSwatch: `Échantillon de couleurs`,
	transparent: `Transparent`,
	twoDimensionalSlider: `Curseur\xA02D`
};
var l_ = {};
l_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `בוחר הצבעים`,
	colorSwatch: `דוגמית צבע`,
	transparent: `שקוף`,
	twoDimensionalSlider: `מחוון דו מימדי`
};
var u_ = {};
u_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Odabir boje`,
	colorSwatch: `uzorak boje`,
	transparent: `transparentno`,
	twoDimensionalSlider: `2D klizač`
};
var d_ = {};
d_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Színválasztó`,
	colorSwatch: `színtár`,
	transparent: `átlátszó`,
	twoDimensionalSlider: `2D-csúszka`
};
var f_ = {};
f_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selettore colore`,
	colorSwatch: `campione di colore`,
	transparent: `trasparente`,
	twoDimensionalSlider: `Cursore 2D`
};
var p_ = {};
p_ = {
	colorInputLabel: (e) => `${e.label}、${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name} : ${e.value}`,
	colorPicker: `カラーピッカー`,
	colorSwatch: `カラースウォッチ`,
	transparent: `透明`,
	twoDimensionalSlider: `2D スライダー`
};
var m_ = {};
m_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `색상 피커`,
	colorSwatch: `색상 견본`,
	transparent: `투명도`,
	twoDimensionalSlider: `2D 슬라이더`
};
var h_ = {};
h_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Spalvų parinkiklis`,
	colorSwatch: `spalvų pavyzdys`,
	transparent: `skaidrus`,
	twoDimensionalSlider: `2D slankiklis`
};
var g_ = {};
g_ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Krāsu atlasītājs`,
	colorSwatch: `krāsu paraugs`,
	transparent: `caurspīdīgs`,
	twoDimensionalSlider: `2D slīdnis`
};
var __ = {};
__ = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Fargevelger`,
	colorSwatch: `fargekart`,
	transparent: `gjennomsiktig`,
	twoDimensionalSlider: `2D-glidebryter`
};
var e1 = {};
e1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Kleurkiezer`,
	colorSwatch: `kleurstaal`,
	transparent: `transparant`,
	twoDimensionalSlider: `2D-schuifregelaar`
};
var t1 = {};
t1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Próbnik kolorów`,
	colorSwatch: `próbka koloru`,
	transparent: `przezroczysty`,
	twoDimensionalSlider: `Suwak 2D`
};
var n1 = {};
n1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Seletor de cores`,
	colorSwatch: `amostra de cores`,
	transparent: `transparente`,
	twoDimensionalSlider: `Controle deslizante 2D`
};
var r1 = {};
r1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Seletor de cores`,
	colorSwatch: `amostra de cor`,
	transparent: `transparente`,
	twoDimensionalSlider: `Controle deslizante 2D`
};
var i1 = {};
i1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Selector de culori`,
	colorSwatch: `specimen de culoare`,
	transparent: `transparent`,
	twoDimensionalSlider: `Glisor 2D`
};
var a1 = {};
a1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Палитра цветов`,
	colorSwatch: `цветовой образец`,
	transparent: `прозрачный`,
	twoDimensionalSlider: `Ползунок 2D`
};
var o1 = {};
o1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Výber farieb`,
	colorSwatch: `vzorkovník farieb`,
	transparent: `transparentný`,
	twoDimensionalSlider: `2D jazdec`
};
var s1 = {};
s1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Izbirnik barv`,
	colorSwatch: `barvna paleta`,
	transparent: `prozorno`,
	twoDimensionalSlider: `2D drsnik`
};
var c1 = {};
c1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Birač boja`,
	colorSwatch: `Uzorak boje`,
	transparent: `providno`,
	twoDimensionalSlider: `2D klizač`
};
var l1 = {};
l1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Färgväljaren`,
	colorSwatch: `färgruta`,
	transparent: `genomskinlig`,
	twoDimensionalSlider: `2D-reglage`
};
var u1 = {};
u1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Renk Seçici`,
	colorSwatch: `renk örneği`,
	transparent: `saydam`,
	twoDimensionalSlider: `2D sürgü`
};
var d1 = {};
d1 = {
	colorInputLabel: (e) => `${e.label}, ${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}: ${e.value}`,
	colorPicker: `Палітра кольорів`,
	colorSwatch: `зразок кольору`,
	transparent: `прозорий`,
	twoDimensionalSlider: `Повзунок 2D`
};
var f1 = {};
f1 = {
	colorInputLabel: (e) => `${e.label}、${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}：${e.value}`,
	colorPicker: `拾色器`,
	colorSwatch: `颜色色板`,
	transparent: `透明`,
	twoDimensionalSlider: `2D 滑块`
};
var p1 = {};
p1 = {
	colorInputLabel: (e) => `${e.label}，${e.channelLabel}`,
	colorNameAndValue: (e) => `${e.name}：${e.value}`,
	colorPicker: `檢色器`,
	colorSwatch: `色票`,
	transparent: `透明`,
	twoDimensionalSlider: `2D 滑桿`
};
var m1 = {};
m1 = {
	"ar-AE": gg,
	"bg-BG": _g,
	"cs-CZ": e_,
	"da-DK": t_,
	"de-DE": n_,
	"el-GR": r_,
	"en-US": i_,
	"es-ES": a_,
	"et-EE": o_,
	"fi-FI": s_,
	"fr-FR": c_,
	"he-IL": l_,
	"hr-HR": u_,
	"hu-HU": d_,
	"it-IT": f_,
	"ja-JP": p_,
	"ko-KR": m_,
	"lt-LT": h_,
	"lv-LV": g_,
	"nb-NO": __,
	"nl-NL": e1,
	"pl-PL": t1,
	"pt-BR": n1,
	"pt-PT": r1,
	"ro-RO": i1,
	"ru-RU": a1,
	"sk-SK": o1,
	"sl-SI": s1,
	"sr-SP": c1,
	"sv-SE": l1,
	"tr-TR": u1,
	"uk-UA": d1,
	"zh-CN": f1,
	"zh-TW": p1
};
var h1 = {};
h1 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} شفاف`,
	"very dark": `داكن جدًا`,
	"very light": `فاتح جدًا`,
	vibrant: `ساطع`,
	white: `أبيض`,
	yellow: `أصفر`,
	"yellow green": `أخضر مصفر`
};
var g1 = {};
g1 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} прозрачен`,
	"very dark": `много тъмно`,
	"very light": `много светло`,
	vibrant: ` ярко`,
	white: `бяло`,
	yellow: `жълто`,
	"yellow green": `жълто зелен`
};
var _1 = {};
_1 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} průhledné`,
	"very dark": `velmi tmavá`,
	"very light": `velmi světlá`,
	vibrant: `zářivá`,
	white: `bílá`,
	yellow: `žlutá`,
	"yellow green": `žlutozelená`
};
var e0 = {};
e0 = {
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
var t0 = {};
t0 = {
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
var n0 = {};
n0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} διαφανές`,
	"very dark": `πολύ σκούρο`,
	"very light": `πολύ ανοιχτό`,
	vibrant: `έντονο`,
	white: `λευκό`,
	yellow: `κίτρινο`,
	"yellow green": `κίτρινο πράσινο`
};
var r0 = {};
r0 = {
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
var i0 = {};
i0 = {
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
var a0 = {};
a0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} läbipaistev`,
	"very dark": `väga tume`,
	"very light": `väga hele`,
	vibrant: `ere`,
	white: `valge`,
	yellow: `kollane`,
	"yellow green": `kollakasroheline`
};
var o0 = {};
o0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} läpinäkyvä`,
	"very dark": `hyvin tumma`,
	"very light": `erittäin vaalea`,
	vibrant: `eloisa`,
	white: `valkea`,
	yellow: `keltainen`,
	"yellow green": `keltavihreä`
};
var s0 = {};
s0 = {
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
var c0 = {};
c0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} שקוף`,
	"very dark": `כהה מאוד`,
	"very light": `בהיר מאוד`,
	vibrant: `תוסס`,
	white: `לבן`,
	yellow: `צהוב`,
	"yellow green": `צהוב ירוק`
};
var l0 = {};
l0 = {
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
var u0 = {};
u0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} átlátszó`,
	"very dark": `nagyon sötét`,
	"very light": `nagyon világos`,
	vibrant: `élénk`,
	white: `fehér`,
	yellow: `sárga`,
	"yellow green": `sárga zöld`
};
var d0 = {};
d0 = {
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
var f0 = {};
f0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} 透明`,
	"very dark": `最も暗い`,
	"very light": `ベリーライト`,
	vibrant: `鮮やか`,
	white: `ホワイト`,
	yellow: `イエロー`,
	"yellow green": `イエローグリーン`
};
var p0 = {};
p0 = {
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
	transparentColorName: (e) => `${e.lightness}, ${e.chroma}, ${e.hue}, ${e.percentTransparent} 투명도`,
	"very dark": `매우 어두운`,
	"very light": `매우 연함`,
	vibrant: `강렬한`,
	white: `흰색`,
	yellow: `노란색`,
	"yellow green": `연두색`
};
var m0 = {};
m0 = {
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
var h0 = {};
h0 = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} caurspīdīgs`,
	"very dark": `ļoti tumšs`,
	"very light": `ļoti gaišs`,
	vibrant: `košs`,
	white: `balts`,
	yellow: `dzeltens`,
	"yellow green": `dzelteni zaļš`
};
var g0 = {};
g0 = {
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
var _0 = {};
_0 = {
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
var ev = {};
ev = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} przezroczystości`,
	"very dark": `bardzo ciemny`,
	"very light": `bardzo jasny`,
	vibrant: `intensywny`,
	white: `biały`,
	yellow: `żółty`,
	"yellow green": `żółto-zielony`
};
var tv = {};
tv = {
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
var nv = {};
nv = {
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
var rv = {};
rv = {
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
var iv = {};
iv = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, прозрачный на ${e.percentTransparent}`,
	"very dark": `очень темный`,
	"very light": `очень светлый`,
	vibrant: `яркий`,
	white: `белый`,
	yellow: `желтый`,
	"yellow green": `желто-зеленый`
};
var av = {};
av = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} priehľadná`,
	"very dark": `veľmi tmavá`,
	"very light": `veľmi svetlá`,
	vibrant: `energická`,
	white: `biela`,
	yellow: `žltá`,
	"yellow green": `žltozelená`
};
var ov = {};
ov = {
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
var sv = {};
sv = {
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
var cv = {};
cv = {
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
var lv = {};
lv = {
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
var uv = {};
uv = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, прозорий на ${e.percentTransparent}`,
	"very dark": `дуже темний`,
	"very light": `дуже світлий`,
	vibrant: `яскравий`,
	white: `білий`,
	yellow: `жовтий`,
	"yellow green": `жовто-зелений`
};
var dv = {};
dv = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} 透明`,
	"very dark": `很暗`,
	"very light": `很浅`,
	vibrant: `生机勃勃`,
	white: `白色`,
	yellow: `黄色`,
	"yellow green": `黄色/绿色`
};
var fv = {};
fv = {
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
	transparentColorName: (e) => `${e.lightness} ${e.chroma} ${e.hue}, ${e.percentTransparent} 透明`,
	"very dark": `很暗`,
	"very light": `很淺`,
	vibrant: `鮮豔`,
	white: `白`,
	yellow: `黃`,
	"yellow green": `黃綠`
};
var pv = {};
pv = {
	"ar-AE": h1,
	"bg-BG": g1,
	"cs-CZ": _1,
	"da-DK": e0,
	"de-DE": t0,
	"el-GR": n0,
	"en-US": r0,
	"es-ES": i0,
	"et-EE": a0,
	"fi-FI": o0,
	"fr-FR": s0,
	"he-IL": c0,
	"hr-HR": l0,
	"hu-HU": u0,
	"it-IT": d0,
	"ja-JP": f0,
	"ko-KR": p0,
	"lt-LT": m0,
	"lv-LV": h0,
	"nb-NO": g0,
	"nl-NL": _0,
	"pl-PL": ev,
	"pt-BR": tv,
	"pt-PT": nv,
	"ro-RO": rv,
	"ru-RU": iv,
	"sk-SK": av,
	"sl-SI": ov,
	"sr-SP": sv,
	"sv-SE": cv,
	"tr-TR": lv,
	"uk-UA": uv,
	"zh-CN": dv,
	"zh-TW": fv
};
var mv = new rt(function(e) {
	return e && e.__esModule ? e.default : e;
}(pv));
function Z(e) {
	let t = ay.parse(e) || sy.parse(e) || ly.parse(e);
	if (t) return t;
	throw Error(`Invalid color value: ` + e);
}
function hv(e) {
	return typeof e == `string` ? Z(e) : e;
}
function gv(e) {
	return e === 360 ? e : (e % 360 + 360) % 360;
}
var _v = .68, ey = .85, ty = .55, ny = .001, ry = [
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
], iy = class {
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
		return (rt.getGlobalDictionaryForPackage(`@react-stately/color`) || mv).getStringForLocale(e, t);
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
		let [t, n, r] = uy(this), i = rt.getGlobalDictionaryForPackage(`@react-stately/color`) || mv, a;
		if (t > .999) return i.getStringForLocale(`white`, e);
		if (t < .001) return i.getStringForLocale(`black`, e);
		[a, t] = this.getOklchHue(t, n, r, e);
		let o = ``, s = ``;
		n <= .1 && n >= ny ? s = t >= .7 ? `pale` : `grayish` : n >= .15 && (s = `vibrant`), t < .3 ? o = `very dark` : t < ty ? o = `dark` : t < .7 || (o = t < .85 ? `light` : `very light`), s &&= i.getStringForLocale(s, e), o &&= i.getStringForLocale(o, e);
		let c = this.getChannelValue(`alpha`), l = new at(e, i);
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
		let i = rt.getGlobalDictionaryForPackage(`@react-stately/color`) || mv;
		if (t < ny) return [i.getStringForLocale(`gray`, r), e];
		for (let t = 0; t < ry.length; t++) {
			let [a, o] = ry[t], [s, c] = ry[t + 1] || [360, `pink`];
			if (n >= a && n < s) return o === `orange` && (e < _v ? o = `brown` : e = e - _v + ty), n > a + (s - a) / 2 && o !== c ? o = `${o} ${c}` : o === `yellow` && e < ey && (o = `yellow green`), [i.getStringForLocale(o, r).toLocaleLowerCase(r), e];
		}
		throw Error(`Unexpected hue`);
	}
	getHueName(e) {
		let [t, n, r] = uy(this), [i] = this.getOklchHue(t, n, r, e);
		return i;
	}
}, ay = class e extends iy {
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
		return new sy(s(c * 360, 2), s(o * 100, 2), s(i * 100, 2), this.alpha);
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
		return new ly(s(c * 360, 2), s(l * 100, 2), s(a * 100, 2), this.alpha);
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
}, oy = /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, sy = class e extends iy {
	constructor(e, t, n, r) {
		super(), this.hue = e, this.saturation = t, this.brightness = n, this.alpha = r;
	}
	static parse(t) {
		let n;
		if (n = t.match(oy)) {
			let [t, r, i, a] = (n[1] ?? n[2]).split(`,`).map((e) => Number(e.trim().replace(`%`, ``)));
			return new e(gv(t), b(r, 0, 100), b(i, 0, 100), b(a ?? 1, 0, 1));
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
		return e = n === 0 || n === 1 ? 0 : (t - n) / Math.min(n, 1 - n), new ly(s(this.hue, 2), s(e * 100, 2), s(n * 100, 2), this.alpha);
	}
	toRGB() {
		let e = this.hue, t = this.saturation / 100, n = this.brightness / 100, r = (r, i = (r + e / 60) % 6) => n - t * n * Math.max(Math.min(i, 4 - i, 1), 0);
		return new ay(Math.round(r(5) * 255), Math.round(r(3) * 255), Math.round(r(1) * 255), this.alpha);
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
}, cy = /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d(.\d+)?)\)/, ly = class e extends iy {
	constructor(e, t, n, r) {
		super(), this.hue = e, this.saturation = t, this.lightness = n, this.alpha = r;
	}
	static parse(t) {
		let n;
		if (n = t.match(cy)) {
			let [t, r, i, a] = (n[1] ?? n[2]).split(`,`).map((e) => Number(e.trim().replace(`%`, ``)));
			return new e(gv(t), b(r, 0, 100), b(i, 0, 100), b(a ?? 1, 0, 1));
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
		return e = n === 0 ? 0 : 2 * (1 - t / n), new sy(s(this.hue, 2), s(e * 100, 2), s(n * 100, 2), this.alpha);
	}
	toRGB() {
		let e = this.hue, t = this.saturation / 100, n = this.lightness / 100, r = t * Math.min(n, 1 - n), i = (t, i = (t + e / 30) % 12) => n - r * Math.max(Math.min(i - 3, 9 - i, 1), -1);
		return new ay(Math.round(i(0) * 255), Math.round(i(8) * 255), Math.round(i(4) * 255), this.alpha);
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
function uy(e) {
	let t = e.toFormat(`rgb`), n = t.getChannelValue(`red`) / 255, r = t.getChannelValue(`green`) / 255, i = t.getChannelValue(`blue`) / 255;
	[n, r, i] = function(e, t, n) {
		return [
			dy(e),
			dy(t),
			dy(n)
		];
	}(n, r, i);
	let [a, o, s] = function(e, t, n) {
		return fy([
			506752 / 1228815,
			87881 / 245763,
			12673 / 70218,
			87098 / 409605,
			175762 / 245763,
			12673 / 175545,
			7918 / 409605,
			87881 / 737289,
			0xf46cf / 1053270
		], e, t, n);
	}(n, r, i), [c, l, u] = function(e, t, n) {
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
		], [a, o, s] = fy(r, e, t, n);
		return fy(i, Math.cbrt(a), Math.cbrt(o), Math.cbrt(s));
	}(a, o, s);
	return function(e, t, n) {
		var r = Math.atan2(n, t) * 180 / Math.PI;
		return [
			e,
			Math.sqrt(t ** 2 + n ** 2),
			r >= 0 ? r : r + 360
		];
	}(c, l, u);
}
function dy(e) {
	let t = e < 0 ? -1 : 1, n = Math.abs(e);
	return n <= .04045 ? e / 12.92 : t * ((n + .055) / 1.055) ** 2.4;
}
function fy(e, t, n, r) {
	return [
		e[0] * t + e[1] * n + e[2] * r,
		e[3] * t + e[4] * n + e[5] * r,
		e[6] * t + e[7] * n + e[8] * r
	];
}
var py = (e) => [
	0,
	60,
	120,
	180,
	240,
	300,
	360
].map((t) => e.withChannelValue(`hue`, t).toString(`css`)).join(`, `), my = (e) => `${e.withChannelValue(`saturation`, 0)}, transparent`, hy = {
	hue: py,
	saturation: my,
	lightness: () => `black, transparent, white`
}, gy = {
	hue: py,
	saturation: my,
	brightness: () => `black, transparent`
};
function _y({ direction: e, state: t, zChannel: n, xChannel: r, yChannel: i }) {
	return X.useMemo(() => {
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
				let e = t.value.getColorChannels(), i = Z(`hsl(0, 100%, 50%)`).withChannelValue(n, s), c = e.filter((e) => e !== n).map((e) => `linear-gradient(to ${e === r ? a : `top`}, ${hy[e](i)})`).reverse();
				n === `hue` && c.push(i.toString(`css`)), o = { background: c.join(`, `) };
				break;
			}
			case `hsb`: {
				let e = t.value.getColorChannels(), i = Z(`hsb(0, 100%, 100%)`).withChannelValue(n, s), c = e.filter((e) => e !== n).map((e) => `linear-gradient(to ${e === r ? a : `top`}, ${gy[e](i)})`).reverse();
				n === `hue` && c.push(i.toString(`css`)), o = { background: c.join(`, `) };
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
var e2 = Z(`#ffffff`), t2 = X.createContext(null), n2 = X.createContext(null), r2 = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, t2);
	let n = X.useRef(null), r = X.useRef(null), i = function(e) {
		let { value: t, defaultValue: n, colorSpace: r, xChannel: i, yChannel: a, onChange: s, onChangeEnd: c } = e;
		!t && !n && (n = e2), t &&= hv(t), n &&= hv(n);
		let [l, u] = ft(t, n, s), [d] = X.useState(l), f = X.useMemo(() => r && l ? l.toFormat(r) : l, [l, r]), p = X.useRef(f), m = (e) => {
			p.current = e, u(e);
		}, h = X.useMemo(() => f.getColorSpaceAxes({
			xChannel: i,
			yChannel: a
		}), [
			f,
			i,
			a
		]), g = f.getChannelRange(h.xChannel), _ = f.getChannelRange(h.yChannel), { minValue: v, maxValue: y, step: x, pageSize: S } = g, { minValue: C, maxValue: w, step: T, pageSize: E } = _, [D, O] = X.useState(!1), k = X.useRef(!1), A = f.getChannelValue(h.xChannel), j = f.getChannelValue(h.yChannel), M = (e) => {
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
				m(hv(e));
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
	}(e), { colorAreaProps: s, xInputProps: l, yInputProps: f, thumbProps: p } = function(e, t) {
		let { isDisabled: n, inputXRef: r, inputYRef: i, containerRef: o, "aria-label": s, xName: l, yName: u, form: d } = e, f = it(function(e) {
			return e && e.__esModule ? e.default : e;
		}(m1), `@react-aria/color`), { addGlobalListener: p, removeGlobalListener: h } = m(), { direction: g, locale: _ } = N(), [v, y] = X.useState(null), b = X.useCallback((e = r) => {
			e.current && L(e.current);
		}, [r]);
		ct(r, t.defaultValue, t.setValue);
		let [S, C] = X.useState(!1), [w, E] = X.useState(!1), { xChannel: D, yChannel: A, zChannel: j } = t.channels, M = t.xChannelStep, P = t.yChannelStep, F = X.useRef(null), I = (e, n, r) => {
			t.setDragging(!0), C(!0), e(), t.setDragging(!1), b(n), y(r);
		}, { keyboardProps: R } = T({
			shortcuts: {
				PageUp: () => I(() => {
					t.incrementY(t.yChannelPageStep);
				}, i, `y`),
				PageDown: () => I(() => {
					t.decrementY(t.yChannelPageStep);
				}, i, `y`),
				Home: () => I(() => {
					g === `rtl` ? t.incrementX(t.xChannelPageStep) : t.decrementX(t.xChannelPageStep);
				}, r, `x`),
				End: () => I(() => {
					g === `rtl` ? t.decrementX(t.xChannelPageStep) : t.incrementX(t.xChannelPageStep);
				}, r, `x`)
			},
			allowRepeats: !0
		}), z = {
			onMoveStart() {
				F.current = null, t.setDragging(!0);
			},
			onMove({ deltaX: e, deltaY: n, pointerType: r, shiftKey: i }) {
				let { incrementX: a, decrementX: s, incrementY: c, decrementY: l, xChannelPageStep: u, xChannelStep: d, yChannelPageStep: f, yChannelStep: p, getThumbPosition: m, setColorFromPoint: h } = t;
				F.current ??= m();
				let { width: _, height: b } = o.current?.getBoundingClientRect() || {
					width: 0,
					height: 0
				}, x = e !== 0 || n !== 0;
				if (r === `keyboard`) {
					let t = i && u > d ? u : d, r = i && f > p ? f : p;
					e > 0 && g === `ltr` || e < 0 && g === `rtl` ? a(t) : e < 0 && g === `ltr` || e > 0 && g === `rtl` ? s(t) : n > 0 ? l(r) : n < 0 && c(r), C(x), v = x && Math.abs(n) > Math.abs(e) ? `y` : `x`, y(v);
				} else F.current.x += (g === `rtl` ? -1 : 1) * e / _, F.current.y += n / b, h(F.current.x, F.current.y);
			},
			onMoveEnd() {
				ne.current = !1, t.setDragging(!1), b(v === `x` ? r : i);
			}
		}, { moveProps: ee } = lt(z), { focusWithinProps: te } = c({ onFocusWithinChange: (e) => {
			e || (C(!1), E(!1));
		} }), V = X.useRef(void 0), ne = X.useRef(!1), { moveProps: re } = lt({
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
			t.isDragging || (V.current = e, C(!1), b(), t.setDragging(!0), typeof PointerEvent < `u` ? p(window, `pointerup`, H, !1) : (p(window, `mouseup`, H, !1), p(window, `touchend`, H, !1)));
		}, H = (e) => {
			(e.pointerId ?? e.changedTouches?.[0].identifier) === V.current && (C(!1), b(), t.setDragging(!1), V.current = void 0, ne.current = !1, typeof PointerEvent < `u` ? h(window, `pointerup`, H, !1) : (h(window, `mouseup`, H, !1), h(window, `touchend`, H, !1)));
		}, ae = (e, n, r, i) => {
			let a = e.getBoundingClientRect(), { width: o, height: s } = a, c = (r - a.x) / o, l = (i - a.y) / s;
			g === `rtl` && (c = 1 - c), c >= 0 && c <= 1 && l >= 0 && l <= 1 && !t.isDragging && V.current === void 0 && (ne.current = !0, C(!1), V.current = n, t.setColorFromPoint(c, l), b(), t.setDragging(!0), typeof PointerEvent < `u` ? p(window, `pointerup`, oe, !1) : (p(window, `mouseup`, oe, !1), p(window, `touchend`, oe, !1)));
		}, oe = (e) => {
			let n = e.pointerId ?? e.changedTouches?.[0].identifier;
			ne.current && n === V.current && (ne.current = !1, C(!1), V.current = void 0, t.setDragging(!1), b(), typeof PointerEvent < `u` ? h(window, `pointerup`, oe, !1) : (h(window, `mouseup`, oe, !1), h(window, `touchend`, oe, !1)));
		}, se = n ? {} : k({ ...typeof PointerEvent < `u` ? { onPointerDown: (e) => {
			e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || ae(e.currentTarget, e.pointerId, e.clientX, e.clientY);
		} } : {
			onMouseDown: (e) => {
				e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || ae(e.currentTarget, void 0, e.clientX, e.clientY);
			},
			onTouchStart: (e) => {
				ae(e.currentTarget, e.changedTouches[0].identifier, e.changedTouches[0].clientX, e.changedTouches[0].clientY);
			}
		} }, re), ce = n ? {} : k({ ...typeof PointerEvent < `u` ? { onPointerDown: (e) => {
			e.pointerType === `mouse` && (e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey) || ie(e.pointerId);
		} } : {
			onMouseDown: (e) => {
				e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || ie(void 0);
			},
			onTouchStart: (e) => {
				ie(e.changedTouches[0].identifier);
			}
		} }, te, R, ee), { focusProps: le } = O({ onFocus: () => {
			y(`x`);
		} }), { focusProps: ue } = O({ onFocus: () => {
			y(`y`);
		} }), de = (e) => {
			let { target: n } = e;
			E(!0), n === r.current ? t.setXValue(parseFloat(n.value)) : n === i.current && t.setYValue(parseFloat(n.value));
		}, fe = x() || a(), U = t.getDisplayColor(), pe = X.useCallback((e) => `${w || S ? f.format(`colorNameAndValue`, {
			name: U.getChannelName(e, _),
			value: U.formatChannelValue(e, _)
		}) : [
			f.format(`colorNameAndValue`, {
				name: U.getChannelName(e, _),
				value: U.formatChannelValue(e, _)
			}),
			f.format(`colorNameAndValue`, {
				name: U.getChannelName(e === A ? D : A, _),
				value: U.formatChannelValue(e === A ? D : A, _)
			}),
			f.format(`colorNameAndValue`, {
				name: U.getChannelName(j, _),
				value: U.formatChannelValue(j, _)
			})
		].join(`, `)}, ${U.getColorName(_)}`, [
			_,
			U,
			f,
			w,
			S,
			D,
			A,
			j
		]), W = f.format(`colorPicker`), me = B({
			...e,
			"aria-label": s ? f.format(`colorInputLabel`, {
				label: s,
				channelLabel: W
			}) : W
		}), he = B({
			...e,
			"aria-label": s ? f.format(`colorInputLabel`, {
				label: s,
				channelLabel: W
			}) : W
		}), ge = B({
			...e,
			"aria-label": s ? `${s}, ${W}` : void 0
		}, fe ? W : void 0), _e = f.format(`twoDimensionalSlider`), { visuallyHiddenProps: et } = ut({ style: {
			opacity: `0.0001`,
			width: `100%`,
			height: `100%`,
			pointerEvents: `none`
		} }), { colorAreaStyleProps: tt, thumbStyleProps: nt } = _y({
			direction: g,
			state: t,
			xChannel: D,
			yChannel: A,
			zChannel: j
		});
		return {
			colorAreaProps: {
				...ge,
				...se,
				...tt,
				role: `group`
			},
			thumbProps: {
				...ce,
				...nt,
				role: `presentation`
			},
			xInputProps: {
				...me,
				...et,
				...le,
				type: `range`,
				min: t.value.getChannelRange(D).minValue,
				max: t.value.getChannelRange(D).maxValue,
				step: M,
				"aria-roledescription": _e,
				"aria-valuetext": pe(D),
				"aria-orientation": `horizontal`,
				"aria-describedby": e[`aria-describedby`],
				"aria-details": e[`aria-details`],
				disabled: n,
				value: t.value.getChannelValue(D),
				name: l,
				form: d,
				tabIndex: fe || !v || v === `x` ? void 0 : -1,
				"aria-hidden": fe || !v || v === `x` || S ? void 0 : `true`,
				onChange: de
			},
			yInputProps: {
				...he,
				...et,
				...ue,
				type: `range`,
				min: t.value.getChannelRange(A).minValue,
				max: t.value.getChannelRange(A).maxValue,
				step: P,
				"aria-roledescription": _e,
				"aria-valuetext": pe(A),
				"aria-orientation": `vertical`,
				"aria-describedby": e[`aria-describedby`],
				"aria-details": e[`aria-details`],
				disabled: n,
				value: t.value.getChannelValue(A),
				name: u,
				form: d,
				tabIndex: fe || v === `y` ? void 0 : -1,
				"aria-hidden": fe || v === `y` || S ? void 0 : `true`,
				onChange: de
			}
		};
	}({
		...e,
		inputXRef: n,
		inputYRef: r,
		containerRef: t
	}, i), h = S({
		...e,
		defaultClassName: `react-aria-ColorArea`,
		defaultStyle: s.style,
		values: {
			state: i,
			isDisabled: e.isDisabled || !1
		}
	}), g = u(e, { global: !0 });
	return delete g.id, X.createElement(z.div, {
		ref: t,
		...k(g, s, h),
		slot: e.slot || void 0,
		"data-disabled": e.isDisabled || void 0
	}, X.createElement(C, { values: [[n2, i], [mg, {
		state: i,
		thumbProps: p,
		inputXRef: n,
		xInputProps: l,
		inputYRef: r,
		yInputProps: f,
		isDisabled: e.isDisabled
	}]] }, h.children));
});
function i2(e) {
	return X.useMemo(() => {
		if (typeof e == `string`) try {
			return Z(e);
		} catch {
			return;
		}
		return e;
	}, [e]);
}
var a2 = Z(`#000000`), o2 = Z(`#FFFFFF`), s2 = a2.toHexInt(), c2 = o2.toHexInt();
function l2(e, t) {
	let n = e || a2, r = n.toHexInt(), i = Math.min(Math.max(r + t, s2), c2);
	return i !== r && (n = Z(`#${i.toString(16).padStart(6, `0`).toUpperCase()}`)), n;
}
function u2(e, t) {
	let n = i2(`#000`);
	return X.useMemo(() => {
		let r = e || n;
		return t && r ? r.toFormat(t) : r;
	}, [
		n,
		e,
		t
	]);
}
var d2 = X.createContext(null), f2 = X.createContext(null), p2 = X.forwardRef(function(e, t) {
	return [e, t] = d(e, t, d2), e.channel ? X.createElement(m2, {
		...e,
		channel: e.channel,
		forwardedRef: t
	}) : X.createElement(h2, {
		...e,
		forwardedRef: t
	});
});
function m2(e) {
	let { locale: t } = N(), n = function(e) {
		let { channel: t, colorSpace: n, locale: r } = e, i = i2(e.value), a = i2(e.defaultValue), [o, s] = ft(i, a ?? null, e.onChange), c = u2(o, n), [l] = X.useState(o), u = a ?? l, d = u2(u, n), f = c.getChannelValue(t), p = c.getChannelRange(t), m = X.useMemo(() => c.getChannelFormatOptions(t), [c, t]), h = m.style === `percent` && p.maxValue === 100 ? 100 : 1;
		return {
			...rn({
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
	}({
		...e,
		locale: t
	}), r = X.useRef(null), [i, a] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: o, inputProps: s, descriptionProps: c, errorMessageProps: l, ...u } = function(e, t, n) {
		let { locale: r } = N();
		return on({
			...e,
			value: void 0,
			defaultValue: void 0,
			onChange: void 0,
			validate: void 0,
			"aria-label": e[`aria-label`] || (e.label || e[`aria-labelledby`] ? void 0 : t.colorValue.getChannelName(e.channel, r))
		}, t, n);
	}({
		...p(e),
		label: a,
		validationBehavior: e.validationBehavior ?? `native`
	}, n, r);
	return X.createElement(X.Fragment, null, g2(e, n, e.forwardedRef, s, r, o, i, c, l, u), e.name && X.createElement(`input`, {
		type: `hidden`,
		name: e.name,
		form: e.form,
		value: isNaN(n.numberValue) ? `` : n.numberValue
	}));
}
function h2(e) {
	let t = function(e) {
		let { value: t, defaultValue: n, onChange: r } = e, { step: i } = a2.getChannelRange(`red`), a = i2(n), [o, s] = ft(i2(t), a, r), [c] = X.useState(o), [l, u] = X.useState(() => (t || n) && o ? o.toString(`hex`) : ``), d = ln({
			...e,
			value: o
		}), f = (e) => {
			o && e && e.toHexInt() === o.toHexInt() || s(e);
		}, [p, m] = X.useState(o);
		p !== o && (u(o ? o.toString(`hex`) : ``), m(o));
		let h = X.useMemo(() => {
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
			let e = l2(h, i);
			e === o && u(e.toString(`hex`)), f(e), d.commitValidation();
		}, v = () => {
			let e = l2(h, -i);
			e === o && u(e.toString(`hex`)), f(e), d.commitValidation();
		}, y = () => f(o2), b = () => f(a2), x = (e) => e === `` || !!e.match(/^#?[0-9a-f]{0,6}$/i)?.[0];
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
	}({
		...e,
		validationBehavior: e.validationBehavior ?? `native`
	}), n = X.useRef(null), [r, i] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { labelProps: a, inputProps: o, descriptionProps: s, errorMessageProps: l, ...u } = function(e, t, n) {
		let { isDisabled: r, isReadOnly: i, isRequired: a, isWheelDisabled: o, validationBehavior: s = `aria`, onKeyDown: l, onKeyUp: u } = e, { colorValue: d, inputValue: f, increment: p, decrement: m, incrementToMax: h, decrementToMin: g, commit: _, commitValidation: v } = t, y = M(), { spinButtonProps: b } = nn({
			isDisabled: r,
			isReadOnly: i,
			isRequired: a,
			maxValue: 0xffffff,
			minValue: 0,
			onIncrement: p,
			onIncrementToMax: h,
			onDecrement: m,
			onDecrementToMin: g,
			value: d ? d.toHexInt() : void 0,
			textValue: d ? d.toString(`hex`) : void 0
		}), [x, S] = X.useState(!1), { focusWithinProps: C } = c({
			isDisabled: r,
			onFocusWithinChange: S
		}), w = X.useCallback((e) => {
			Math.abs(e.deltaY) <= Math.abs(e.deltaX) || (e.deltaY > 0 ? p() : e.deltaY < 0 && m());
		}, [m, p]);
		tn({
			onScroll: w,
			isDisabled: o || r || i || !x
		}, n);
		let { keyboardProps: E } = T({
			isDisabled: r || i,
			shortcuts: { Enter: () => (ng.flushSync(() => {
				_();
			}), v(), { shouldPreventDefault: !1 }) },
			onKeyDown: l,
			onKeyUp: u
		}), D = (e) => {
			t.validate(e) && t.setInputValue(e);
		}, { inputProps: O, ...A } = an({
			...e,
			id: y,
			value: f,
			defaultValue: `!`,
			validate: void 0,
			[fn]: t,
			type: `text`,
			autoComplete: `off`,
			onChange: D,
			onKeyDown: void 0,
			onKeyUp: void 0
		}, t, n);
		return ct(n, t.defaultColorValue, t.setColorValue), O = k(E, O, b, C, {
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
	}({
		...p(e),
		label: i,
		validationBehavior: e.validationBehavior ?? `native`
	}, t, n);
	return g2(e, t, e.forwardedRef, o, n, a, r, s, l, u);
}
function g2(e, t, n, r, i, a, o, s, c, l) {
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
		[f2, t],
		[ht, {
			...r,
			ref: i
		}],
		[F, {
			...a,
			ref: o
		}],
		[pt, {
			role: `presentation`,
			isInvalid: l.isInvalid,
			isDisabled: e.isDisabled || !1
		}],
		[_t, { slots: {
			description: s,
			errorMessage: c
		} }],
		[st, l]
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
var _2 = X.createContext(null), e4 = X.createContext(null), t4 = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, _2);
	let { locale: n } = N(), r = function(e) {
		let { channel: t, colorSpace: n, value: r, defaultValue: i, onChange: a, locale: o, ...s } = e;
		if (r == null && i == null) throw Error(`useColorSliderState requires a value or defaultValue`);
		r &&= hv(r), i &&= hv(i);
		let [c, l] = ft(r, i, a), u = X.useMemo(() => n && c ? c.toFormat(n) : c, [c, n]), [d] = X.useState(c), f = i ?? d, p = X.useMemo(() => n && f ? f.toFormat(n) : f, [f, n]), m = X.useMemo(() => new Intl.NumberFormat(), []), h = rr({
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
				l(hv(e));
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
	}({
		...e,
		locale: n
	}), i = X.useRef(null), a = X.useRef(null), [o, s] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { trackProps: c, thumbProps: l, inputProps: f, labelProps: p, outputProps: m } = function(e, t) {
		let { trackRef: n, inputRef: r, orientation: i, channel: a, "aria-label": o, name: s, form: c } = e, { locale: l, direction: u } = N();
		e.label || o || e[`aria-labelledby`] || (o = t.value.getChannelName(a, l));
		let { groupProps: d, trackProps: f, labelProps: p, outputProps: m } = _n({
			...e,
			"aria-label": o
		}, t, n), { inputProps: h, thumbProps: g } = hn({
			index: 0,
			orientation: i,
			isDisabled: e.isDisabled,
			name: s,
			form: c,
			trackRef: n,
			inputRef: r
		}, t), _ = t.getDisplayColor(), v = () => {
			let e;
			switch (e = i === `vertical` ? `top` : u === `ltr` ? `right` : `left`, a) {
				case `hue`: {
					let t = [
						0,
						60,
						120,
						180,
						240,
						300,
						360
					].map((e) => _.withChannelValue(`hue`, e).toString(`css`)).join(`, `);
					return `linear-gradient(to ${e}, ${t})`;
				}
				case `lightness`: {
					let n = t.getThumbMinValue(0), r = t.getThumbMaxValue(0), i = _.withChannelValue(a, n).toString(`css`), o = _.withChannelValue(a, (r - n) / 2).toString(`css`), s = _.withChannelValue(a, r).toString(`css`);
					return `linear-gradient(to ${e}, ${i}, ${o}, ${s})`;
				}
				case `saturation`:
				case `brightness`:
				case `red`:
				case `green`:
				case `blue`:
				case `alpha`: {
					let n = _.withChannelValue(a, t.getThumbMinValue(0)).toString(`css`), r = _.withChannelValue(a, t.getThumbMaxValue(0)).toString(`css`);
					return `linear-gradient(to ${e}, ${n}, ${r})`;
				}
				default: throw Error(`Unknown color channel: ` + a);
			}
		}, y = { forcedColorAdjust: `none` };
		a === `hue` ? h[`aria-valuetext`] += `, ${_.getHueName(l)}` : a !== `alpha` && (h[`aria-valuetext`] += `, ${_.getColorName(l)}`);
		let { visuallyHiddenProps: b } = ut({ style: {
			opacity: `0.0001`,
			width: `100%`,
			height: `100%`,
			pointerEvents: `none`
		} });
		return {
			trackProps: {
				...k(d, f),
				style: {
					...f.style,
					...y,
					background: v()
				}
			},
			inputProps: {
				...h,
				style: {
					...h.style,
					...b.style
				}
			},
			thumbProps: {
				...g,
				style: {
					...g.style,
					...y
				}
			},
			labelProps: p,
			outputProps: m
		};
	}({
		...e,
		label: s,
		trackRef: i,
		inputRef: a
	}, r), h = S({
		...e,
		values: {
			orientation: r.orientation,
			isDisabled: r.isDisabled,
			state: r
		},
		defaultClassName: `react-aria-ColorSlider`
	}), g = u(e, { global: !0 });
	return delete g.id, X.createElement(C, { values: [
		[e4, r],
		[nr, r],
		[tr, {
			...c,
			ref: i
		}],
		[gn, m],
		[F, {
			...p,
			ref: o,
			children: r.value.getChannelName(e.channel, n)
		}],
		[mg, {
			state: r,
			thumbProps: l,
			inputXRef: a,
			xInputProps: f,
			isDisabled: e.isDisabled
		}]
	] }, X.createElement(z.div, {
		...g,
		...h,
		ref: t,
		slot: e.slot || void 0,
		"data-orientation": r.orientation,
		"data-disabled": r.isDisabled || void 0
	}));
}), n4 = X.createContext(null), r4 = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, n4);
	let { colorSwatchProps: n, color: r } = function(e) {
		let { color: t, colorName: n } = e, r = t || `#fff0`, i = X.useMemo(() => typeof r == `string` ? Z(r) : r, [r]), { locale: a } = N(), o = u(e, { labelable: !0 }), s = it(function(e) {
			return e && e.__esModule ? e.default : e;
		}(m1), `@react-aria/color`), c = M(e.id);
		return n ||= i.getChannelValue(`alpha`) === 0 ? s.format(`transparent`) : i.getColorName(a), {
			colorSwatchProps: {
				...o,
				role: `img`,
				"aria-roledescription": s.format(`colorSwatch`),
				"aria-label": [n, e[`aria-label`] || ``].filter(Boolean).join(`, `),
				"aria-labelledby": e[`aria-labelledby`] ? `${c} ${e[`aria-labelledby`]}` : void 0,
				id: c,
				style: {
					backgroundColor: i.toString(`css`),
					forcedColorAdjust: `none`
				}
			},
			color: i || null
		};
	}(e), i = S({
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
function i4(e) {
	let t = i2(e.value), n = i2(e.defaultValue || `#000000`), [r, i] = ft(t || void 0, n, e.onChange);
	return {
		color: r,
		setColor(e) {
			e != null && i(e || Z(`#000000`));
		}
	};
}
var a4 = X.createContext(null), o4 = X.createContext(null), s4 = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, a4);
	let n = i4(e), r = X.useMemo(() => new Map(), []), i = it(function(e) {
		return e && e.__esModule ? e.default : e;
	}(ar), `react-aria-components`);
	return X.createElement(cr, {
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
	}, X.createElement(o4.Provider, { value: r }, e.children));
}), c4 = X.forwardRef(function(e, t) {
	let n = e.color || `#0000`, r = X.useMemo(() => typeof n == `string` ? Z(n) : n, [n]), { locale: i } = N(), a = X.useContext(o4);
	X.useEffect(() => {
		let e = r.toString(`hexa`);
		return a.set(e, r), () => {
			a.delete(e);
		};
	}, [r, a]);
	let o = (e) => typeof e == `function` ? (t) => e({
		...t,
		color: r
	}) : e;
	return X.createElement(sr, {
		...e,
		render: e.render,
		ref: t,
		id: r.toString(`hexa`),
		textValue: r.getColorName(i),
		className: o(e.className || `react-aria-ColorSwatchPickerItem`),
		style: o(e.style)
	}, l(o(e.children), (e) => X.createElement(n4.Provider, { value: { color: r } }, e)));
}), l4 = X.createContext(null), u4 = X.createContext(null), d4 = X.createContext(null);
function f4(e) {
	let t = D(u4, e.slot);
	e = k(t, e);
	let n = i4(e), r = S({
		...e,
		values: { color: n.color }
	});
	return X.createElement(C, { values: [
		[d4, n],
		[_2, {
			value: n.color,
			onChange: n.setColor
		}],
		[t2, {
			value: n.color,
			onChange: n.setColor
		}],
		[l4, {
			value: n.color,
			onChange: n.setColor
		}],
		[d2, {
			value: n.color,
			onChange: n.setColor
		}],
		[n4, { color: n.color }],
		[a4, {
			value: n.color,
			onChange: n.setColor
		}]
	] }, r.children);
}
var p4 = [
	`day`,
	`month`,
	`year`
], m4 = {
	hour: 1,
	minute: 2,
	second: 3
};
function h4(e) {
	let { state: t } = e, { containerProps: n, inputProps: r } = function(e, t) {
		let { autoComplete: n, isDisabled: r, name: i } = e, { visuallyHiddenProps: a } = ut({ style: {
			position: `fixed`,
			top: 0,
			left: 0
		} }), o = 60;
		t.granularity === `second` ? o = 1 : t.granularity === `hour` && (o = 3600);
		let s = ``;
		t.value && (s = t.granularity === `day` ? q(t.value).toString() : ru(`timeZone` in t.value ? function(e) {
			return au(e, rl());
		}(t.value) : t.value).toString());
		let c = t.granularity === `day` ? `date` : `datetime-local`, l = [
			`hour`,
			`minute`,
			`second`
		], u = 0;
		return l.includes(t.granularity) && (u = m4[t.granularity], l = l.slice(0, u)), {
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
						let e = ud(n);
						if (t.granularity === `day` && (e = ld(n)), `setSegment` in t) for (let n in e) p4.includes(n) && t.setSegment(n, e[n]), l.includes(n) && t.setSegment(n, e[n]);
						t.setValue(e);
					} catch {}
				}
			}
		};
	}({ ...e }, t);
	return X.createElement(`div`, {
		...n,
		"data-testid": `hidden-dateinput-container`
	}, X.createElement(`input`, r));
}
var g4 = {};
g4 = {
	calendar: `التقويم`,
	day: `يوم`,
	dayPeriod: `ص/م`,
	endDate: `تاريخ الانتهاء`,
	era: `العصر`,
	hour: `الساعات`,
	minute: `الدقائق`,
	month: `الشهر`,
	second: `الثواني`,
	selectedDateDescription: (e) => `تاريخ محدد: ${e.date}`,
	selectedRangeDescription: (e) => `المدى الزمني المحدد: ${e.startDate} إلى ${e.endDate}`,
	selectedTimeDescription: (e) => `الوقت المحدد: ${e.time}`,
	startDate: `تاريخ البدء`,
	timeZoneName: `التوقيت`,
	weekday: `اليوم`,
	year: `السنة`
};
var _4 = {};
_4 = {
	calendar: `Календар`,
	day: `ден`,
	dayPeriod: `пр.об./сл.об.`,
	endDate: `Крайна дата`,
	era: `ера`,
	hour: `час`,
	minute: `минута`,
	month: `месец`,
	second: `секунда`,
	selectedDateDescription: (e) => `Избрана дата: ${e.date}`,
	selectedRangeDescription: (e) => `Избран диапазон: ${e.startDate} до ${e.endDate}`,
	selectedTimeDescription: (e) => `Избрано време: ${e.time}`,
	startDate: `Начална дата`,
	timeZoneName: `часова зона`,
	weekday: `ден от седмицата`,
	year: `година`
};
var e3 = {};
e3 = {
	calendar: `Kalendář`,
	day: `den`,
	dayPeriod: `část dne`,
	endDate: `Konečné datum`,
	era: `letopočet`,
	hour: `hodina`,
	minute: `minuta`,
	month: `měsíc`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Vybrané datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrané období: ${e.startDate} až ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybraný čas: ${e.time}`,
	startDate: `Počáteční datum`,
	timeZoneName: `časové pásmo`,
	weekday: `den v týdnu`,
	year: `rok`
};
var t3 = {};
t3 = {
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
var n3 = {};
n3 = {
	calendar: `Kalender`,
	day: `Tag`,
	dayPeriod: `Tageshälfte`,
	endDate: `Enddatum`,
	era: `Epoche`,
	hour: `Stunde`,
	minute: `Minute`,
	month: `Monat`,
	second: `Sekunde`,
	selectedDateDescription: (e) => `Ausgewähltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgewählter Bereich: ${e.startDate} bis ${e.endDate}`,
	selectedTimeDescription: (e) => `Ausgewählte Zeit: ${e.time}`,
	startDate: `Startdatum`,
	timeZoneName: `Zeitzone`,
	weekday: `Wochentag`,
	year: `Jahr`
};
var r3 = {};
r3 = {
	calendar: `Ημερολόγιο`,
	day: `ημέρα`,
	dayPeriod: `π.μ./μ.μ.`,
	endDate: `Ημερομηνία λήξης`,
	era: `περίοδος`,
	hour: `ώρα`,
	minute: `λεπτό`,
	month: `μήνας`,
	second: `δευτερόλεπτο`,
	selectedDateDescription: (e) => `Επιλεγμένη ημερομηνία: ${e.date}`,
	selectedRangeDescription: (e) => `Επιλεγμένο εύρος: ${e.startDate} έως ${e.endDate}`,
	selectedTimeDescription: (e) => `Επιλεγμένη ώρα: ${e.time}`,
	startDate: `Ημερομηνία έναρξης`,
	timeZoneName: `ζώνη ώρας`,
	weekday: `καθημερινή`,
	year: `έτος`
};
var i3 = {};
i3 = {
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
var a3 = {};
a3 = {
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
var o3 = {};
o3 = {
	calendar: `Kalender`,
	day: `päev`,
	dayPeriod: `enne/pärast lõunat`,
	endDate: `Lõppkuupäev`,
	era: `ajastu`,
	hour: `tund`,
	minute: `minut`,
	month: `kuu`,
	second: `sekund`,
	selectedDateDescription: (e) => `Valitud kuupäev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.startDate} kuni ${e.endDate}`,
	selectedTimeDescription: (e) => `Valitud aeg: ${e.time}`,
	startDate: `Alguskuupäev`,
	timeZoneName: `ajavöönd`,
	weekday: `nädalapäev`,
	year: `aasta`
};
var s3 = {};
s3 = {
	calendar: `Kalenteri`,
	day: `päivä`,
	dayPeriod: `vuorokaudenaika`,
	endDate: `Päättymispäivä`,
	era: `aikakausi`,
	hour: `tunti`,
	minute: `minuutti`,
	month: `kuukausi`,
	second: `sekunti`,
	selectedDateDescription: (e) => `Valittu päivämäärä: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikaväli: ${e.startDate} – ${e.endDate}`,
	selectedTimeDescription: (e) => `Valittu aika: ${e.time}`,
	startDate: `Alkamispäivä`,
	timeZoneName: `aikavyöhyke`,
	weekday: `viikonpäivä`,
	year: `vuosi`
};
var c3 = {};
c3 = {
	calendar: `Calendrier`,
	day: `jour`,
	dayPeriod: `cadran`,
	endDate: `Date de fin`,
	era: `ère`,
	hour: `heure`,
	minute: `minute`,
	month: `mois`,
	second: `seconde`,
	selectedDateDescription: (e) => `Date sélectionnée\xA0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage sélectionnée\xA0: ${e.startDate} au ${e.endDate}`,
	selectedTimeDescription: (e) => `Heure choisie\xa0: ${e.time}`,
	startDate: `Date de début`,
	timeZoneName: `fuseau horaire`,
	weekday: `jour de la semaine`,
	year: `année`
};
var l3 = {};
l3 = {
	calendar: `לוח שנה`,
	day: `יום`,
	dayPeriod: `לפנה״צ/אחה״צ`,
	endDate: `תאריך סיום`,
	era: `תקופה`,
	hour: `שעה`,
	minute: `דקה`,
	month: `חודש`,
	second: `שנייה`,
	selectedDateDescription: (e) => `תאריך נבחר: ${e.date}`,
	selectedRangeDescription: (e) => `טווח נבחר: ${e.startDate} עד ${e.endDate}`,
	selectedTimeDescription: (e) => `זמן נבחר: ${e.time}`,
	startDate: `תאריך התחלה`,
	timeZoneName: `אזור זמן`,
	weekday: `יום בשבוע`,
	year: `שנה`
};
var u3 = {};
u3 = {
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
var d3 = {};
d3 = {
	calendar: `Naptár`,
	day: `nap`,
	dayPeriod: `napszak`,
	endDate: `Befejező dátum`,
	era: `éra`,
	hour: `óra`,
	minute: `perc`,
	month: `hónap`,
	second: `másodperc`,
	selectedDateDescription: (e) => `Kijelölt dátum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijelölt tartomány: ${e.startDate}–${e.endDate}`,
	selectedTimeDescription: (e) => `Kijelölt idő: ${e.time}`,
	startDate: `Kezdő dátum`,
	timeZoneName: `időzóna`,
	weekday: `hét napja`,
	year: `év`
};
var f3 = {};
f3 = {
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
var p3 = {};
p3 = {
	calendar: `カレンダー`,
	day: `日`,
	dayPeriod: `午前/午後`,
	endDate: `終了日`,
	era: `時代`,
	hour: `時`,
	minute: `分`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `選択した日付 : ${e.date}`,
	selectedRangeDescription: (e) => `選択範囲 : ${e.startDate} から ${e.endDate}`,
	selectedTimeDescription: (e) => `選択した時間 : ${e.time}`,
	startDate: `開始日`,
	timeZoneName: `タイムゾーン`,
	weekday: `曜日`,
	year: `年`
};
var m3 = {};
m3 = {
	calendar: `달력`,
	day: `일`,
	dayPeriod: `오전/오후`,
	endDate: `종료일`,
	era: `연호`,
	hour: `시`,
	minute: `분`,
	month: `월`,
	second: `초`,
	selectedDateDescription: (e) => `선택 일자: ${e.date}`,
	selectedRangeDescription: (e) => `선택 범위: ${e.startDate} ~ ${e.endDate}`,
	selectedTimeDescription: (e) => `선택 시간: ${e.time}`,
	startDate: `시작일`,
	timeZoneName: `시간대`,
	weekday: `요일`,
	year: `년`
};
var h3 = {};
h3 = {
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
var g3 = {};
g3 = {
	calendar: `Kalendārs`,
	day: `diena`,
	dayPeriod: `priekšpusdienā/pēcpusdienā`,
	endDate: `Beigu datums`,
	era: `ēra`,
	hour: `stundas`,
	minute: `minūtes`,
	month: `mēnesis`,
	second: `sekundes`,
	selectedDateDescription: (e) => `Atlasītais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlasītais diapazons: no ${e.startDate} līdz ${e.endDate}`,
	selectedTimeDescription: (e) => `Atlasītais laiks: ${e.time}`,
	startDate: `Sākuma datums`,
	timeZoneName: `laika josla`,
	weekday: `nedēļas diena`,
	year: `gads`
};
var _3 = {};
_3 = {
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
	selectedRangeDescription: (e) => `Valgt område: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tid: ${e.time}`,
	startDate: `Startdato`,
	timeZoneName: `tidssone`,
	weekday: `ukedag`,
	year: `år`
};
var e6 = {};
e6 = {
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
var t6 = {};
t6 = {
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
var n6 = {};
n6 = {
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
var r6 = {};
r6 = {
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
var i6 = {};
i6 = {
	calendar: `Calendar`,
	day: `zi`,
	dayPeriod: `a.m/p.m.`,
	endDate: `Dată final`,
	era: `eră`,
	hour: `oră`,
	minute: `minut`,
	month: `lună`,
	second: `secundă`,
	selectedDateDescription: (e) => `Dată selectată: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: de la ${e.startDate} până la ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selectată: ${e.time}`,
	startDate: `Dată început`,
	timeZoneName: `fus orar`,
	weekday: `ziua din săptămână`,
	year: `an`
};
var a6 = {};
a6 = {
	calendar: `Календарь`,
	day: `день`,
	dayPeriod: `AM/PM`,
	endDate: `Дата окончания`,
	era: `эра`,
	hour: `час`,
	minute: `минута`,
	month: `месяц`,
	second: `секунда`,
	selectedDateDescription: (e) => `Выбранная дата: ${e.date}`,
	selectedRangeDescription: (e) => `Выбранный диапазон: с ${e.startDate} по ${e.endDate}`,
	selectedTimeDescription: (e) => `Выбранное время: ${e.time}`,
	startDate: `Дата начала`,
	timeZoneName: `часовой пояс`,
	weekday: `день недели`,
	year: `год`
};
var o6 = {};
o6 = {
	calendar: `Kalendár`,
	day: `deň`,
	dayPeriod: `AM/PM`,
	endDate: `Dátum ukončenia`,
	era: `letopočet`,
	hour: `hodina`,
	minute: `minúta`,
	month: `mesiac`,
	second: `sekunda`,
	selectedDateDescription: (e) => `Vybratý dátum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybratý rozsah: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybratý čas: ${e.time}`,
	startDate: `Dátum začatia`,
	timeZoneName: `časové pásmo`,
	weekday: `deň týždňa`,
	year: `rok`
};
var s6 = {};
s6 = {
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
	selectedRangeDescription: (e) => `Izbrano območje: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izbrani čas: ${e.time}`,
	startDate: `Datum začetka`,
	timeZoneName: `časovni pas`,
	weekday: `dan v tednu`,
	year: `leto`
};
var c6 = {};
c6 = {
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
var l6 = {};
l6 = {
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
var u6 = {};
u6 = {
	calendar: `Takvim`,
	day: `gün`,
	dayPeriod: `ÖÖ/ÖS`,
	endDate: `Bitiş Tarihi`,
	era: `çağ`,
	hour: `saat`,
	minute: `dakika`,
	month: `ay`,
	second: `saniye`,
	selectedDateDescription: (e) => `Seçilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Seçilen Aralık: ${e.startDate} - ${e.endDate}`,
	selectedTimeDescription: (e) => `Seçilen Zaman: ${e.time}`,
	startDate: `Başlangıç Tarihi`,
	timeZoneName: `saat dilimi`,
	weekday: `haftanın günü`,
	year: `yıl`
};
var d6 = {};
d6 = {
	calendar: `Календар`,
	day: `день`,
	dayPeriod: `дп/пп`,
	endDate: `Дата завершення`,
	era: `ера`,
	hour: `година`,
	minute: `хвилина`,
	month: `місяць`,
	second: `секунда`,
	selectedDateDescription: (e) => `Вибрана дата: ${e.date}`,
	selectedRangeDescription: (e) => `Вибраний діапазон: ${e.startDate} — ${e.endDate}`,
	selectedTimeDescription: (e) => `Вибраний час: ${e.time}`,
	startDate: `Дата початку`,
	timeZoneName: `часовий пояс`,
	weekday: `день тижня`,
	year: `рік`
};
var f6 = {};
f6 = {
	calendar: `日历`,
	day: `日`,
	dayPeriod: `上午/下午`,
	endDate: `结束日期`,
	era: `纪元`,
	hour: `小时`,
	minute: `分钟`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `选定的日期：${e.date}`,
	selectedRangeDescription: (e) => `选定的范围：${e.startDate} 至 ${e.endDate}`,
	selectedTimeDescription: (e) => `选定的时间：${e.time}`,
	startDate: `开始日期`,
	timeZoneName: `时区`,
	weekday: `工作日`,
	year: `年`
};
var p6 = {};
p6 = {
	calendar: `日曆`,
	day: `日`,
	dayPeriod: `上午/下午`,
	endDate: `結束日期`,
	era: `纪元`,
	hour: `小时`,
	minute: `分钟`,
	month: `月`,
	second: `秒`,
	selectedDateDescription: (e) => `選定的日期：${e.date}`,
	selectedRangeDescription: (e) => `選定的範圍：${e.startDate} 至 ${e.endDate}`,
	selectedTimeDescription: (e) => `選定的時間：${e.time}`,
	startDate: `開始日期`,
	timeZoneName: `时区`,
	weekday: `工作日`,
	year: `年`
};
var m6 = {};
m6 = {
	"ar-AE": g4,
	"bg-BG": _4,
	"cs-CZ": e3,
	"da-DK": t3,
	"de-DE": n3,
	"el-GR": r3,
	"en-US": i3,
	"es-ES": a3,
	"et-EE": o3,
	"fi-FI": s3,
	"fr-FR": c3,
	"he-IL": l3,
	"hr-HR": u3,
	"hu-HU": d3,
	"it-IT": f3,
	"ja-JP": p3,
	"ko-KR": m3,
	"lt-LT": h3,
	"lv-LV": g3,
	"nb-NO": _3,
	"nl-NL": e6,
	"pl-PL": t6,
	"pt-BR": n6,
	"pt-PT": r6,
	"ro-RO": i6,
	"ru-RU": a6,
	"sk-SK": o6,
	"sl-SI": s6,
	"sr-SP": c6,
	"sv-SE": l6,
	"tr-TR": u6,
	"uk-UA": d6,
	"zh-CN": f6,
	"zh-TW": p6
};
function h6(e, t, n) {
	let { direction: r } = N(), i = X.useMemo(() => oi(t), [t]), { keyboardProps: a } = T({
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
				if (n) return !1;
				if (r === `rtl`) {
					if (t.current) {
						let n = y(e), r = g6(t.current, n.getBoundingClientRect().left, -1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusPrevious();
					return;
				}
				return !1;
			},
			ArrowRight: (e) => {
				if (n) return !1;
				if (r === `rtl`) {
					if (t.current) {
						let n = y(e), r = g6(t.current, n.getBoundingClientRect().left, 1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusNext();
					return;
				}
				return !1;
			}
		},
		allowRepeats: !0
	}), o = () => {
		if (!t.current) return;
		let e = window.event ? y(window.event) : null, n = si(t.current, { tabbable: !0 });
		if (!(e &&= (n.currentNode = e, n.previousNode()))) {
			let t;
			do
				(t = n.lastChild()) && (e = t);
			while (t);
		}
		for (; e?.hasAttribute(`data-placeholder`);) {
			let t = n.previousNode();
			if (t && t.hasAttribute(`data-placeholder`)) e = t;
			else break;
		}
		e && e.focus();
	}, { pressProps: s } = f({
		preventFocusOnPress: !0,
		allowTextSelectionOnPress: !0,
		onPressStart(e) {
			e.pointerType === `mouse` && o();
		},
		onPress(e) {
			(e.pointerType === `touch` || e.pointerType === `pen`) && o();
		}
	});
	return k(s, a);
}
function g6(e, t, n) {
	let r = si(e, { tabbable: !0 }), i = r.nextNode(), a = null, o = 1 / 0;
	for (; i;) {
		let e = i.getBoundingClientRect().left - t, s = Math.abs(e);
		Math.sign(e) === n && s < o && (a = i, o = s), i = r.nextNode();
	}
	return a;
}
var _6 = new WeakMap(), eb = `__reactAriaDateFieldRole`, tb = `__reactAriaDateFieldFocusManager`, nb = class {
	constructor(e, t) {
		this.locale = e, this.dictionary = t;
	}
	of(e) {
		return this.dictionary.getStringForLocale(e, this.locale);
	}
}, rb = {};
rb = {
	rangeOverflow: (e) => `يجب أن تكون القيمة ${e.maxValue} أو قبل ذلك.`,
	rangeReversed: `تاريخ البدء يجب أن يكون قبل تاريخ الانتهاء.`,
	rangeUnderflow: (e) => `يجب أن تكون القيمة ${e.minValue} أو بعد ذلك.`,
	unavailableDate: `البيانات المحددة غير متاحة.`
};
var ib = {};
ib = {
	rangeOverflow: (e) => `Стойността трябва да е ${e.maxValue} или по-ранна.`,
	rangeReversed: `Началната дата трябва да е преди крайната.`,
	rangeUnderflow: (e) => `Стойността трябва да е ${e.minValue} или по-късно.`,
	unavailableDate: `Избраната дата не е налична.`
};
var ab = {};
ab = {
	rangeOverflow: (e) => `Hodnota musí být ${e.maxValue} nebo dřívější.`,
	rangeReversed: `Datum zahájení musí předcházet datu ukončení.`,
	rangeUnderflow: (e) => `Hodnota musí být ${e.minValue} nebo pozdější.`,
	unavailableDate: `Vybrané datum není k dispozici.`
};
var ob = {};
ob = {
	rangeOverflow: (e) => `Værdien skal være ${e.maxValue} eller tidligere.`,
	rangeReversed: `Startdatoen skal være før slutdatoen.`,
	rangeUnderflow: (e) => `Værdien skal være ${e.minValue} eller nyere.`,
	unavailableDate: `Den valgte dato er ikke tilgængelig.`
};
var sb = {};
sb = {
	rangeOverflow: (e) => `Der Wert muss ${e.maxValue} oder früher sein.`,
	rangeReversed: `Das Startdatum muss vor dem Enddatum liegen.`,
	rangeUnderflow: (e) => `Der Wert muss ${e.minValue} oder später sein.`,
	unavailableDate: `Das ausgewählte Datum ist nicht verfügbar.`
};
var cb = {};
cb = {
	rangeOverflow: (e) => `Η τιμή πρέπει να είναι ${e.maxValue} ή παλαιότερη.`,
	rangeReversed: `Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης.`,
	rangeUnderflow: (e) => `Η τιμή πρέπει να είναι ${e.minValue} ή μεταγενέστερη.`,
	unavailableDate: `Η επιλεγμένη ημερομηνία δεν είναι διαθέσιμη.`
};
var lb = {};
lb = {
	rangeUnderflow: (e) => `Value must be ${e.minValue} or later.`,
	rangeOverflow: (e) => `Value must be ${e.maxValue} or earlier.`,
	rangeReversed: `Start date must be before end date.`,
	unavailableDate: `Selected date unavailable.`
};
var ub = {};
ub = {
	rangeOverflow: (e) => `El valor debe ser ${e.maxValue} o anterior.`,
	rangeReversed: `La fecha de inicio debe ser anterior a la fecha de finalización.`,
	rangeUnderflow: (e) => `El valor debe ser ${e.minValue} o posterior.`,
	unavailableDate: `Fecha seleccionada no disponible.`
};
var db = {};
db = {
	rangeOverflow: (e) => `Väärtus peab olema ${e.maxValue} või varasem.`,
	rangeReversed: `Alguskuupäev peab olema enne lõppkuupäeva.`,
	rangeUnderflow: (e) => `Väärtus peab olema ${e.minValue} või hilisem.`,
	unavailableDate: `Valitud kuupäev pole saadaval.`
};
var fb = {};
fb = {
	rangeOverflow: (e) => `Arvon on oltava ${e.maxValue} tai sitä aikaisempi.`,
	rangeReversed: `Aloituspäivän on oltava ennen lopetuspäivää.`,
	rangeUnderflow: (e) => `Arvon on oltava ${e.minValue} tai sitä myöhäisempi.`,
	unavailableDate: `Valittu päivämäärä ei ole käytettävissä.`
};
var pb = {};
pb = {
	rangeOverflow: (e) => `La valeur doit être ${e.maxValue} ou antérieure.`,
	rangeReversed: `La date de début doit être antérieure à la date de fin.`,
	rangeUnderflow: (e) => `La valeur doit être ${e.minValue} ou ultérieure.`,
	unavailableDate: `La date sélectionnée n’est pas disponible.`
};
var mb = {};
mb = {
	rangeOverflow: (e) => `הערך חייב להיות ${e.maxValue} או מוקדם יותר.`,
	rangeReversed: `תאריך ההתחלה חייב להיות לפני תאריך הסיום.`,
	rangeUnderflow: (e) => `הערך חייב להיות ${e.minValue} או מאוחר יותר.`,
	unavailableDate: `התאריך הנבחר אינו זמין.`
};
var hb = {};
hb = {
	rangeOverflow: (e) => `Vrijednost mora biti ${e.maxValue} ili ranije.`,
	rangeReversed: `Datum početka mora biti prije datuma završetka.`,
	rangeUnderflow: (e) => `Vrijednost mora biti ${e.minValue} ili kasnije.`,
	unavailableDate: `Odabrani datum nije dostupan.`
};
var gb = {};
gb = {
	rangeOverflow: (e) => `Az értéknek ${e.maxValue} vagy korábbinak kell lennie.`,
	rangeReversed: `A kezdő dátumnak a befejező dátumnál korábbinak kell lennie.`,
	rangeUnderflow: (e) => `Az értéknek ${e.minValue} vagy későbbinek kell lennie.`,
	unavailableDate: `A kiválasztott dátum nem érhető el.`
};
var _b = {};
_b = {
	rangeOverflow: (e) => `Il valore deve essere ${e.maxValue} o precedente.`,
	rangeReversed: `La data di inizio deve essere antecedente alla data di fine.`,
	rangeUnderflow: (e) => `Il valore deve essere ${e.minValue} o successivo.`,
	unavailableDate: `Data selezionata non disponibile.`
};
var e8 = {};
e8 = {
	rangeOverflow: (e) => `値は ${e.maxValue} 以下にする必要があります。`,
	rangeReversed: `開始日は終了日より前にする必要があります。`,
	rangeUnderflow: (e) => `値は ${e.minValue} 以上にする必要があります。`,
	unavailableDate: `選択した日付は使用できません。`
};
var t8 = {};
t8 = {
	rangeOverflow: (e) => `값은 ${e.maxValue} 이전이어야 합니다.`,
	rangeReversed: `시작일은 종료일 이전이어야 합니다.`,
	rangeUnderflow: (e) => `값은 ${e.minValue} 이후여야 합니다.`,
	unavailableDate: `선택한 날짜를 사용할 수 없습니다.`
};
var n8 = {};
n8 = {
	rangeOverflow: (e) => `Reikšmė turi būti ${e.maxValue} arba ankstesnė.`,
	rangeReversed: `Pradžios data turi būti ankstesnė nei pabaigos data.`,
	rangeUnderflow: (e) => `Reikšmė turi būti ${e.minValue} arba naujesnė.`,
	unavailableDate: `Pasirinkta data nepasiekiama.`
};
var r8 = {};
r8 = {
	rangeOverflow: (e) => `Vērtībai ir jābūt ${e.maxValue} vai agrākai.`,
	rangeReversed: `Sākuma datumam ir jābūt pirms beigu datuma.`,
	rangeUnderflow: (e) => `Vērtībai ir jābūt ${e.minValue} vai vēlākai.`,
	unavailableDate: `Atlasītais datums nav pieejams.`
};
var i8 = {};
i8 = {
	rangeOverflow: (e) => `Verdien må være ${e.maxValue} eller tidligere.`,
	rangeReversed: `Startdatoen må være før sluttdatoen.`,
	rangeUnderflow: (e) => `Verdien må være ${e.minValue} eller senere.`,
	unavailableDate: `Valgt dato utilgjengelig.`
};
var a8 = {};
a8 = {
	rangeOverflow: (e) => `Waarde moet ${e.maxValue} of eerder zijn.`,
	rangeReversed: `De startdatum moet voor de einddatum liggen.`,
	rangeUnderflow: (e) => `Waarde moet ${e.minValue} of later zijn.`,
	unavailableDate: `Geselecteerde datum niet beschikbaar.`
};
var o8 = {};
o8 = {
	rangeOverflow: (e) => `Wartość musi mieć wartość ${e.maxValue} lub wcześniejszą.`,
	rangeReversed: `Data rozpoczęcia musi być wcześniejsza niż data zakończenia.`,
	rangeUnderflow: (e) => `Wartość musi mieć wartość ${e.minValue} lub późniejszą.`,
	unavailableDate: `Wybrana data jest niedostępna.`
};
var s8 = {};
s8 = {
	rangeOverflow: (e) => `O valor deve ser ${e.maxValue} ou anterior.`,
	rangeReversed: `A data inicial deve ser anterior à data final.`,
	rangeUnderflow: (e) => `O valor deve ser ${e.minValue} ou posterior.`,
	unavailableDate: `Data selecionada indisponível.`
};
var c8 = {};
c8 = {
	rangeOverflow: (e) => `O valor tem de ser ${e.maxValue} ou anterior.`,
	rangeReversed: `A data de início deve ser anterior à data de fim.`,
	rangeUnderflow: (e) => `O valor tem de ser ${e.minValue} ou posterior.`,
	unavailableDate: `Data selecionada indisponível.`
};
var l8 = {};
l8 = {
	rangeOverflow: (e) => `Valoarea trebuie să fie ${e.maxValue} sau anterioară.`,
	rangeReversed: `Data de început trebuie să fie anterioară datei de sfârșit.`,
	rangeUnderflow: (e) => `Valoarea trebuie să fie ${e.minValue} sau ulterioară.`,
	unavailableDate: `Data selectată nu este disponibilă.`
};
var u8 = {};
u8 = {
	rangeOverflow: (e) => `Значение должно быть не позже ${e.maxValue}.`,
	rangeReversed: `Дата начала должна предшествовать дате окончания.`,
	rangeUnderflow: (e) => `Значение должно быть не раньше ${e.minValue}.`,
	unavailableDate: `Выбранная дата недоступна.`
};
var d8 = {};
d8 = {
	rangeOverflow: (e) => `Hodnota musí byť ${e.maxValue} alebo skoršia.`,
	rangeReversed: `Dátum začiatku musí byť skorší ako dátum konca.`,
	rangeUnderflow: (e) => `Hodnota musí byť ${e.minValue} alebo neskoršia.`,
	unavailableDate: `Vybratý dátum je nedostupný.`
};
var f8 = {};
f8 = {
	rangeOverflow: (e) => `Vrednost mora biti ${e.maxValue} ali starejša.`,
	rangeReversed: `Začetni datum mora biti pred končnim datumom.`,
	rangeUnderflow: (e) => `Vrednost mora biti ${e.minValue} ali novejša.`,
	unavailableDate: `Izbrani datum ni na voljo.`
};
var p8 = {};
p8 = {
	rangeOverflow: (e) => `Vrednost mora da bude ${e.maxValue} ili starija.`,
	rangeReversed: `Datum početka mora biti pre datuma završetka.`,
	rangeUnderflow: (e) => `Vrednost mora da bude ${e.minValue} ili novija.`,
	unavailableDate: `Izabrani datum nije dostupan.`
};
var m8 = {};
m8 = {
	rangeOverflow: (e) => `Värdet måste vara ${e.maxValue} eller tidigare.`,
	rangeReversed: `Startdatumet måste vara före slutdatumet.`,
	rangeUnderflow: (e) => `Värdet måste vara ${e.minValue} eller senare.`,
	unavailableDate: `Det valda datumet är inte tillgängligt.`
};
var h8 = {};
h8 = {
	rangeOverflow: (e) => `Değer, ${e.maxValue} veya öncesi olmalıdır.`,
	rangeReversed: `Başlangıç tarihi bitiş tarihinden önce olmalıdır.`,
	rangeUnderflow: (e) => `Değer, ${e.minValue} veya sonrası olmalıdır.`,
	unavailableDate: `Seçilen tarih kullanılamıyor.`
};
var g8 = {};
g8 = {
	rangeOverflow: (e) => `Значення має бути не пізніше ${e.maxValue}.`,
	rangeReversed: `Дата початку має передувати даті завершення.`,
	rangeUnderflow: (e) => `Значення має бути не раніше ${e.minValue}.`,
	unavailableDate: `Вибрана дата недоступна.`
};
var _8 = {};
_8 = {
	rangeOverflow: (e) => `值必须是 ${e.maxValue} 或更早日期。`,
	rangeReversed: `开始日期必须早于结束日期。`,
	rangeUnderflow: (e) => `值必须是 ${e.minValue} 或更晚日期。`,
	unavailableDate: `所选日期不可用。`
};
var ex = {};
ex = {
	rangeOverflow: (e) => `值必須是 ${e.maxValue} 或更早。`,
	rangeReversed: `開始日期必須在結束日期之前。`,
	rangeUnderflow: (e) => `值必須是 ${e.minValue} 或更晚。`,
	unavailableDate: `所選日期無法使用。`
};
var tx = {};
tx = {
	"ar-AE": rb,
	"bg-BG": ib,
	"cs-CZ": ab,
	"da-DK": ob,
	"de-DE": sb,
	"el-GR": cb,
	"en-US": lb,
	"es-ES": ub,
	"et-EE": db,
	"fi-FI": fb,
	"fr-FR": pb,
	"he-IL": mb,
	"hr-HR": hb,
	"hu-HU": gb,
	"it-IT": _b,
	"ja-JP": e8,
	"ko-KR": t8,
	"lt-LT": n8,
	"lv-LV": r8,
	"nb-NO": i8,
	"nl-NL": a8,
	"pl-PL": o8,
	"pt-BR": s8,
	"pt-PT": c8,
	"ro-RO": l8,
	"ru-RU": u8,
	"sk-SK": d8,
	"sl-SI": f8,
	"sr-SP": p8,
	"sv-SE": m8,
	"tr-TR": h8,
	"uk-UA": g8,
	"zh-CN": _8,
	"zh-TW": ex
};
var nx = new rt(function(e) {
	return e && e.__esModule ? e.default : e;
}(tx));
function rx(e, t, n, r, i) {
	let a = e != null && n != null && e.compare(n) > 0, o = e != null && t != null && e.compare(t) < 0, s = e != null && r?.(e) || !1, c = a || o || s, l = [];
	if (c) {
		let e = function() {
			let e = typeof navigator < `u` && (navigator.language || navigator.userLanguage) || `en-US`;
			try {
				Intl.DateTimeFormat.supportedLocalesOf([e]);
			} catch {
				e = `en-US`;
			}
			return e;
		}(), r = rt.getGlobalDictionaryForPackage(`@react-stately/datepicker`) || nx, c = new at(e, r), u = new _r(e, ox({}, i)), d = u.resolvedOptions().timeZone;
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
var ix = {
	year: `numeric`,
	month: `numeric`,
	day: `numeric`,
	hour: `numeric`,
	minute: `2-digit`,
	second: `2-digit`
}, ax = {
	year: `numeric`,
	month: `2-digit`,
	day: `2-digit`,
	hour: `2-digit`,
	minute: `2-digit`,
	second: `2-digit`
};
function ox(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? ax : ix,
		...e
	};
	let n = t.granularity || `minute`, r = Object.keys(e), i = r.indexOf(t.maxGranularity ?? `year`);
	i < 0 && (i = 0);
	let a = r.indexOf(n);
	if (a < 0 && (a = 2), i > a) throw Error(`maxGranularity must be greater than granularity`);
	let o = r.slice(i, a + 1).reduce((t, n) => (t[n] = e[n], t), {});
	return t.hourCycle != null && (o.hour12 = t.hourCycle === 12), o.timeZone = t.timeZone || `UTC`, (n === `hour` || n === `minute` || n === `second`) && t.timeZone && !t.hideTimeZone && (o.timeZoneName = `short`), t.showEra && i === 0 && (o.era = `short`), o;
}
function sx(e) {
	return e && `hour` in e ? e : new gd();
}
function cx(e, t) {
	if (e === null) return null;
	if (e) return J(e, t);
}
function lx(e, t) {
	let n = e && `timeZone` in e ? e.timeZone : void 0, r = e && `minute` in e ? `minute` : `day`;
	if (e && t && !(t in e)) throw Error(`Invalid granularity ` + t + ` for value ` + e.toString());
	let [i, a] = X.useState([r, n]);
	e && (i[0] !== r || i[1] !== n) && a([r, n]), t ||= e ? r : i[0];
	let o = e ? n : i[1];
	return [t, o];
}
var ux = new rt({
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
function dx(e, t, n) {
	return e === `era` || e === `dayPeriod` ? t : e === `year` || e === `month` || e === `day` ? ux.getStringForLocale(e, n) : `––`;
}
var fx = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = `offset` in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = mx(this.hour, t);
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
				let [t, n] = mx(e.hour, this.hourCycle);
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
		return r[e] = t, e === `hour` && r.dayPeriod == null && `hour` in n && (r.dayPeriod = mx(n.hour, this.hourCycle)[0]), e === `year` && r.era == null && (r.era = n.era), e !== `second` && e !== `literal` && e !== `timeZoneName` && (r.offset = null), r;
	}
	clear(e) {
		let t = this.copy();
		return t[e] = null, e === `year` && (t.era = null), t.offset = null, t;
	}
	cycle(e, t, n, r) {
		let i = this.copy();
		if (i[e] == null && e !== `dayPeriod` && e !== `era`) {
			if (e === `hour` && `hour` in n) {
				let [e, t] = mx(n.hour, this.hourCycle);
				i.dayPeriod = e, i.hour = t;
			} else i[e] = n[e];
			return e === `year` && i.era == null && (i.era = n.era), i;
		}
		switch (e) {
			case `era`: {
				let e = this.calendar.getEras(), n = e.indexOf(i.era);
				n = px(n, t, 0, e.length - 1), i.era = e[n];
				break;
			}
			case `year`: {
				let r = new Y(this.calendar, this.era ?? n.era, this.year ?? n.year, this.month ?? 1, this.day ?? 1);
				r = r.cycle(e, t, { round: e === `year` }), i.era = r.era, i.year = r.year;
				break;
			}
			case `month`:
				i.month = px(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case `day`:
				i.day = px(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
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
					let [r, a] = mx(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits(`hour`);
					i.hour = px(e, t, r.minValue, r.maxValue), i.dayPeriod == null && `hour` in n && (i.dayPeriod = mx(n.hour, this.hourCycle)[0]);
				}
				break;
			}
			case `dayPeriod`:
				i.dayPeriod = px(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case `minute`:
				i.minute = px(i.minute ?? 0, t, 0, 59, !0);
				break;
			case `second`: i.second = px(i.second ?? 0, t, 0, 59, !0);
		}
		return i;
	}
	toValue(e) {
		if (`hour` in e) {
			let t = this.hour;
			t == null ? (this.hourCycle === `h12` || this.hourCycle === `h11`) && (t = this.dayPeriod === 1 ? 12 : 0) : t = function(e, t, n) {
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
			}(t, this.dayPeriod ?? 0, this.hourCycle);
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
function px(e, t, n, r, i = !1) {
	if (i) {
		(e += Math.sign(t)) < n && (e = r);
		let i = Math.abs(t);
		(e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i) > r && (e = n);
	} else (e += t) < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function mx(e, t) {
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
var hx = {
	year: !0,
	month: !0,
	day: !0,
	hour: !0,
	minute: !0,
	second: !0,
	dayPeriod: !0,
	era: !0
}, gx = {
	year: 5,
	month: 2,
	day: 7,
	hour: 2,
	minute: 15,
	second: 15
}, _x = {
	dayperiod: `dayPeriod`,
	relatedYear: `year`,
	yearName: `literal`,
	unknown: `literal`
}, e5 = X.createContext(null), t5 = X.createContext(null), n5 = X.createContext(null), r5 = X.forwardRef(function(e, t) {
	let n = X.useContext(t5), r = X.useContext(n5);
	return n || r ? X.createElement(a5, {
		...e,
		ref: t
	}) : X.createElement(i5, {
		...e,
		ref: t
	});
}), i5 = X.forwardRef((e, t) => {
	let [n, r] = d({ slot: e.slot }, t, e5), { locale: i } = N(), a = function(e) {
		let { locale: t, createCalendar: n, hideTimeZone: r, isDisabled: i = !1, isReadOnly: a = !1, isRequired: o = !1, minValue: s, maxValue: c, isDateUnavailable: l } = e, u = e.value || e.defaultValue || e.placeholderValue || null, [d, f] = lx(u, e.granularity), p = f || `UTC`;
		if (u && !(d in u)) throw Error(`Invalid granularity ` + d + ` for value ` + u.toString());
		let [m, h] = X.useMemo(() => {
			let r = new _r(t, {
				dateStyle: `short`,
				timeStyle: `short`,
				hour12: e.hourCycle == null ? void 0 : e.hourCycle === 12
			}).resolvedOptions();
			return [n(r.calendar), r.hourCycle];
		}, [
			t,
			e.hourCycle,
			n
		]), [g, _] = ft(e.value, e.defaultValue ?? null, e.onChange), [v] = X.useState(g), y = X.useMemo(() => cx(g, m) ?? null, [g, m]), [b, x] = X.useState(() => new fx(m, h, y)), S = m.identifier === `gregory` && b.era === `BC`, C = X.useMemo(() => ({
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
		]), w = X.useMemo(() => ox({}, C), [C]), T = X.useMemo(() => new _r(t, w), [t, w]), E = X.useMemo(() => T.resolvedOptions(), [T]), D = X.useMemo(() => function(e, t, n, r) {
			if (e) return cx(e, n);
			let i = J(mc(r ?? rl()).set({
				hour: 0,
				minute: 0,
				second: 0,
				millisecond: 0
			}), n);
			return t === `year` || t === `month` || t === `day` ? q(i) : r ? i : ru(i);
		}(e.placeholderValue, d, m, f), [
			e.placeholderValue,
			d,
			m,
			f
		]), O = X.useMemo(() => {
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
		]), [k, A] = X.useState(y), [j, M] = X.useState(m), [N, P] = X.useState(h);
		y === k && h === N && uc(m, j) || (b = new fx(m, h, y), A(y), M(m), P(h), x(b));
		let F = (t) => {
			if (!(e.isDisabled || e.isReadOnly)) {
				if (t == null || t instanceof fx && t.isCleared(O)) x(new fx(m, h, y)), _(null);
				else if (!(t instanceof fx)) t = J(t, u?.calendar || new G()), x(new fx(m, h, y)), _(t);
				else {
					if (t.isComplete(O)) {
						let e = t.toValue(y ?? D);
						if (t.validate(e, O)) {
							let t = J(e, u?.calendar || new G());
							if (!g || t.compare(g) !== 0) {
								x(new fx(m, h, y)), _(t);
								return;
							}
						}
					}
					x(t);
				}
			}
		}, L = X.useMemo(() => b.toValue(y ?? D).toDate(p), [
			b,
			p,
			y,
			D
		]), R = X.useMemo(() => function(e, t, n, r, i, a, o) {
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
				let n = _x[e.type] || e.type, r = hx[n];
				n === `era` && i.getEras().length === 1 && (r = !1);
				let c = hx[n] && t[e.type] == null, l = hx[n] ? dx(n, e.value, a) : null, u = {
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
		}(L, b, T, E, m, t, d), [
			L,
			T,
			E,
			b,
			m,
			t,
			d
		]), z = (e, t) => {
			F(b.cycle(e, t, D, O));
		}, B = X.useMemo(() => rx(g, s, c, l, C), [
			g,
			s,
			c,
			l,
			C
		]), ee = ln({
			...e,
			value: g,
			builtinValidation: B
		}), te = ee.displayValidation.isInvalid, V = e.validationState || (te ? `invalid` : null);
		return {
			...ee,
			value: y,
			defaultValue: e.defaultValue ?? v,
			dateValue: L,
			calendar: m,
			setValue: F,
			segments: R,
			dateFormatter: T,
			validationState: V,
			isInvalid: te,
			granularity: d,
			maxGranularity: e.maxGranularity ?? `year`,
			isDisabled: i,
			isReadOnly: a,
			isRequired: o,
			increment(e) {
				z(e, 1);
			},
			decrement(e) {
				z(e, -1);
			},
			incrementPage(e) {
				z(e, gx[e] || 1);
			},
			decrementPage(e) {
				z(e, -(gx[e] || 1));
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
					g && e.compare(g) === 0 || _(e), x(new fx(m, h, y));
				}
			},
			clearSegment(e) {
				let t = b;
				e !== `timeZoneName` && e !== `literal` && (t = b.clear(e)), F(t);
			},
			formatValue(e) {
				if (!y) return ``;
				let n = ox(e, C);
				return new _r(t, n).format(L);
			},
			getDateFormatter(e, t) {
				let n = ox({}, {
					...C,
					...t
				});
				return new _r(e, n);
			}
		};
	}({
		...n,
		locale: i,
		createCalendar: sh
	}), o = X.useRef(null), { fieldProps: s, inputProps: l } = function(e, t, n) {
		let { isInvalid: r, validationErrors: i, validationDetails: a } = t.displayValidation, { labelProps: o, fieldProps: s, descriptionProps: l, errorMessageProps: d } = dn({
			...e,
			labelElementType: `span`,
			isInvalid: r,
			errorMessage: e.errorMessage || i
		}), f = X.useRef(null), { focusWithinProps: p } = c({
			...e,
			onFocusWithin(n) {
				f.current = t.value, e.onFocus?.(n);
			},
			onBlurWithin: (n) => {
				t.confirmPlaceholder(), t.value !== f.current && t.commitValidation(), e.onBlur?.(n);
			},
			onFocusWithinChange: e.onFocusChange
		}), m = it(function(e) {
			return e && e.__esModule ? e.default : e;
		}(m6), `@react-aria/datepicker`), h = t.maxGranularity === `hour` ? `selectedTimeDescription` : `selectedDateDescription`, g = t.maxGranularity === `hour` ? `time` : `date`, _ = t.value ? m.format(h, { [g]: t.formatValue({ month: `long` }) }) : ``, v = ai(_), y = e.__reactAriaDateFieldRole === `presentation` ? s[`aria-describedby`] : [v[`aria-describedby`], s[`aria-describedby`]].filter(Boolean).join(` `) || void 0, b = e[tb], x = X.useMemo(() => b || oi(n), [b, n]), S = h6(t, n, e[eb] === `presentation`);
		_6.set(t, {
			ariaLabel: e[`aria-label`],
			ariaLabelledBy: [o.id, e[`aria-labelledby`]].filter(Boolean).join(` `) || void 0,
			ariaDescribedBy: y,
			focusManager: x
		});
		let C = X.useRef(e.autoFocus), w;
		w = e.__reactAriaDateFieldRole === `presentation` ? { role: `presentation` } : k(s, {
			role: `group`,
			"aria-disabled": e.isDisabled || void 0,
			"aria-describedby": y
		}), X.useEffect(() => {
			C.current && x.focusFirst(), C.current = !1;
		}, [x]), ct(e.inputRef, t.defaultValue, t.setValue), pn({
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
	}({
		...n,
		inputRef: o
	}, a, r);
	return X.createElement(C, { values: [
		[t5, a],
		[ht, {
			...l,
			ref: o
		}],
		[pt, {
			...s,
			ref: r,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}]
	] }, X.createElement(a5, e));
}), a5 = X.forwardRef((e, t) => {
	let { className: n, children: r } = e, i = X.useContext(t5), a = X.useContext(n5), o = i ?? a;
	return X.createElement(X.Fragment, null, X.createElement(mt, {
		...e,
		ref: t,
		slot: e.slot || void 0,
		className: n ?? `react-aria-DateInput`,
		isReadOnly: o.isReadOnly,
		isInvalid: o.isInvalid,
		isDisabled: o.isDisabled
	}, o.segments.map((e, t) => X.cloneElement(r(e), { key: t }))), X.createElement(gt, { className: `` }));
}), o5 = X.forwardRef(function({ segment: e, ...t }, n) {
	let r = X.useContext(t5), a = X.useContext(n5), o = r ?? a, s = E(n), { segmentProps: c } = function(e, t, n) {
		let r = X.useRef(``), { locale: a, direction: o } = N(), s = function() {
			let { locale: e } = N(), t = ot(function(e) {
				return e && e.__esModule ? e.default : e;
			}(m6), `@react-aria/datepicker`);
			return X.useMemo(() => {
				try {
					return new Intl.DisplayNames(e, { type: `dateTimeField` });
				} catch {
					return new nb(e, t);
				}
			}, [e, t]);
		}(), { ariaLabel: c, ariaLabelledBy: l, ariaDescribedBy: u, focusManager: d } = _6.get(t), f = e.isPlaceholder ? `` : e.text, p = X.useMemo(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), m = ti({
			month: `long`,
			timeZone: p.timeZone
		}), h = ti({
			hour: `numeric`,
			hour12: p.hour12,
			timeZone: p.timeZone
		});
		if (e.type === `month` && !e.isPlaceholder) {
			let e = m.format(t.dateValue);
			f = e === f ? e : `${f} – ${e}`;
		} else e.type === `hour` && !e.isPlaceholder && (f = h.format(t.dateValue));
		let { spinButtonProps: _ } = nn({
			value: e.value ?? void 0,
			textValue: f,
			minValue: e.minValue,
			maxValue: e.maxValue,
			isDisabled: t.isDisabled,
			isReadOnly: t.isReadOnly || !e.isEditable,
			isRequired: t.isRequired,
			onIncrement: () => {
				r.current = ``, t.increment(e.type);
			},
			onDecrement: () => {
				r.current = ``, t.decrement(e.type);
			},
			onIncrementPage: () => {
				r.current = ``, t.incrementPage(e.type);
			},
			onDecrementPage: () => {
				r.current = ``, t.decrementPage(e.type);
			},
			onIncrementToMax: () => {
				r.current = ``, t.incrementToMax(e.type);
			},
			onDecrementToMin: () => {
				r.current = ``, t.decrementToMin(e.type);
			}
		}), v = X.useMemo(() => new sn(a, { maximumFractionDigits: 0 }), [a]), y = () => {
			if (e.text === e.placeholder && d.focusPrevious(), v.isValidPartialNumber(e.text) && !t.isReadOnly && !e.isPlaceholder) {
				let n = e.text.slice(0, -1), i = v.parse(n);
				n = i === 0 ? `` : n, n.length === 0 || i === 0 ? t.clearSegment(e.type) : t.setSegment(e.type, i), r.current = n;
			} else (e.type === `dayPeriod` || e.type === `era`) && t.clearSegment(e.type);
		}, { keyboardProps: b } = T({
			shortcuts: {
				Backspace: () => {
					y();
				},
				Delete: () => {
					y();
				},
				"Mod+a": () => {}
			},
			allowRepeats: !0
		}), { startsWith: S } = li({ sensitivity: `base` }), C = ti({
			hour: `numeric`,
			hour12: !0
		}), w = X.useMemo(() => {
			let e = new Date();
			return e.setHours(0), C.formatToParts(e).find((e) => e.type === `dayPeriod`).value;
		}, [C]), E = X.useMemo(() => {
			let e = new Date();
			return e.setHours(12), C.formatToParts(e).find((e) => e.type === `dayPeriod`).value;
		}, [C]), D = ti({
			year: `numeric`,
			era: `narrow`,
			timeZone: `UTC`
		}), O = X.useMemo(() => {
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
					formatted: D.formatToParts(t).find((e) => e.type === `era`)?.value ?? e
				};
			}), i = function(e) {
				e.sort();
				let t = e[0], n = e[e.length - 1];
				for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return e;
				return 0;
			}(r.map((e) => e.formatted));
			if (i) for (let e of r) e.formatted = e.formatted.slice(i);
			return r;
		}, [
			D,
			t.calendar,
			e.type
		]), A = (n) => {
			if (t.isDisabled || t.isReadOnly) return;
			let i = r.current + n;
			switch (e.type) {
				case `dayPeriod`:
					if (S(w, n)) t.setSegment(`dayPeriod`, 0);
					else if (S(E, n)) t.setSegment(`dayPeriod`, 1);
					else break;
					d.focusNext();
					break;
				case `era`: {
					let e = O.find((e) => S(e.formatted, n));
					e && (t.setSegment(`era`, e.era), d.focusNext());
					break;
				}
				case `day`:
				case `hour`:
				case `minute`:
				case `second`:
				case `month`:
				case `year`: {
					if (!v.isValidPartialNumber(i)) return;
					let a = v.parse(i), o = a;
					if (e.maxValue !== void 0 && a > e.maxValue && (o = v.parse(n)), isNaN(a)) return;
					t.setSegment(e.type, o), e.maxValue !== void 0 && (Number(a + `0`) > e.maxValue || i.length >= String(e.maxValue).length) ? (r.current = ``, d.focusNext()) : r.current = i;
				}
			}
		}, j = () => {
			r.current = ``, n.current && ii(n.current, { containingElement: ri(n.current) }), window.getSelection()?.collapse(n.current);
		}, P = X.useRef(typeof document < `u` ? document : null);
		ci(P, `selectionchange`, () => {
			let e = window.getSelection();
			e?.anchorNode && i(n.current, e?.anchorNode) && g() === n.current && e.collapse(n.current);
		});
		let F = X.useRef(``);
		ci(n, `beforeinput`, (r) => {
			if (n.current) switch (r.preventDefault(), r.inputType) {
				case `deleteContentBackward`:
				case `deleteContentForward`:
					v.isValidPartialNumber(e.text) && !t.isReadOnly && y();
					break;
				case `insertCompositionText`:
					F.current = n.current.textContent, n.current.textContent = n.current.textContent;
					break;
				default: r.data != null && A(r.data);
			}
		}), ci(n, `input`, (e) => {
			let { inputType: t, data: r } = e;
			t === `insertCompositionText` && (n.current && (n.current.textContent = F.current), r != null && (S(w, r) || S(E, r)) && A(r));
		}), R(() => {
			let e = n.current;
			return () => {
				g() === e && (d.focusPrevious() || d.focusNext());
			};
		}, [n, d]);
		let I = x() || e.type === `timeZoneName` ? {
			role: `textbox`,
			"aria-valuemax": null,
			"aria-valuemin": null,
			"aria-valuetext": null,
			"aria-valuenow": null
		} : {};
		e !== X.useMemo(() => t.segments.find((e) => e.isEditable), [t.segments]) && !t.isInvalid && (u = void 0);
		let L = M(), z = !t.isDisabled && !t.isReadOnly && e.isEditable, ee = e.type === `literal` ? `` : s.of(e.type), te = B({
			"aria-label": `${ee}${c ? `, ${c}` : ``}${l ? `, ` : ``}`,
			"aria-labelledby": l
		});
		if (e.type === `literal`) return { segmentProps: { "aria-hidden": !0 } };
		let V = { caretColor: `transparent` };
		if (o === `rtl`) {
			V.unicodeBidi = `embed`;
			let t = p[e.type];
			(t === `numeric` || t === `2-digit`) && (V.direction = `ltr`);
		}
		return { segmentProps: k(_, te, {
			id: L,
			...I,
			...b,
			"aria-invalid": t.isInvalid ? `true` : void 0,
			"aria-describedby": u,
			"aria-readonly": t.isReadOnly || !e.isEditable ? `true` : void 0,
			"data-placeholder": e.isPlaceholder || void 0,
			contentEditable: z,
			suppressContentEditableWarning: z,
			spellCheck: z ? `false` : void 0,
			autoCorrect: z ? `off` : void 0,
			[parseInt(X.version, 10) >= 17 ? `enterKeyHint` : `enterkeyhint`]: z ? `next` : void 0,
			inputMode: t.isDisabled || e.type === `dayPeriod` || e.type === `era` || !z ? void 0 : `numeric`,
			tabIndex: t.isDisabled ? void 0 : 0,
			onFocus: j,
			style: V,
			onPointerDown(e) {
				e.stopPropagation();
			},
			onMouseDown(e) {
				e.stopPropagation();
			}
		}) };
	}(e, o, s), { focusProps: l, isFocused: d, isFocusVisible: f } = v(), { hoverProps: p, isHovered: m } = _({
		...t,
		isDisabled: o.isDisabled || e.type === `literal`
	}), h = S({
		...t,
		values: {
			...e,
			isReadOnly: o.isReadOnly,
			isInvalid: o.isInvalid,
			isDisabled: o.isDisabled,
			isHovered: m,
			isFocused: d,
			isFocusVisible: f
		},
		defaultChildren: e.text,
		defaultClassName: `react-aria-DateSegment`
	});
	return X.createElement(z.span, {
		...k(u(t, { global: !0 }), c, l, p),
		...h,
		style: c.style,
		ref: s,
		"data-placeholder": e.isPlaceholder || void 0,
		"data-invalid": o.isInvalid || void 0,
		"data-readonly": o.isReadOnly || void 0,
		"data-disabled": o.isDisabled || void 0,
		"data-type": e.type,
		"data-hovered": m || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": f || void 0
	});
}), s5 = X.createContext(null), c5 = X.createContext(null), l5 = [
	pt,
	ee,
	F,
	_t
], u5 = X.forwardRef(function(e, t) {
	[e, t] = d(e, t, s5);
	let { validationBehavior: n } = D(un) || {}, r = e.validationBehavior ?? n ?? `native`, a = function(e) {
		let t = ui(e), [n, r] = ft(e.value, e.defaultValue || null, e.onChange), [i] = X.useState(n), a = n || e.placeholderValue || null, [o, s] = lx(a, e.granularity), c = n == null ? null : n.toDate(s ?? `UTC`), l = o === `hour` || o === `minute` || o === `second`, u = e.shouldCloseOnSelect ?? !0, [d, f] = X.useState(null), [p, m] = X.useState(null);
		if (n && (d = n, `hour` in n && (p = n)), a && !(o in a)) throw Error(`Invalid granularity ` + o + ` for value ` + a.toString());
		let h = n?.calendar.identifier === `gregory` && n.era === `BC`, g = X.useMemo(() => ({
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
		]), { minValue: _, maxValue: v, isDateUnavailable: y } = e, b = X.useMemo(() => rx(n, _, v, y, g), [
			n,
			_,
			v,
			y,
			g
		]), x = ln({
			...e,
			value: n,
			builtinValidation: b
		}), S = x.displayValidation.isInvalid, C = e.validationState || (S ? `invalid` : null), w = (e, t) => {
			r(`timeZone` in t ? t.set(q(e)) : ru(e, t)), f(null), m(null), x.commitValidation();
		}, T = (n) => {
			let i = typeof u == `function` ? u() : u;
			l ? p || i ? w(n, p || sx(e.defaultValue || e.placeholderValue)) : f(n) : (r(n), x.commitValidation()), i && t.setOpen(!1);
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
				!r && !n && d && l && w(d, p || sx(e.defaultValue || e.placeholderValue)), t.setOpen(r);
			},
			validationState: C,
			isInvalid: S,
			formatValue(e, t) {
				if (!c) return ``;
				let n = ox(t, g);
				return new _r(e, n).format(c);
			},
			getDateFormatter(e, t) {
				let n = ox({}, {
					...g,
					...t
				});
				return new _r(e, n);
			}
		};
	}({
		...e,
		validationBehavior: r
	}), o = X.useRef(null), [s, l] = w(!e[`aria-label`] && !e[`aria-labelledby`]), { groupProps: f, labelProps: m, fieldProps: h, buttonProps: g, dialogProps: _, calendarProps: y, descriptionProps: b, errorMessageProps: x, ...T } = function(e, t, n) {
		let r = M(), a = M(), o = M(), s = it(function(e) {
			return e && e.__esModule ? e.default : e;
		}(m6), `@react-aria/datepicker`), { isInvalid: l, validationErrors: d, validationDetails: f } = t.displayValidation, { labelProps: p, fieldProps: m, descriptionProps: h, errorMessageProps: g } = dn({
			...e,
			labelElementType: `span`,
			isInvalid: l,
			errorMessage: e.errorMessage || d
		}), _ = h6(t, n), v = m[`aria-labelledby`] || m.id, { locale: y } = N(), b = t.formatValue(y, { month: `long` }), x = b ? s.format(`selectedDateDescription`, { date: b }) : ``, S = ai(x), C = [S[`aria-describedby`], m[`aria-describedby`]].filter(Boolean).join(` `) || void 0, w = u(e), T = X.useMemo(() => oi(n), [n]), E = X.useRef(!1), { focusWithinProps: D } = c({
			...e,
			isDisabled: t.isOpen,
			onBlurWithin: (t) => {
				let n = document.getElementById(a);
				i(n, t.relatedTarget) || (E.current = !1, e.onBlur?.(t), e.onFocusChange?.(!1));
			},
			onFocusWithin: (t) => {
				E.current || (E.current = !0, e.onFocus?.(t), e.onFocusChange?.(!0));
			}
		});
		return {
			groupProps: k(w, _, m, S, D, {
				role: `group`,
				"aria-disabled": e.isDisabled || null,
				"aria-labelledby": v,
				"aria-describedby": C,
				onKeyDown(n) {
					t.isOpen || e.onKeyDown && e.onKeyDown(n);
				},
				onKeyUp(n) {
					t.isOpen || e.onKeyUp && e.onKeyUp(n);
				}
			}),
			labelProps: {
				...p,
				onClick: () => {
					T.focusFirst();
				}
			},
			fieldProps: {
				...m,
				id: o,
				[eb]: `presentation`,
				"aria-describedby": C,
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
				[fn]: t,
				autoFocus: e.autoFocus,
				name: e.name,
				form: e.form
			},
			descriptionProps: h,
			errorMessageProps: g,
			buttonProps: {
				...S,
				id: r,
				"aria-haspopup": `dialog`,
				"aria-label": s.format(`calendar`),
				"aria-labelledby": `${r} ${v}`,
				"aria-describedby": C,
				"aria-expanded": t.isOpen,
				isDisabled: e.isDisabled || e.isReadOnly,
				onPress: () => t.setOpen(!0)
			},
			dialogProps: {
				id: a,
				"aria-labelledby": `${r} ${v}`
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
			isInvalid: l,
			validationErrors: d,
			validationDetails: f
		};
	}({
		...p(e),
		label: l,
		validationBehavior: r
	}, a, o), { focusProps: E, isFocused: O, isFocusVisible: A } = v({ within: !0 }), j = S({
		...e,
		values: {
			state: a,
			isFocusWithin: O,
			isFocusVisible: A,
			isDisabled: e.isDisabled || !1,
			isInvalid: a.isInvalid,
			isOpen: a.isOpen,
			isReadOnly: e.isReadOnly || !1,
			isRequired: e.isRequired || !1
		},
		defaultClassName: `react-aria-DatePicker`
	}), P = u(e, { global: !0 });
	return delete P.id, X.createElement(C, { values: [
		[c5, a],
		[pt, {
			...f,
			ref: o,
			isInvalid: a.isInvalid
		}],
		[e5, h],
		[ee, {
			...g,
			isPressed: a.isOpen
		}],
		[F, {
			...m,
			ref: s,
			elementType: `span`
		}],
		[rg, y],
		[ur, a],
		[lr, {
			trigger: `DatePicker`,
			triggerRef: o,
			placement: `bottom start`,
			clearContexts: l5
		}],
		[fr, _],
		[_t, { slots: {
			description: b,
			errorMessage: x
		} }],
		[st, T]
	] }, X.createElement(z.div, {
		...k(P, j, E),
		ref: t,
		slot: e.slot || void 0,
		"data-focus-within": O || void 0,
		"data-invalid": a.isInvalid || void 0,
		"data-focus-visible": A || void 0,
		"data-disabled": e.isDisabled || void 0,
		"data-readonly": e.isReadOnly || void 0,
		"data-required": e.isRequired || void 0,
		"data-open": a.isOpen || void 0
	}), X.createElement(h4, {
		autoComplete: e.autoComplete,
		name: e.name,
		isDisabled: e.isDisabled,
		state: a
	}));
}), Q = n();
function d5({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, orientation: o = `vertical`, children: s, className: c, ...l }) {
	return Q.jsxs(oe, {
		...l,
		className: A(`flex min-w-0 flex-col gap-1.5`, c),
		children: [
			Q.jsx(ue, {
				isRequired: l.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsx(`div`, {
				className: A(`flex gap-x-5 gap-y-1`, o === `horizontal` ? `flex-row flex-wrap` : `flex-col`),
				children: s
			}),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n })
		]
	});
}
var f5 = [`,`], p5 = (e) => e.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
function m5({ label: e, description: t, errorMessage: n, status: r, value: i, defaultValue: a, onChange: o, placeholder: s, removeLabel: c, separators: l = f5, duplicateMessage: u, maxChips: d, isRequired: f = !1, requiredLabel: p, isDisabled: m = !1, name: h, className: g }) {
	let _ = X.useId(), v = X.useRef(null), y = X.useRef(null), [b, x] = X.useState(a ?? []), [S, C] = X.useState(``), [w, T] = X.useState(null), E = i ?? b, D = X.useMemo(() => E.map((e) => ({ id: e })), [E]), O = n != null && n !== !1 && n !== ``, k = d !== void 0 && E.length >= d, M = X.useMemo(() => RegExp(`[${l.map(p5).join(``)}\\n]`), [l]), N = X.useCallback((e) => {
		i === void 0 && x(e), o?.(e);
	}, [i, o]), P = X.useCallback((e) => {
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
	]), F = X.useCallback((e) => {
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
	]), I = X.useCallback((e) => {
		let t = e.clipboardData.getData(`text`);
		M.test(t) && (e.preventDefault(), P(t.split(M)));
	}, [M, P]), L = X.useCallback((e) => C(e.currentTarget.value), []), R = X.useCallback(() => {
		S.trim() && (P([S]), C(``));
	}, [S, P]), z = X.useCallback((e) => {
		let t = E.filter((t) => !e.has(t));
		N(t), t.length === 0 && v.current?.focus();
	}, [E, N]), B = X.useMemo(() => w !== null && u ? {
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
	return Q.jsxs(`div`, {
		className: A(`group/field`, ge, g),
		"data-disabled": m || void 0,
		children: [
			Q.jsxs(`label`, {
				id: `${_}-label`,
				htmlFor: `${_}-input`,
				className: `w-fit text-caption font-medium text-fg`,
				children: [e, Q.jsx(W, {
					isRequired: f,
					requiredLabel: p
				})]
			}),
			Q.jsxs(`div`, {
				ref: y,
				className: A(me, `h-auto! min-h-control-md flex-wrap gap-1 p-1`, O && `border-danger`, m && `cursor-not-allowed border-border bg-sunken text-muted`),
				children: [E.length > 0 ? Q.jsx(et, {
					"aria-labelledby": `${_}-label`,
					onRemove: z,
					...m ? { disabledKeys: E } : {},
					className: `max-w-full min-w-0`,
					children: Q.jsx(tt, {
						items: D,
						className: `flex flex-wrap gap-1`,
						children: (e) => Q.jsxs(nt, {
							id: e.id,
							textValue: e.id,
							className: `inline-flex h-7 max-w-full min-w-0 cursor-default items-center gap-0.5 rounded-full border border-transparent bg-accent-soft pr-0.5 pl-2.5 text-caption font-medium text-accent-text outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:opacity-60 forced-colors:border-[CanvasText]`,
							children: [Q.jsx(`span`, {
								className: `truncate`,
								children: e.id
							}), Q.jsx(V, {
								slot: `remove`,
								...c ? { "aria-label": c } : {},
								className: `grid size-6 shrink-0 cursor-default place-items-center rounded-full outline-none data-hovered:bg-accent/15 data-pressed:bg-accent/25 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`,
								children: Q.jsx(j, {
									name: `action.close`,
									"aria-hidden": `true`,
									className: `size-3.5`
								})
							})]
						})
					})
				}) : null, Q.jsx(`input`, {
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
			h ? E.map((e) => Q.jsx(`input`, {
				type: `hidden`,
				name: h,
				value: e
			}, e)) : null,
			t ? Q.jsx(`p`, {
				id: `${_}-description`,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null,
			B ? Q.jsx(`output`, {
				id: `${_}-status`,
				className: `block text-caption`,
				children: Q.jsx(fe, { status: B })
			}) : null,
			O ? Q.jsxs(`p`, {
				id: `${_}-error`,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [Q.jsx(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), Q.jsx(`span`, {
					className: `min-w-0`,
					children: n
				})]
			}) : null
		]
	});
}
var h5 = `size-5 rounded-full border-2 border-surface shadow-md ring-1 ring-fg data-dragging:size-6 data-focus-visible:size-6 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-1 data-focus-visible:outline-focus data-focus-visible:outline-solid forced-color-adjust-none`;
function g5({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, value: o, defaultValue: s, onChange: c, pickerLabel: l, areaLabel: u, hueLabel: d, swatches: f, swatchesLabel: p, container: m, className: g, ..._ }) {
	let v = X.useCallback((e) => c?.(e.toString(`hex`)), [c]);
	return Q.jsx(f4, {
		...o === void 0 ? {} : { value: o },
		...s === void 0 ? {} : { defaultValue: s },
		onChange: v,
		children: Q.jsxs(p2, {
			..._,
			className: A(ge, g),
			children: [
				Q.jsx(ue, {
					isRequired: _.isRequired,
					requiredLabel: i,
					optionalLabel: a,
					children: e
				}),
				Q.jsxs(`div`, {
					className: `flex min-w-0 items-center gap-2`,
					children: [Q.jsxs(pr, { children: [Q.jsx(V, {
						"aria-label": l,
						className: `grid size-control-md shrink-0 cursor-default place-items-center rounded-md border border-border-strong bg-input transition-colors data-hovered:border-muted data-pressed:bg-hover data-disabled:cursor-not-allowed data-disabled:opacity-50`,
						children: Q.jsx(r4, { className: `size-5 rounded-sm border border-border-strong forced-color-adjust-none` })
					}), Q.jsx(mr, {
						...m ? { UNSTABLE_portalContainer: m } : {},
						offset: 6,
						className: A(he, `p-3`),
						children: Q.jsxs(dr, {
							"aria-label": l,
							className: `flex w-56 max-w-full flex-col gap-3 outline-none`,
							children: [
								Q.jsx(r2, {
									colorSpace: `hsb`,
									xChannel: `saturation`,
									yChannel: `brightness`,
									...u ? { "aria-label": u } : {},
									className: `aspect-square w-full shrink-0 rounded-md border border-border forced-color-adjust-none`,
									children: Q.jsx(hg, { className: h5 })
								}),
								Q.jsxs(t4, {
									colorSpace: `hsb`,
									channel: `hue`,
									className: `flex flex-col gap-1.5`,
									children: [Q.jsxs(`div`, {
										className: `flex items-baseline justify-between gap-2 text-caption`,
										children: [Q.jsx(h, {
											className: `font-medium text-fg`,
											children: d
										}), Q.jsx(mn, { className: `text-muted tabular-nums` })]
									}), Q.jsx(er, {
										className: `h-6 w-full rounded-md border border-border forced-color-adjust-none`,
										children: Q.jsx(hg, { className: A(h5, `top-1/2`) })
									})]
								}),
								f && f.length > 0 ? Q.jsx(s4, {
									"aria-label": p,
									className: `flex flex-wrap gap-1.5`,
									children: f.map((e) => Q.jsx(c4, {
										color: e,
										className: A(`relative size-7 cursor-default rounded-md p-0.5 data-selected:ring-2 data-selected:ring-fg data-selected:ring-offset-1 data-selected:ring-offset-surface`, U),
										children: Q.jsx(r4, { className: `size-full rounded-sm border border-border forced-color-adjust-none` })
									}, e))
								}) : null
							]
						})
					})] }), Q.jsx(gt, { className: A(de, `font-mono uppercase`) })]
				}),
				Q.jsx(le, {
					description: t,
					status: r
				}),
				Q.jsx(_e, { children: n })
			]
		})
	});
}
function _5({ calendarLabel: e }) {
	return Q.jsxs(mt, {
		className: `group/date flex h-control-md w-full min-w-0 items-center rounded-md border border-border-strong bg-input pl-2.5 text-fg transition-colors data-hovered:border-muted data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-sunken data-disabled:text-muted`,
		children: [Q.jsx(r5, {
			className: `flex min-w-0 flex-1 items-center overflow-x-auto text-base whitespace-nowrap tabular-nums sm:text-body`,
			children: (e) => Q.jsx(o5, {
				segment: e,
				className: `inline-flex min-h-6 min-w-6 items-center justify-center rounded-sm px-px caret-transparent outline-none data-[type=literal]:min-w-0 data-focused:bg-accent data-focused:text-accent-fg data-placeholder:text-muted data-[type=literal]:px-0 data-[type=literal]:text-muted forced-colors:data-focused:bg-[Highlight] forced-colors:data-focused:text-[HighlightText]`
			})
		}), Q.jsx(V, {
			...e ? { "aria-label": e } : {},
			className: A(ce, `mr-1 size-7`),
			children: Q.jsx(j, {
				name: `time.calendar`,
				"aria-hidden": `true`,
				className: `size-4`
			})
		})]
	});
}
var e7 = `grid size-9 cursor-default place-items-center rounded-md text-body text-fg tabular-nums outline-none data-hovered:bg-hover data-pressed:bg-selected data-outside-month:hidden data-today:font-semibold data-today:underline data-today:underline-offset-4 data-selected:bg-accent data-selected:text-accent-fg data-unavailable:text-muted data-unavailable:line-through data-disabled:text-muted data-disabled:opacity-60 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-1 data-focus-visible:outline-focus data-focus-visible:outline-solid forced-colors:data-selected:bg-[Highlight] forced-colors:data-selected:text-[HighlightText]`;
function t7({ previousMonthLabel: e, nextMonthLabel: t, container: n }) {
	return Q.jsx(mr, {
		...n ? { UNSTABLE_portalContainer: n } : {},
		offset: 6,
		className: A(he, `p-3`),
		children: Q.jsx(dr, {
			className: `outline-none`,
			children: Q.jsxs(sg, {
				className: `w-fit`,
				children: [Q.jsxs(`header`, {
					className: `mb-2 flex items-center gap-1`,
					children: [
						Q.jsx(V, {
							slot: `previous`,
							...e ? { "aria-label": e } : {},
							className: A(ce, `size-8`),
							children: Q.jsx(j, {
								name: `chevron.left`,
								"aria-hidden": `true`,
								className: `size-4 rtl:rotate-180`
							})
						}),
						Q.jsx(hr, { className: `flex-1 text-center text-body font-semibold` }),
						Q.jsx(V, {
							slot: `next`,
							...t ? { "aria-label": t } : {},
							className: A(ce, `size-8`),
							children: Q.jsx(j, {
								name: `chevron.right`,
								"aria-hidden": `true`,
								className: `size-4 rtl:rotate-180`
							})
						})
					]
				}), Q.jsxs(lg, {
					className: `border-separate border-spacing-0.5`,
					children: [Q.jsx(ug, { children: (e) => Q.jsx(dg, {
						className: `size-9 text-caption font-medium text-muted`,
						children: e
					}) }), Q.jsx(fg, { children: (e) => Q.jsx(pg, {
						date: e,
						className: e7
					}) })]
				})]
			})
		})
	});
}
function n7({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, calendarLabel: o, previousMonthLabel: s, nextMonthLabel: c, container: l, className: u, ...d }) {
	return Q.jsxs(u5, {
		granularity: `day`,
		...d,
		className: A(ge, u),
		children: [
			Q.jsx(ue, {
				isRequired: d.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsx(_5, { calendarLabel: o }),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n }),
			Q.jsx(t7, {
				previousMonthLabel: s,
				nextMonthLabel: c,
				container: l
			})
		]
	});
}
function r7({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, calendarLabel: o, previousMonthLabel: s, nextMonthLabel: c, container: l, className: u, ...d }) {
	return Q.jsxs(u5, {
		granularity: `minute`,
		shouldCloseOnSelect: !1,
		...d,
		className: A(ge, u),
		children: [
			Q.jsx(ue, {
				isRequired: d.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsx(_5, { calendarLabel: o }),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n }),
			Q.jsx(t7, {
				previousMonthLabel: s,
				nextMonthLabel: c,
				container: l
			})
		]
	});
}
function i7({ label: e, description: t, errorMessage: n, status: r, isRequired: i = !1, requiredLabel: a, optionalLabel: o, labelAside: s, controlId: c, className: l, children: u, ...d }) {
	let f = X.useId(), p = c ?? `${f}-control`, m = `${f}-description`, h = `${f}-status`, g = `${f}-error`, _ = n != null && n !== !1 && n !== ``, v = [
		_ ? g : null,
		t ? m : null,
		r ? h : null
	].filter(Boolean).join(` `), y = {
		id: p,
		...v ? { "aria-describedby": v } : {},
		..._ ? { "aria-invalid": !0 } : {},
		...i ? { "aria-required": !0 } : {}
	};
	return Q.jsxs(`div`, {
		...d,
		"data-invalid": _ || void 0,
		className: A(ge, l),
		children: [
			Q.jsxs(`div`, {
				className: `flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`,
				children: [Q.jsxs(`label`, {
					htmlFor: p,
					className: `text-caption font-medium text-fg`,
					children: [Q.jsx(`span`, { children: e }), Q.jsx(W, {
						isRequired: i,
						requiredLabel: a,
						optionalLabel: o
					})]
				}), s ? Q.jsx(`span`, {
					className: `text-caption text-muted`,
					children: s
				}) : null]
			}),
			u(y),
			t ? Q.jsx(`p`, {
				id: m,
				className: `text-caption break-words text-muted`,
				children: t
			}) : null,
			r ? Q.jsx(`output`, {
				id: h,
				className: `block text-caption`,
				children: Q.jsx(fe, { status: r })
			}) : null,
			_ ? Q.jsxs(`p`, {
				id: g,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [Q.jsx(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), Q.jsx(`span`, {
					className: `min-w-0`,
					children: n
				})]
			}) : null
		]
	});
}
var a7 = () => `copy`;
function o7({ label: e, buttonLabel: t, dropLabel: n, removeLabel: r, description: i, errorMessage: a, status: o, acceptedFileTypes: s, allowsMultiple: c = !1, maxFileSize: l, rejectedMessage: u, formatCount: d, files: f, defaultFiles: p, onChange: m, isRequired: h = !1, requiredLabel: g, isDisabled: _ = !1, className: v }) {
	let y = X.useId(), { locale: b } = N(), [x, S] = X.useState(p ?? []), [C, w] = X.useState([]), T = f ?? x, E = a != null && a !== !1 && a !== ``, D = X.useMemo(() => ({
		kb: new Intl.NumberFormat(b, {
			style: `unit`,
			unit: `kilobyte`,
			maximumFractionDigits: 0
		}),
		mb: new Intl.NumberFormat(b, {
			style: `unit`,
			unit: `megabyte`,
			maximumFractionDigits: 1
		})
	}), [b]), O = (e) => e >= 1e6 ? D.mb.format(e / 1e6) : D.kb.format(Math.max(1, Math.round(e / 1e3))), k = X.useCallback((e) => {
		f === void 0 && S(e), m?.(e);
	}, [f, m]), M = X.useCallback((e) => {
		let t = e.filter((e) => function(e, t) {
			if (!t || t.length === 0) return !0;
			let n = e.name.toLowerCase();
			return t.some((t) => {
				let r = t.trim().toLowerCase();
				return r.startsWith(`.`) ? n.endsWith(r) : r.endsWith(`/*`) ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
			});
		}(e, s) && (l === void 0 || e.size <= l));
		w(e.filter((e) => !t.includes(e))), t.length !== 0 && k(c ? [...T, ...t] : t.slice(0, 1));
	}, [
		s,
		l,
		c,
		T,
		k
	]), P = X.useCallback((e) => M(e ? Array.from(e) : []), [M]), F = X.useCallback(async (e) => {
		let t = await Promise.all(e.items.filter(pi).map((e) => e.getFile()));
		M(t);
	}, [M]), I = X.useCallback((e) => {
		k(T.filter((t, n) => n !== e));
	}, [T, k]), L = [E ? `${y}-error` : null, i ? `${y}-description` : null].filter(Boolean).join(` `) || void 0, R = X.useMemo(() => C.length > 0 && u ? {
		tone: `warn`,
		message: u(C)
	} : o, [
		C,
		u,
		o
	]);
	return Q.jsxs(`fieldset`, {
		className: A(`m-0 flex min-w-0 flex-col gap-1.5 border-0 p-0`, v),
		children: [
			Q.jsxs(`legend`, {
				className: `mb-1.5 p-0 text-caption font-medium text-fg`,
				children: [e, Q.jsx(W, {
					isRequired: h,
					requiredLabel: g
				})]
			}),
			Q.jsxs(di, {
				"aria-label": n,
				isDisabled: _,
				getDropOperation: a7,
				onDrop: F,
				className: A(`flex min-w-0 flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border-strong bg-sunken px-4 py-5 text-center transition-colors sm:flex-row sm:gap-3`, `data-hovered:border-muted data-drop-target:border-solid data-drop-target:border-accent data-drop-target:bg-accent-soft data-disabled:cursor-not-allowed data-disabled:opacity-60`, E && `border-danger`, U),
				children: [
					Q.jsx(j, {
						name: `action.upload`,
						"aria-hidden": `true`,
						className: `size-5 shrink-0 text-muted`
					}),
					Q.jsx(fi, {
						onSelect: P,
						allowsMultiple: c,
						...s ? { acceptedFileTypes: s } : {},
						children: Q.jsx(V, {
							isDisabled: _,
							...L ? { "aria-describedby": L } : {},
							className: `inline-flex h-control-md items-center rounded-md border border-border-strong bg-surface px-3 text-body font-medium text-fg transition-colors data-hovered:bg-hover data-pressed:bg-selected data-disabled:cursor-not-allowed data-disabled:opacity-50`,
							children: t
						})
					}),
					Q.jsx(`span`, {
						className: `text-caption break-words text-muted`,
						children: n
					})
				]
			}),
			i ? Q.jsx(`p`, {
				id: `${y}-description`,
				className: `text-caption break-words text-muted`,
				children: i
			}) : null,
			R ? Q.jsx(`output`, {
				className: `block text-caption`,
				children: Q.jsx(fe, { status: R })
			}) : null,
			E ? Q.jsxs(`p`, {
				id: `${y}-error`,
				className: `flex items-start gap-1.5 text-caption font-medium break-words text-danger`,
				children: [Q.jsx(j, {
					name: `status.error`,
					"aria-hidden": `true`,
					className: `mt-px size-3.5 shrink-0`
				}), Q.jsx(`span`, {
					className: `min-w-0`,
					children: a
				})]
			}) : null,
			T.length > 0 ? Q.jsx(`ul`, {
				className: `flex flex-col divide-y divide-border rounded-md border border-border bg-surface`,
				children: T.map((e, t) => Q.jsx(s7, {
					file: e,
					index: t,
					size: O(e.size),
					removeLabel: r(e),
					onRemove: I,
					isDisabled: _
				}, `${e.name}-${e.size}-${e.lastModified}`))
			}) : null,
			d ? Q.jsx(`output`, {
				className: `block text-caption text-muted`,
				children: d(T.length)
			}) : null
		]
	});
}
function s7({ file: e, index: t, size: n, removeLabel: r, isDisabled: i, onRemove: a }) {
	let o = X.useCallback(() => a(t), [a, t]);
	return Q.jsxs(`li`, {
		className: `flex min-w-0 items-center gap-2.5 px-3 py-2`,
		children: [
			Q.jsx(j, {
				name: `file.document`,
				"aria-hidden": `true`,
				className: `size-4 shrink-0 text-muted`
			}),
			Q.jsx(`span`, {
				className: `min-w-0 flex-1 truncate text-body text-fg`,
				title: e.name,
				children: e.name
			}),
			Q.jsx(`span`, {
				className: `shrink-0 text-caption text-muted tabular-nums`,
				children: n
			}),
			Q.jsx(V, {
				"aria-label": r,
				isDisabled: i,
				onPress: o,
				className: ce,
				children: Q.jsx(j, {
					name: `action.close`,
					"aria-hidden": `true`,
					className: `size-4`
				})
			})
		]
	});
}
function c7({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, icon: o, end: s, placeholder: c, className: l, ...u }) {
	return Q.jsxs(ea, {
		...u,
		className: A(`group/field`, ge, l),
		children: [
			Q.jsx(ue, {
				isRequired: u.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsxs(`div`, {
				className: A(me, `group-data-disabled/field:cursor-not-allowed group-data-disabled/field:bg-sunken group-data-invalid/field:border-danger`),
				children: [
					Q.jsx(`span`, {
						"aria-hidden": `true`,
						className: `ml-2.5 flex shrink-0 text-muted [&>svg]:size-4`,
						children: o
					}),
					Q.jsx(gt, {
						...c === void 0 ? {} : { placeholder: c },
						className: A(se, `pl-2`)
					}),
					s ? Q.jsx(`span`, {
						className: `flex shrink-0 items-center pr-2.5 text-body text-muted`,
						children: s
					}) : null
				]
			}),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n })
		]
	});
}
var l7 = [], u7 = 0;
function d7() {
	return u7 += 1;
}
function f7(e, t = []) {
	return e.map((e, n) => ({
		...e,
		id: t[n]?.id ?? d7()
	}));
}
function p7({ row: e, index: t, baseId: n, isDuplicate: r, keyLabel: i, valueLabel: a, removeLabel: o, rowLabel: s, keyPlaceholder: c, valuePlaceholder: l, duplicateMessage: u, isDisabled: d, isReadOnly: f, onEdit: p, onRemove: m, inputs: h }) {
	let g = `${n}-${e.id}-error`, _ = X.useCallback((t) => {
		t ? h.current.set(e.id, t) : h.current.delete(e.id);
	}, [h, e.id]), v = X.useCallback((t) => p(e.id, { key: t.target.value }), [p, e.id]), y = X.useCallback((t) => p(e.id, { value: t.target.value }), [p, e.id]), b = X.useCallback(() => m(e.id), [m, e.id]);
	return Q.jsx(`li`, {
		className: `min-w-0 max-sm:rounded-md max-sm:border max-sm:border-border max-sm:p-2`,
		children: Q.jsxs(`div`, {
			...s ? {
				role: `group`,
				"aria-label": s(t)
			} : {},
			className: `grid min-w-0 grid-cols-[minmax(0,1fr)_2rem] gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem]`,
			children: [
				Q.jsx(gt, {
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
				Q.jsx(gt, {
					"aria-label": a,
					value: e.value,
					onChange: y,
					...l === void 0 ? {} : { placeholder: l },
					disabled: d,
					readOnly: f,
					autoComplete: `off`,
					className: A(de, `col-start-1 sm:col-start-auto`)
				}),
				Q.jsx(ta, {
					label: o(e.key, t),
					variant: `ghost`,
					size: `sm`,
					tooltip: !1,
					isDisabled: d || f,
					onPress: b,
					className: `col-start-2 row-span-2 row-start-1 self-center sm:col-start-auto sm:row-span-1 sm:row-start-auto`,
					children: Q.jsx(j, {
						name: `action.remove`,
						"aria-hidden": `true`,
						className: `size-4`
					})
				}),
				r && u ? Q.jsxs(`p`, {
					id: g,
					className: `col-span-full flex items-start gap-1.5 text-caption font-medium text-danger`,
					children: [Q.jsx(j, {
						name: `status.error`,
						"aria-hidden": `true`,
						className: `mt-px size-3.5 shrink-0`
					}), Q.jsx(`span`, {
						className: `min-w-0`,
						children: u(e.key.trim())
					})]
				}) : null
			]
		})
	});
}
function m7({ label: e, keyLabel: t, valueLabel: n, addLabel: r, removeLabel: i, value: a, defaultValue: o = l7, onChange: s, description: c, rowLabel: l, keyPlaceholder: u, valuePlaceholder: d, duplicateMessage: f, emptyLabel: p, maxPairs: m, isRequired: h = !1, requiredLabel: g, isDisabled: _ = !1, isReadOnly: v = !1, name: y, className: b }) {
	let x = X.useId(), [S, C] = X.useState(() => f7(a ?? o)), w = X.useMemo(() => a === void 0 ? S : f7(a, S), [a, S]), T = X.useRef(null), E = X.useRef(new Map()), D = X.useRef(null);
	X.useLayoutEffect(() => {
		let e = T.current;
		e !== null && (T.current = null, e === `add` ? D.current?.focus() : E.current.get(e)?.focus());
	});
	let O = X.useCallback((e) => {
		C(e), s?.(e.map(({ key: e, value: t }) => ({
			key: e,
			value: t
		})));
	}, [s]), k = X.useCallback((e, t) => O(w.map((n) => n.id === e ? {
		...n,
		...t
	} : n)), [w, O]), M = X.useCallback(() => {
		let e = {
			id: d7(),
			key: ``,
			value: ``
		};
		T.current = e.id, O([...w, e]);
	}, [w, O]), N = X.useCallback((e) => {
		let t = w.findIndex((t) => t.id === e), n = w.filter((t) => t.id !== e);
		T.current = n[t]?.id ?? n[t - 1]?.id ?? `add`, O(n);
	}, [w, O]), P = X.useMemo(() => function(e) {
		let t = new Set(), n = new Set();
		for (let { key: r } of e) {
			let e = r.trim();
			e && (t.has(e) && n.add(e), t.add(e));
		}
		return n;
	}(w), [w]), F = m !== void 0 && w.length >= m, I = X.useMemo(() => JSON.stringify(w.filter((e) => e.key.trim()).map(({ key: e, value: t }) => ({
		key: e,
		value: t
	}))), [w]);
	return Q.jsxs(`fieldset`, {
		className: A(`flex min-w-0 flex-col gap-2`, b),
		disabled: _,
		"aria-describedby": c ? `${x}-description` : void 0,
		children: [
			Q.jsxs(`legend`, {
				className: `mb-1.5 w-fit text-caption font-medium text-fg`,
				children: [e, Q.jsx(W, {
					isRequired: h,
					requiredLabel: g
				})]
			}),
			c ? Q.jsx(`p`, {
				id: `${x}-description`,
				className: `text-caption text-muted`,
				children: c
			}) : null,
			w.length > 0 ? Q.jsxs(`div`, {
				"aria-hidden": `true`,
				className: `hidden grid-cols-[minmax(0,2fr)_minmax(0,3fr)_2rem] gap-2 text-caption font-medium text-muted sm:grid`,
				children: [Q.jsx(`span`, { children: t }), Q.jsx(`span`, { children: n })]
			}) : p ? Q.jsx(`p`, {
				className: `text-caption text-muted`,
				children: p
			}) : null,
			Q.jsx(`ul`, {
				className: `flex min-w-0 flex-col gap-3 sm:gap-2`,
				children: w.map((e, r) => Q.jsx(p7, {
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
			v ? null : Q.jsxs(H, {
				ref: D,
				variant: `outline`,
				size: `sm`,
				isDisabled: _ || F,
				onPress: M,
				className: `self-start`,
				children: [Q.jsx(j, {
					name: `action.add`,
					"aria-hidden": `true`,
					className: `size-4`
				}), r]
			}),
			y ? Q.jsx(`input`, {
				type: `hidden`,
				name: y,
				value: I
			}) : null
		]
	});
}
function h7(e) {
	return new Intl.NumberFormat(`en`, {
		style: `currency`,
		currency: e
	}).resolvedOptions().maximumFractionDigits ?? 2;
}
function g7(e, t) {
	return e / 10 ** h7(t);
}
function _7({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, currency: o, value: s, defaultValue: c, onChange: l, minorUnits: u = !1, allowNegative: d = !1, currencyDisplay: f = `symbol`, currencies: p, onCurrencyChange: m, currencyLabel: h, container: g, className: _, minValue: v, maxValue: y, step: b, ...x }) {
	let { locale: S } = N(), C = (e) => e === void 0 || !u ? e : g7(e, o), w = C(v), T = d ? w : Math.max(w ?? 0, 0), E = C(y), D = C(b), O = X.useMemo(() => ({
		style: `currency`,
		currency: o,
		currencyDisplay: f
	}), [o, f]), k = X.useCallback((e) => e == null ? NaN : u ? g7(e, o) : e, [u, o]), j = X.useCallback((e) => {
		l && l(Number.isNaN(e) ? null : u ? function(e, t) {
			return Math.round(e * 10 ** h7(t));
		}(e, o) : e);
	}, [
		l,
		u,
		o
	]), M = X.useMemo(() => new Intl.DisplayNames([S], { type: `currency` }), [S]), P = X.useMemo(() => (p ?? []).map((e) => ({
		id: e,
		label: `${e} · ${M.of(e) ?? e}`
	})), [p, M]), F = X.useCallback((e) => {
		e !== null && m?.(String(e));
	}, [m]), I = P.length > 0 && !!h, L = Q.jsxs(cn, {
		...x,
		...s === void 0 ? {} : { value: k(s) },
		...c === void 0 ? {} : { defaultValue: k(c) },
		onChange: j,
		formatOptions: O,
		...T === void 0 ? {} : { minValue: T },
		...E === void 0 ? {} : { maxValue: E },
		...D === void 0 ? {} : { step: D },
		className: A(ge, `min-w-0 flex-1`, !I && _),
		children: [
			Q.jsx(ue, {
				isRequired: x.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsx(mt, {
				className: me,
				children: Q.jsx(gt, { className: A(se, `text-end tabular-nums`) })
			}),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n })
		]
	});
	return I ? Q.jsxs(`div`, {
		className: A(`flex min-w-0 flex-wrap items-start gap-2`, _),
		children: [L, Q.jsx(oa, {
			label: h,
			items: P,
			selectedKey: o,
			onSelectionChange: F,
			isDisabled: !!x.isDisabled || !!x.isReadOnly,
			...g === void 0 ? {} : { container: g },
			className: `w-44 max-w-full`
		})]
	}) : L;
}
function e9({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, items: o, placeholder: s, formatSelection: c, emptyLabel: l, container: u, className: d, ...f }) {
	let p = X.useCallback(({ isPlaceholder: e, selectedItems: t }) => {
		if (e) return s ?? ``;
		let n = t.flatMap((e) => e ? [e.label] : []);
		return Q.jsx(`span`, {
			className: `truncate`,
			children: c ? c(n) : n.join(`, `)
		});
	}, [s, c]), m = X.useCallback(() => Q.jsx(`p`, {
		className: `px-2 py-3 text-body text-muted`,
		children: l
	}), [l]);
	return Q.jsxs(na, {
		...f,
		...l ? { allowsEmptyCollection: !0 } : {},
		selectionMode: `multiple`,
		className: A(`group/field`, ge, d),
		children: [
			Q.jsx(ue, {
				isRequired: f.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsxs(V, {
				className: ia,
				children: [Q.jsx(ra, {
					className: `flex min-w-0 flex-1 items-center gap-2 truncate data-placeholder:text-muted`,
					children: p
				}), Q.jsx(j, {
					name: `chevron.down`,
					"aria-hidden": `true`,
					className: `size-4 shrink-0 text-muted`
				})]
			}),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n }),
			Q.jsx(mr, {
				...u ? { UNSTABLE_portalContainer: u } : {},
				offset: 4,
				className: A(he, `flex min-w-(--trigger-width) flex-col p-1`),
				children: Q.jsx(cr, {
					items: o,
					...l ? { renderEmptyState: m } : {},
					className: `min-h-0 overflow-auto outline-none`,
					children: (e) => Q.jsx(aa, {
						item: e,
						multiple: !0
					})
				})
			})
		]
	});
}
var t9 = [];
function n9(e) {
	return e.normalize(`NFD`).replace(/\p{Diacritic}/gu, ``).replaceAll(`ł`, `l`).replaceAll(`Ł`, `l`).toLowerCase();
}
function r9(e, t) {
	let n = n9(t.trim());
	return n ? e.filter((e) => n9(`${e.label} ${e.description ?? ``}`).includes(n)) : [...e];
}
var i9 = () => !0, a9 = `inline-flex h-7 max-w-full min-w-0 cursor-default items-center gap-0.5 rounded-full border border-transparent bg-accent-soft pr-0.5 pl-2.5 text-caption font-medium text-accent-text outline-none data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid data-disabled:opacity-60 forced-colors:border-[CanvasText]`, o9 = `grid size-6 shrink-0 cursor-default place-items-center rounded-full outline-none data-hovered:bg-accent/15 data-pressed:bg-accent/25 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-focus data-focus-visible:outline-solid`;
async function s9(e, t, n, r) {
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
function c9({ label: e, chosenLabel: t, removeLabel: n, value: r, defaultValue: i = t9, onChange: a, options: o, loadOptions: s, multiple: c = !0, maxItems: l, placeholder: u, description: d, emptyLabel: f, loadingLabel: p, errorLabel: m, isRequired: g = !1, requiredLabel: _, isDisabled: v = !1, delay: y = 200, name: b, container: x, className: S }) {
	let C = X.useId(), [w, T] = X.useState(() => [...r ?? i]), E = r === void 0 ? w : r, [D, O] = X.useState(``), k = X.useRef(null), { items: M, isLoading: N, failed: P } = function(e, t, n, r) {
		let [i, a] = X.useState(null);
		if (X.useEffect(() => {
			if (!n) return;
			let t = new AbortController(), i = setTimeout(() => {
				s9(n, e, t.signal, a);
			}, r);
			return () => {
				clearTimeout(i), t.abort();
			};
		}, [
			e,
			n,
			r
		]), !n) return {
			items: r9(t ?? t9, e),
			isLoading: !1,
			failed: !1
		};
		let o = i?.query === e;
		return {
			items: i?.items ?? t9,
			isLoading: !o,
			failed: o && !!i?.failed
		};
	}(D, o, s, y), F = X.useMemo(() => new Set(E.map((e) => e.id)), [E]), I = X.useMemo(() => M.filter((e) => !F.has(e.id)), [M, F]), L = c && l !== void 0 && E.length >= l, R = X.useCallback((e) => {
		T(e), a?.(e);
	}, [a]), z = X.useCallback((e) => {
		if (e === null) return;
		let t = M.find((t) => t.id === String(e));
		t && (R(c ? [...E, t] : [t]), O(``));
	}, [
		M,
		c,
		E,
		R
	]), B = X.useCallback((e) => {
		R(E.filter((t) => !e.has(t.id))), E.length <= e.size && k.current?.focus();
	}, [E, R]), ee = X.useCallback(() => {
		let e = P ? m : N ? p : f;
		return e ? Q.jsx(`p`, {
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
	return Q.jsxs(`div`, {
		className: A(`flex min-w-0 flex-col gap-1.5`, S),
		children: [
			Q.jsxs(la, {
				inputValue: D,
				onInputChange: O,
				selectedKey: null,
				onSelectionChange: z,
				items: I,
				defaultFilter: i9,
				allowsEmptyCollection: !0,
				menuTrigger: `focus`,
				isDisabled: v || L,
				isRequired: g && E.length === 0,
				className: `group flex min-w-0 flex-col gap-1.5`,
				children: [
					Q.jsxs(h, {
						className: `w-fit text-caption font-medium text-fg`,
						children: [e, Q.jsx(W, {
							isRequired: g,
							requiredLabel: _
						})]
					}),
					Q.jsxs(`div`, {
						className: A(me, `gap-1 pe-1`),
						children: [
							Q.jsx(j, {
								name: `action.search`,
								"aria-hidden": `true`,
								className: `ms-2.5 size-4 shrink-0 text-muted`
							}),
							Q.jsx(gt, {
								ref: k,
								...u === void 0 ? {} : { placeholder: u },
								...te ? { "aria-describedby": te } : {},
								className: se
							}),
							N && D ? Q.jsx(j, {
								name: `status.loading`,
								"aria-hidden": `true`,
								className: `size-4 shrink-0 animate-spin text-muted motion-reduce:animate-none`
							}) : null
						]
					}),
					d ? Q.jsx(en, {
						slot: `description`,
						id: te,
						className: `text-caption text-muted`,
						children: d
					}) : null,
					Q.jsx(mr, {
						...x ? { UNSTABLE_portalContainer: x } : {},
						offset: 6,
						className: `w-(--trigger-width) max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-surface text-fg shadow-lg data-entering:animate-fade`,
						children: Q.jsx(cr, {
							renderEmptyState: ee,
							className: `max-h-[min(20rem,50vh)] overflow-y-auto overscroll-contain p-1 outline-none`,
							children: (e) => Q.jsxs(sr, {
								id: e.id,
								textValue: e.label,
								className: A(pe, `flex-col items-start gap-0`),
								children: [Q.jsx(`span`, {
									className: `min-w-0 font-medium`,
									children: e.label
								}), e.description ? Q.jsx(`span`, {
									className: `min-w-0 text-caption text-muted`,
									children: e.description
								}) : null]
							})
						})
					})
				]
			}),
			E.length > 0 ? Q.jsx(et, {
				"aria-label": t,
				onRemove: B,
				...v ? { disabledKeys: E.map((e) => e.id) } : {},
				className: `min-w-0`,
				children: Q.jsx(tt, {
					items: E,
					className: `flex flex-wrap gap-1`,
					children: (e) => Q.jsxs(nt, {
						id: e.id,
						textValue: e.label,
						className: a9,
						children: [Q.jsx(`span`, {
							className: `truncate`,
							children: e.label
						}), Q.jsx(V, {
							slot: `remove`,
							"aria-label": n(e.label),
							className: o9,
							children: Q.jsx(j, {
								name: `action.close`,
								"aria-hidden": `true`,
								className: `size-3.5`
							})
						})]
					})
				})
			}) : null,
			Q.jsx(`output`, {
				className: `sr-only`,
				children: ne
			}),
			b ? E.map((e) => Q.jsx(`input`, {
				type: `hidden`,
				name: b,
				value: e.id
			}, e.id)) : null
		]
	});
}
var l9 = `input:not([type="hidden"]), select, textarea, button, [tabindex]:not([tabindex="-1"])`;
function u9({ item: e, index: t, total: n, itemId: r, labels: i, canRemove: a, isDisabled: o, headingLevel: s, onUpdate: c, onRemove: l, onMove: u, render: d, bodies: f }) {
	let p = `h${s}`, m = `${r}-heading`, h = X.useCallback((e) => c(t, e), [c, t]), g = X.useCallback(() => l(t), [l, t]), _ = X.useCallback((e) => u(t, e), [u, t]), v = X.useCallback((e) => {
		e ? f.current.set(r, e) : f.current.delete(r);
	}, [f, r]);
	return Q.jsx(`li`, {
		className: `min-w-0`,
		children: Q.jsxs(`section`, {
			ref: v,
			tabIndex: -1,
			"aria-labelledby": m,
			className: `flex min-w-0 flex-col gap-3 rounded-lg border border-border bg-surface p-3`,
			children: [Q.jsxs(`div`, {
				"data-repeater-tools": !0,
				className: `flex min-w-0 items-center gap-2`,
				children: [
					Q.jsx(p, {
						id: m,
						className: `min-w-0 flex-1 truncate text-body font-semibold text-fg`,
						children: i.item(t)
					}),
					i.moveUp && i.moveDown && n > 1 ? Q.jsx(ua, {
						className: `flex-row!`,
						previousLabel: i.moveUp(t),
						nextLabel: i.moveDown(t),
						isFirst: t === 0,
						isLast: t === n - 1,
						isDisabled: o,
						onMove: _
					}) : null,
					Q.jsx(ta, {
						label: i.remove(t),
						variant: `ghost`,
						size: `sm`,
						tooltip: !1,
						isDisabled: o || !a,
						onPress: g,
						children: Q.jsx(j, {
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
function d9({ label: e, items: t, onChange: n, getKey: r, create: i, labels: a, children: o, description: s, emptyLabel: c, min: l = 0, max: u, isRequired: d = !1, requiredLabel: f, isDisabled: p = !1, headingLevel: m = 3, className: h }) {
	let g = X.useId(), [_, v] = X.useState(``), y = X.useRef(new Map()), b = X.useRef(null), x = X.useRef(null), S = X.useCallback((e) => `${g}-${String(r(e))}`, [g, r]);
	X.useLayoutEffect(() => {
		let e = x.current;
		if (e === null) return;
		if (x.current = null, e === `add`) {
			b.current?.focus();
			return;
		}
		let t = y.current.get(e);
		([...t?.querySelectorAll(l9) ?? []].find((e) => !e.closest(`[data-repeater-tools]`) && !e.hasAttribute(`disabled`)) ?? t)?.focus();
	});
	let C = X.useCallback((e, r) => n(t.map((t, n) => n === e ? r : t)), [t, n]), w = X.useCallback(() => {
		let e = i();
		x.current = S(e), n([...t, e]);
	}, [
		i,
		S,
		t,
		n
	]), T = X.useCallback((e) => {
		let r = t.filter((t, n) => n !== e), i = r[e] ?? r[e - 1];
		x.current = i ? S(i) : `add`, n(r), a.removed && v(a.removed(e));
	}, [
		t,
		S,
		n,
		a
	]), E = X.useCallback((e, r) => {
		let i = r === `previous` ? e - 1 : e + 1;
		if (i < 0 || i >= t.length) return;
		let o = [...t];
		o[e] = t[i], o[i] = t[e], n(o), a.moved && v(a.moved(i, t.length));
	}, [
		t,
		n,
		a
	]), D = t.length > l, O = u !== void 0 && t.length >= u, k = X.useMemo(() => t.map(S), [t, S]);
	return Q.jsxs(`fieldset`, {
		className: A(`flex min-w-0 flex-col gap-3`, h),
		disabled: p,
		"aria-describedby": s ? `${g}-description` : void 0,
		children: [
			Q.jsxs(`legend`, {
				className: `mb-1.5 w-fit text-caption font-medium text-fg`,
				children: [e, Q.jsx(W, {
					isRequired: d,
					requiredLabel: f
				})]
			}),
			s ? Q.jsx(`p`, {
				id: `${g}-description`,
				className: `text-caption text-muted`,
				children: s
			}) : null,
			t.length === 0 && c ? Q.jsx(`p`, {
				className: `text-caption text-muted`,
				children: c
			}) : null,
			Q.jsx(`ol`, {
				className: `flex min-w-0 flex-col gap-3`,
				children: t.map((e, n) => Q.jsx(u9, {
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
			Q.jsxs(H, {
				ref: b,
				variant: `outline`,
				size: `sm`,
				isDisabled: p || O,
				onPress: w,
				className: `self-start`,
				children: [Q.jsx(j, {
					name: `action.add`,
					"aria-hidden": `true`,
					className: `size-4`
				}), a.add]
			}),
			Q.jsx(`span`, {
				className: `sr-only`,
				"aria-live": `polite`,
				children: _
			})
		]
	});
}
var f9 = {};
function p9(e) {
	let t = ``, n = e;
	do
		t = String.fromCodePoint(65 + n % 26) + t, n = Math.floor(n / 26) - 1;
	while (n >= 0);
	return t;
}
var m9 = (e, t) => `${e}:${t}`;
function h9(e) {
	return e.target.closest(`[role="row"][data-key]`)?.dataset.key ?? null;
}
var g9 = {
	seat: `border-accent bg-accent-soft text-accent-text`,
	aisle: `border-dashed border-border bg-transparent text-muted`,
	blocked: `border-border-strong bg-sunken text-muted`,
	special: `border-info bg-info-soft text-info`
}, _9 = `grid size-9 cursor-pointer place-items-center rounded-md border-2 outline-none transition-colors duration-(--sk-duration-fast) data-hovered:brightness-95 data-focus-visible:outline-(length:--sk-focus-width) data-focus-visible:outline-offset-(--sk-focus-offset) data-focus-visible:outline-focus data-focus-visible:outline-solid forced-colors:border-[CanvasText]`;
function eS({ label: e, rows: t, columns: n, kinds: r, toolLabel: i, seatLabel: a, value: o, defaultValue: s = f9, onChange: c, defaultKind: l, rowName: u = p9, countsLabel: d, screenLabel: f, isReadOnly: p = !1, name: m, className: h }) {
	let [g, _] = X.useState(() => o ?? s), v = o ?? g, [y, b] = X.useState(l ?? r[1]?.id ?? r[0]?.id ?? ``), x = X.useRef(!1), S = X.useMemo(() => new Map(r.map((e) => [e.id, e])), [r]), C = r[0], w = X.useCallback((e) => {
		if (p) return;
		let t = function(e, t, n, r) {
			if ((e[t] ?? r) === n) return e;
			let i = { ...e };
			return n === r ? delete i[t] : i[t] = n, i;
		}(v, e, y, C?.id);
		t !== v && (_(t), c?.(t));
	}, [
		p,
		v,
		y,
		C,
		c
	]), T = X.useCallback((e) => w(String(e)), [w]), E = X.useCallback((e) => {
		e.button === 0 && h9(e) && (x.current = !0);
	}, []), D = X.useCallback((e) => {
		if (!x.current || e.buttons !== 1) return;
		let t = h9(e);
		t && w(t);
	}, [w]), O = X.useCallback(() => {
		x.current = !1;
	}, []), k = X.useMemo(() => Array.from({ length: t * n }, (e, t) => {
		let r = Math.floor(t / n), i = t % n;
		return {
			id: m9(r, i),
			row: r,
			column: i
		};
	}), [t, n]), M = X.useMemo(() => function(e, t, n, r) {
		let i = t[0]?.id, a = new Map(t.map((e) => [e.id, 0]));
		for (let t = 0; t < n; t += 1) for (let n = 0; n < r; n += 1) {
			let r = e[m9(t, n)] ?? i;
			r !== void 0 && a.has(r) && a.set(r, (a.get(r) ?? 0) + 1);
		}
		return t.map((e) => ({
			kind: e,
			count: a.get(e.id) ?? 0
		}));
	}(v, r, t, n), [
		v,
		r,
		t,
		n
	]), N = X.useMemo(() => r.map((e) => ({
		value: e.id,
		label: e.label,
		...e.icon ? { icon: Q.jsx(j, {
			name: e.icon,
			"aria-hidden": `true`
		}) } : {}
	})), [r]), P = X.useMemo(() => Array.from({ length: n }, (e, t) => t + 1), [n]), F = X.useMemo(() => Array.from({ length: t }, (e, t) => u(t)), [t, u]), I = X.useMemo(() => ({ gridTemplateColumns: `repeat(${n}, 2.25rem)` }), [n]), L = X.useMemo(() => JSON.stringify({
		rows: t,
		columns: n,
		seats: v
	}), [
		t,
		n,
		v
	]), R = X.useMemo(() => [
		v,
		S,
		a,
		F
	], [
		v,
		S,
		a,
		F
	]), z = X.useCallback((e) => {
		let t = S.get(v[e.id] ?? ``) ?? C, n = a(F[e.row] ?? ``, e.column + 1, t?.label ?? ``);
		return Q.jsx(fa, {
			id: e.id,
			textValue: n,
			"aria-label": n,
			className: A(_9, g9[t?.look ?? `seat`]),
			children: t?.icon ? Q.jsx(j, {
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
	return Q.jsxs(`div`, {
		className: A(`flex min-w-0 flex-col gap-3`, h),
		children: [
			p ? null : Q.jsx(pa, {
				label: i,
				size: `sm`,
				options: N,
				value: y,
				onChange: b
			}),
			Q.jsx(`div`, {
				className: `min-w-0 overflow-x-auto pb-1`,
				children: Q.jsxs(`div`, {
					className: `mx-auto grid w-max grid-cols-[2rem_auto] gap-1`,
					children: [
						f ? Q.jsx(`div`, {
							"aria-hidden": `true`,
							className: `col-start-2 mx-auto mb-2 w-3/4 border-t-4 border-border-strong pt-1 text-center text-label tracking-wide text-muted uppercase`,
							children: f
						}) : null,
						Q.jsx(`div`, {
							"aria-hidden": `true`,
							className: `col-start-2 grid gap-1 text-center text-label text-muted tabular-nums`,
							style: I,
							children: P.map((e) => Q.jsx(`span`, { children: e }, e))
						}),
						Q.jsx(`div`, {
							"aria-hidden": `true`,
							className: `grid auto-rows-[2.25rem] gap-1`,
							children: F.map((e) => Q.jsx(`span`, {
								className: `grid place-items-center text-caption font-semibold text-muted`,
								children: e
							}, e))
						}),
						Q.jsx(`div`, {
							onPointerDownCapture: E,
							onPointerOver: D,
							onPointerUp: O,
							onPointerLeave: O,
							className: `touch-none select-none`,
							children: Q.jsx(da, {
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
			Q.jsx(`output`, {
				"aria-live": `polite`,
				className: `text-caption text-muted`,
				children: d ? d(M) : M.map(({ kind: e, count: t }) => `${e.label}: ${t}`).join(` · `)
			}),
			m ? Q.jsx(`input`, {
				type: `hidden`,
				name: m,
				value: L
			}) : null
		]
	});
}
function tS({ title: e, description: t, children: n, className: r, ...i }) {
	let a = X.useId(), o = {
		"aria-labelledby": `${a}-title`,
		...t ? { "aria-describedby": `${a}-description` } : {}
	};
	return Q.jsxs(`div`, {
		...i,
		className: A(`flex min-w-0 flex-col gap-3 border-b border-border py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-4`, r),
		children: [Q.jsxs(`div`, {
			className: `min-w-0 flex-1`,
			children: [Q.jsx(`p`, {
				id: `${a}-title`,
				className: `text-body font-semibold break-words text-fg`,
				children: e
			}), t ? Q.jsx(`p`, {
				id: `${a}-description`,
				className: `mt-0.5 text-caption/relaxed break-words text-muted`,
				children: t
			}) : null]
		}), Q.jsx(`div`, {
			className: `flex min-w-0 shrink-0 flex-wrap items-center gap-2`,
			children: typeof n == `function` ? n(o) : n
		})]
	});
}
function nS({ title: e, description: t, className: n, ...r }) {
	return Q.jsxs(eo, {
		...r,
		className: A(`flex min-w-0 flex-col gap-0.5 border-b border-border py-3 last:border-b-0`, n),
		children: [Q.jsxs(_a, {
			className: `group flex min-h-6 w-full cursor-default items-center justify-between gap-4 text-left text-body font-semibold text-fg data-disabled:cursor-not-allowed data-disabled:text-muted`,
			children: [Q.jsx(`span`, {
				className: `min-w-0 break-words`,
				children: e
			}), Q.jsx(ma, {})]
		}), t ? Q.jsx(en, {
			slot: `description`,
			className: `pr-13 text-caption/relaxed break-words text-muted`,
			children: t
		}) : null]
	});
}
var rS = {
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
function iS(e) {
	return rS[e]?.kind ?? null;
}
function aS(e, t, n) {
	return new Intl.NumberFormat(e, {
		style: `unit`,
		unit: t,
		unitDisplay: n
	}).formatToParts(1).find((e) => e.type === `unit`)?.value ?? t;
}
function oS({ label: e, description: t, errorMessage: n, status: r, requiredLabel: i, optionalLabel: a, unit: o, value: s, defaultValue: c, onChange: l, allowNegative: u = !1, unitDisplay: d = `short`, maximumFractionDigits: f = 3, units: p, onUnitChange: m, unitLabel: h, container: g, className: _, minValue: v, maxValue: y, ...b }) {
	let { locale: x } = N(), [S, C] = X.useState(c ?? null), w = s === void 0 ? S : s, T = u ? v : Math.max(v ?? 0, 0), E = X.useMemo(() => ({
		style: `unit`,
		unit: o,
		unitDisplay: d,
		maximumFractionDigits: f
	}), [
		o,
		d,
		f
	]), D = X.useCallback((e) => {
		C(e), l?.(e);
	}, [l]), O = X.useCallback((e) => D(Number.isNaN(e) ? null : e), [D]), k = iS(o), j = X.useMemo(() => (p ?? []).filter((e) => k !== null && iS(e) === k).map((e) => {
		let t = aS(x, e, `short`), n = aS(x, e, `long`);
		return {
			id: e,
			label: t === n ? t : `${t} · ${n}`
		};
	}), [
		p,
		k,
		x
	]), M = X.useCallback((e) => {
		if (e === null) return;
		let t = String(e);
		if (t !== o) {
			if (w !== null) {
				let e = function(e, t, n) {
					let r = rS[t], i = rS[n];
					return !r || !i || r.kind !== i.kind ? null : t === n ? e : Number((e * r.size / i.size).toPrecision(12));
				}(w, o, t);
				e !== null && D(function(e, t) {
					let n = 10 ** t;
					return Math.round(e * n) / n;
				}(e, f));
			}
			m?.(t);
		}
	}, [
		o,
		w,
		D,
		f,
		m
	]), P = j.length > 1 && !!h, F = Q.jsxs(cn, {
		...b,
		value: w ?? NaN,
		onChange: O,
		formatOptions: E,
		...T === void 0 ? {} : { minValue: T },
		...y === void 0 ? {} : { maxValue: y },
		className: A(ge, `min-w-0 flex-1`, !P && _),
		children: [
			Q.jsx(ue, {
				isRequired: b.isRequired,
				requiredLabel: i,
				optionalLabel: a,
				children: e
			}),
			Q.jsx(mt, {
				className: me,
				children: Q.jsx(gt, { className: A(se, `text-end tabular-nums`) })
			}),
			Q.jsx(le, {
				description: t,
				status: r
			}),
			Q.jsx(_e, { children: n })
		]
	});
	return P ? Q.jsxs(`div`, {
		className: A(`flex min-w-0 flex-wrap items-start gap-2`, _),
		children: [F, Q.jsx(oa, {
			label: h,
			items: j,
			selectedKey: o,
			onSelectionChange: M,
			isDisabled: !!b.isDisabled || !!b.isReadOnly,
			...g === void 0 ? {} : { container: g },
			className: `w-44 max-w-full`
		})]
	}) : F;
}
var sS = e({ default: () => mC });
function cS({ children: e }) {
	let [t, n] = X.useState(null);
	return Q.jsx(`div`, {
		ref: n,
		children: e(t)
	});
}
var $ = `flex max-w-sm min-w-0 flex-col gap-4`, lS = [
	`PLN`,
	`EUR`,
	`USD`
];
function uS({ box: e }) {
	let [t, n] = X.useState(`PLN`);
	return Q.jsx(_7, {
		label: `Amount`,
		currency: t,
		onCurrencyChange: n,
		currencies: lS,
		currencyLabel: `Currency`,
		defaultValue: 49,
		description: `The travel budget of the team for the year.`,
		container: e
	});
}
var dS = [
	`kilogram`,
	`gram`,
	`pound`,
	`ounce`
];
function fS({ box: e }) {
	let [t, n] = X.useState(`kilogram`);
	return Q.jsx(oS, {
		label: `Weight`,
		unit: t,
		onUnitChange: n,
		units: dS,
		unitLabel: `Unit`,
		defaultValue: 1.5,
		description: `As the scale shows it.`,
		container: e
	});
}
var pS = {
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
function mS() {
	let e = pS[X.useContext(ie) === `pl` ? `pl` : `en`], [t, n] = X.useState(e.pairs);
	return Q.jsxs(`div`, {
		className: `flex max-w-xl min-w-0 flex-col gap-6`,
		children: [Q.jsx(m7, {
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
		}), Q.jsx(m7, {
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
var hS = {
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
}, gS = 0, _S = () => (gS += 1, {
	id: `environment-${gS}`,
	name: ``,
	branch: ``
}), eC = (e) => e.id;
function tC({ environment: e, update: t, t: n }) {
	return Q.jsxs(`div`, {
		className: `grid min-w-0 gap-3 sm:grid-cols-2`,
		children: [Q.jsx(_i, {
			label: n.name,
			value: e.name,
			onChange: (n) => t({
				...e,
				name: n
			})
		}), Q.jsx(_i, {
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
function nC() {
	let e = hS[X.useContext(ie) === `pl` ? `pl` : `en`], [t, n] = X.useState(e.start);
	return Q.jsx(d9, {
		label: e.label,
		description: e.description,
		emptyLabel: e.empty,
		items: t,
		onChange: n,
		getKey: eC,
		create: _S,
		labels: e.labels,
		min: 1,
		max: 6,
		headingLevel: 4,
		className: `max-w-xl`,
		children: (t, n) => Q.jsx(tC, {
			environment: t,
			update: n,
			t: e
		})
	});
}
var rC = {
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
}, iC = {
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
function aC() {
	let e = rC[X.useContext(ie) === `pl` ? `pl` : `en`], [t, n] = X.useState(iC);
	return Q.jsx(eS, {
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
var oC = {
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
}, sC = [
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
function cC({ box: e }) {
	let t = oC[X.useContext(ie) === `pl` ? `pl` : `en`], n = X.useMemo(() => function(e) {
		return e.areas.flatMap((t, n) => e.problems.map((r, i) => ({
			id: `i-${n}-${i}`,
			label: `${t} ${r}`,
			description: e.project[t] ?? ``
		})));
	}(t), [t]), [r, i] = X.useState(() => n.slice(0, 2)), a = X.useCallback((e, t) => new Promise((r, i) => {
		let a = setTimeout(() => r(r9(n, e).slice(0, 8)), 350);
		t.addEventListener(`abort`, () => {
			clearTimeout(a), i(Error(`aborted`));
		});
	}), [n]);
	return Q.jsxs(`div`, {
		className: `flex max-w-md min-w-0 flex-col gap-6`,
		children: [Q.jsx(c9, {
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
		}), Q.jsx(c9, {
			label: t.author,
			chosenLabel: t.chosenAuthor,
			removeLabel: t.remove,
			options: sC,
			multiple: !1,
			defaultValue: sC.slice(0, 1),
			placeholder: t.authorPlaceholder,
			emptyLabel: t.emptyPeople,
			container: e
		})]
	});
}
var lC = [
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
], uC = [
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
function dC() {
	let e = X.useId(), [t, n] = X.useState(!0), r = t ? [{
		fieldId: `${e}-title`,
		message: `Enter a title`
	}, {
		fieldId: `${e}-email`,
		message: `Enter an email address like name@example.com`
	}] : [];
	return Q.jsxs(`div`, {
		className: $,
		children: [
			Q.jsx(hi, {
				title: `There are 2 problems with this form`,
				errors: r,
				autoFocus: !1,
				headingLevel: 4
			}),
			Q.jsx(_i, {
				id: `${e}-title`,
				label: `Title`,
				isRequired: !0,
				isInvalid: t,
				errorMessage: `Enter a title`
			}),
			Q.jsx(_i, {
				id: `${e}-email`,
				label: `Email`,
				type: `email`,
				isInvalid: t,
				errorMessage: `Enter an email address like name@example.com`,
				defaultValue: `dawid@`
			}),
			Q.jsx(H, {
				variant: `outline`,
				onPress: () => n((e) => !e),
				children: t ? `Clear the errors` : `Submit with errors`
			})
		]
	});
}
var fC = [new File([`x`.repeat(48e3)], `brief.pdf`, { type: `application/pdf` })];
function pC() {
	let [e, t] = X.useState(null);
	return Q.jsxs(`div`, {
		className: `flex flex-col gap-6`,
		children: [Q.jsxs(mi, {
			status: e,
			children: [Q.jsx(H, {
				variant: `outline`,
				onPress: () => t({
					tone: `danger`,
					message: `Could not save. Check your connection and try again.`
				}),
				children: `Fail`
			}), Q.jsx(H, {
				onPress: () => t({
					tone: `ok`,
					message: `Saved at 14:02`
				}),
				children: `Save changes`
			})]
		}), Q.jsxs(mi, {
			status: {
				tone: `warn`,
				message: `You have unsaved changes`
			},
			align: `between`,
			children: [Q.jsx(H, {
				variant: `ghost`,
				children: `Discard`
			}), Q.jsx(H, { children: `Save` })]
		})]
	});
}
var mC = {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(i7, {
						label: `Website`,
						labelAside: `Optional link`,
						description: `Shown on your public profile.`,
						children: (e) => Q.jsx(`input`, {
							...e,
							type: `url`,
							placeholder: `https://`,
							className: de
						})
					}),
					Q.jsx(i7, {
						label: `Handle`,
						isRequired: !0,
						status: {
							tone: `ok`,
							message: `This handle is free`
						},
						children: (e) => Q.jsx(`input`, {
							...e,
							defaultValue: `dawid`,
							className: de
						})
					}),
					Q.jsx(i7, {
						label: `Project key`,
						isRequired: !0,
						requiredLabel: `required`,
						errorMessage: `Use 2 to 6 capital letters, such as WEB.`,
						children: (e) => Q.jsx(`input`, {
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
			render: () => Q.jsx(dC, {})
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(i7, {
						label: `Domain`,
						description: `Without https://`,
						children: (e) => Q.jsx(gi, {
							...e,
							placeholder: `docs.example.com`
						})
					}),
					Q.jsx(i7, {
						label: `Read only`,
						children: (e) => Q.jsx(gi, {
							...e,
							readOnly: !0,
							value: `Fixed by your workspace`
						})
					}),
					Q.jsx(i7, {
						label: `Disabled`,
						children: (e) => Q.jsx(gi, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(_i, {
						label: `Name`,
						description: `Shown to your team.`,
						placeholder: `Ada Lovelace`
					}),
					Q.jsx(_i, {
						label: `Email`,
						type: `email`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Enter an email address like name@example.com`,
						defaultValue: `dawid@`
					}),
					Q.jsx(_i, {
						label: `Username`,
						defaultValue: `dawid`,
						status: {
							tone: `ok`,
							message: `This username is free`
						}
					}),
					Q.jsx(_i, {
						label: `Address`,
						defaultValue: `team@example.com`,
						status: {
							tone: `warn`,
							message: `Everyone in this group will get replies`
						}
					}),
					Q.jsx(_i, {
						label: `Phone`,
						optionalLabel: `(optional)`,
						status: {
							tone: `info`,
							message: `Used only for sign-in codes`
						}
					}),
					Q.jsx(_i, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(ga, {
						label: `Summary`,
						description: `Plain text, shown in lists.`,
						maxLength: 140,
						defaultValue: `Rebuild the settings screen with the new fields.`,
						formatCount: (e, t) => `${e} / ${t}`
					}),
					Q.jsx(ga, {
						label: `Description`,
						monospace: !0,
						rows: 5,
						placeholder: `## Steps to reproduce`,
						optionalLabel: `(optional)`
					}),
					Q.jsx(ga, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(oa, {
						label: `Priority`,
						placeholder: `Choose a priority`,
						items: lC,
						container: e,
						description: `Urgent needs an owner.`
					}),
					Q.jsx(oa, {
						label: `Status`,
						items: lC,
						defaultSelectedKey: `normal`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Pick a status that fits the board.`,
						container: e
					}),
					Q.jsx(oa, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [Q.jsx(e9, {
					label: `Labels`,
					placeholder: `No labels`,
					items: uC,
					defaultValue: [`bug`, `design`],
					container: e,
					formatSelection: (e) => e.length > 2 ? `${e.length} labels` : e.join(`, `)
				}), Q.jsx(e9, {
					label: `Notify`,
					items: uC,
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsxs(d5, {
						label: `Notify me about`,
						description: `Sent to your email.`,
						defaultValue: [`mentions`],
						children: [
							Q.jsx(ae, {
								value: `mentions`,
								children: `Mentions`
							}),
							Q.jsx(ae, {
								value: `reviews`,
								description: `When someone asks you to look at a change.`,
								children: `Review requests`
							}),
							Q.jsx(ae, {
								value: `digest`,
								isDisabled: !0,
								children: `Weekly digest`
							})
						]
					}),
					Q.jsx(ae, {
						isIndeterminate: !0,
						children: `Select all issues in this column, including the ones hidden by the current filter`
					}),
					Q.jsx(ae, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsxs(ca, {
						label: `Visibility`,
						defaultValue: `team`,
						description: `You can change it later.`,
						children: [
							Q.jsx(sa, {
								value: `private`,
								children: `Only me`
							}),
							Q.jsx(sa, {
								value: `team`,
								description: `Everyone in Skribly team`,
								children: `My team`
							}),
							Q.jsx(sa, {
								value: `public`,
								isDisabled: !0,
								children: `Anyone with the link`
							})
						]
					}),
					Q.jsxs(ca, {
						label: `Density`,
						orientation: `horizontal`,
						defaultValue: `comfortable`,
						children: [Q.jsx(sa, {
							value: `comfortable`,
							children: `Comfortable`
						}), Q.jsx(sa, {
							value: `compact`,
							children: `Compact`
						})]
					}),
					Q.jsxs(ca, {
						label: `Plan`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Choose a plan.`,
						children: [Q.jsx(sa, {
							value: `free`,
							children: `Free`
						}), Q.jsx(sa, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(ha, {
						defaultSelected: !0,
						children: `Sound when an agent finishes`
					}),
					Q.jsx(ha, {
						description: `Pauses the animations and transitions of the app.`,
						children: `Reduce motion`
					}),
					Q.jsx(ha, {
						labelPosition: `start`,
						children: `Show line numbers`
					}),
					Q.jsx(ha, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(ir, {
						label: `Text size`,
						minValue: 80,
						maxValue: 160,
						step: 10,
						defaultValue: 100,
						showBounds: !0,
						formatOptions: { style: `percent` },
						description: `Scales the whole interface.`
					}),
					Q.jsx(ir, {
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
					Q.jsx(ir, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [Q.jsx(o7, {
					label: `Attachments`,
					buttonLabel: `Choose files`,
					dropLabel: `or drop them here`,
					removeLabel: (e) => `Remove ${e.name}`,
					description: `PDF or images, up to 5 MB each.`,
					acceptedFileTypes: [`.pdf`, `image/*`],
					maxFileSize: 5e6,
					allowsMultiple: !0,
					defaultFiles: fC,
					rejectedMessage: (e) => `Left out: ${e.map((e) => e.name).join(`, `)}. Use PDF or images under 5 MB.`,
					formatCount: (e) => e === 1 ? `1 file chosen` : `${e} files chosen`
				}), Q.jsx(o7, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [Q.jsx(g5, {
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
				}), Q.jsx(g5, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(n7, {
						label: `Due date`,
						defaultValue: ld(`2026-11-20`),
						description: `The board marks it red after this day.`,
						container: e
					}),
					Q.jsx(n7, {
						label: `Start date`,
						isRequired: !0,
						isInvalid: !0,
						errorMessage: `Pick a start date before the due date.`,
						container: e
					}),
					Q.jsx(n7, {
						label: `Created`,
						isDisabled: !0,
						defaultValue: ld(`2026-01-04`),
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [Q.jsx(r7, {
					label: `Remind me`,
					defaultValue: ud(`2026-11-20T09:30`),
					container: e
				}), Q.jsx(r7, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(uS, { box: e }),
					Q.jsx(_7, {
						label: `Donation`,
						currency: `EUR`,
						defaultValue: 1250,
						minorUnits: !0
					}),
					Q.jsx(_7, {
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(fS, { box: e }),
					Q.jsx(oS, {
						label: `Width`,
						unit: `centimeter`,
						defaultValue: 30,
						unitDisplay: `long`
					}),
					Q.jsx(oS, {
						label: `Volume`,
						unit: `liter`,
						isReadOnly: !0,
						defaultValue: .75
					}),
					Q.jsx(oS, {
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
			render: () => Q.jsx(mS, {})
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
			render: () => Q.jsx(cS, { children: (e) => Q.jsx(cC, { box: e }) })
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
			render: () => Q.jsx(nC, {})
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
			render: () => Q.jsx(aC, {})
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(or, {
						"aria-label": `Search issues`,
						placeholder: `Search issues`,
						shortcut: `/`,
						clearLabel: `Clear search`
					}),
					Q.jsx(or, {
						label: `Find a member`,
						defaultValue: `dawid`,
						isLoading: !0,
						loadingLabel: `Searching`,
						clearLabel: `Clear search`
					}),
					Q.jsx(or, {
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [
					Q.jsx(c7, {
						label: `Website`,
						icon: Q.jsx(j, { name: `nav.web` }),
						placeholder: `example.com`
					}),
					Q.jsx(c7, {
						label: `Subdomain`,
						icon: Q.jsx(j, { name: `action.link` }),
						end: `.skribly.pl`,
						defaultValue: `docs`
					}),
					Q.jsx(c7, {
						label: `Handle`,
						icon: Q.jsx(j, { name: `content.mention` }),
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
			render: () => Q.jsxs(`div`, {
				className: $,
				children: [Q.jsx(m5, {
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
				}), Q.jsx(m5, {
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
			render: () => Q.jsxs(`div`, {
				className: `max-w-xl rounded-lg border border-border bg-surface px-4`,
				children: [Q.jsx(tS, {
					title: `Interface language`,
					description: `Applies to menus and messages after a reload.`,
					children: (e) => Q.jsxs(`select`, {
						...e,
						defaultValue: `en`,
						className: `${de} w-auto pr-8`,
						children: [Q.jsx(`option`, {
							value: `en`,
							children: `English`
						}), Q.jsx(`option`, {
							value: `pl`,
							children: `Polski`
						})]
					})
				}), Q.jsx(tS, {
					title: `Defaults`,
					description: `Restores every setting in this section.`,
					children: Q.jsx(H, {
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
			render: () => Q.jsxs(`div`, {
				className: `max-w-xl rounded-lg border border-border bg-surface px-4`,
				children: [
					Q.jsx(nS, {
						title: `High contrast`,
						description: `Strengthens text and borders in the day and night themes.`
					}),
					Q.jsx(nS, {
						title: `Underline links`,
						description: `Links stand out by more than colour.`,
						defaultSelected: !0
					}),
					Q.jsx(nS, {
						title: `Strong focus ring`,
						description: `A thick outline around the element chosen with the keyboard.`
					}),
					Q.jsx(nS, {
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
			render: () => Q.jsx(pC, {})
		}
	]
};
export { sS as t };

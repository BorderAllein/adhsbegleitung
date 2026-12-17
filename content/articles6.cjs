// Artikel-Batch 6 (Termine 30.12.2026 bis 08.01.2027): Recht und Praxis rund um ADHS, Primärquelle jeweils Gesetzestext.
// Nur Aussagen, die im verlinkten Gesetzestext stehen. Keine erfundenen Erlebnisse. Praktische Anregungen sind als solche gekennzeichnet.
const GI = 'https://www.gesetze-im-internet.de/';
const S6 = {
  btmvv9: { t: 'Gesetze im Internet: § 9 BtMVV, Angaben auf dem Betäubungsmittelrezept', u: GI + 'btmvv_1998/__9.html' },
  btmvv12: { t: 'Gesetze im Internet: § 12 BtMVV, Abgabe auf Verschreibung', u: GI + 'btmvv_1998/__12.html' },
  btmvv3: { t: 'Gesetze im Internet: § 3 BtMVV, Verschreiben durch einen Zahnarzt (nennt Methylphenidat als ausgenommenen Wirkstoff)', u: GI + 'btmvv_1998/__3.html' },
  bgb622: { t: 'Gesetze im Internet: § 622 BGB, Kündigungsfristen bei Arbeitsverhältnissen', u: GI + 'bgb/__622.html' },
  kschg1: { t: 'Gesetze im Internet: § 1 KSchG, Sozial ungerechtfertigte Kündigungen', u: GI + 'kschg/__1.html' },
  kschg4: { t: 'Gesetze im Internet: § 4 KSchG, Anrufung des Arbeitsgerichts', u: GI + 'kschg/__4.html' },
  agg1: { t: 'Gesetze im Internet: § 1 AGG, Ziel des Gesetzes', u: GI + 'agg/__1.html' },
  b630g: { t: 'Gesetze im Internet: § 630g BGB, Einsichtnahme in die Behandlungsakte', u: GI + 'bgb/__630g.html' },
  b630f: { t: 'Gesetze im Internet: § 630f BGB, Dokumentation der Behandlung', u: GI + 'bgb/__630f.html' },
  sgb561: { t: 'Gesetze im Internet: § 61 SGB V, Zuzahlungen', u: GI + 'sgb_5/__61.html' },
  sgb562: { t: 'Gesetze im Internet: § 62 SGB V, Belastungsgrenze', u: GI + 'sgb_5/__62.html' },
  sgg84: { t: 'Gesetze im Internet: § 84 SGG, Widerspruchsfrist', u: GI + 'sgg/__84.html' },
  sgg66: { t: 'Gesetze im Internet: § 66 SGG, Rechtsbehelfsbelehrung', u: GI + 'sgg/__66.html' },
  sgb92: { t: 'Gesetze im Internet: § 2 SGB IX, Begriffsbestimmungen (Behinderung)', u: GI + 'sgb_9_2018/__2.html' },
};
const NOLAW = '<div class="box"><b>Keine Rechtsberatung.</b> Dieser Beitrag fasst Gesetzestexte zusammen. Wie sie in Deinem Fall gelten, klärt die zuständige Stelle oder eine unabhängige Beratung. Coaching ersetzt keine Diagnostik und keine Behandlung.</div>';
const A6 = [];

/* 30.12. */
A6.push({
  slug: 'adhs-medikament-betaeubungsmittelrezept', cat: 'behandlung', author: 'angie', publishedAt: '2026-12-30', readMin: 5,
  title: 'ADHS-Medikament Methylphenidat: Das Betäubungsmittelrezept',
  desc: 'Methylphenidat bei ADHS braucht ein Betäubungsmittelrezept. Was § 9 und § 12 BtMVV zu Angaben und Sieben-Tage-Frist sagen und wie Du Rezeptprobleme vermeidest.',
  short: 'Methylphenidat fällt unter das Betäubungsmittelrecht. Darum gelten für das Rezept strengere Formvorschriften als bei anderen Medikamenten, und die Apotheke darf es nicht mehr abgeben, wenn es vor mehr als sieben Tagen ausgestellt wurde. Hier steht, was in den Vorschriften steht und was Dir im Alltag hilft.',
  sections: [
    ['warum', 'Warum ein besonderes Rezept nötig ist', `<p>Die Betäubungsmittel-Verschreibungsverordnung (BtMVV) regelt, wie Ärztinnen und Ärzte Betäubungsmittel verschreiben dürfen. In <a href="https://www.gesetze-im-internet.de/btmvv_1998/__3.html" rel="noopener">§ 3 BtMVV</a> wird Methylphenidat ausdrücklich als einer der Wirkstoffe genannt, die zu den Betäubungsmitteln der Anlage III des Betäubungsmittelgesetzes gehören. Deshalb verschreibt die Ärztin oder der Arzt es nicht auf dem normalen Rezept, sondern auf dem Betäubungsmittelrezept.</p>`],
    ['angaben', 'Was auf dem Rezept stehen muss', `<p>Nach <a href="https://www.gesetze-im-internet.de/btmvv_1998/__9.html" rel="noopener">§ 9 BtMVV</a> sind auf dem Betäubungsmittelrezept unter anderem anzugeben: Name, Vorname und Anschrift des Patienten, das Ausstellungsdatum, die Arzneimittelbezeichnung, die Menge des verschriebenen Arzneimittels und die Gebrauchsanweisung mit Einzel- und Tagesgabe. Fehlt eine dieser Angaben oder wurde eine Vorschrift des § 9 nicht beachtet, darf die Apotheke nach <a href="https://www.gesetze-im-internet.de/btmvv_1998/__12.html" rel="noopener">§ 12 BtMVV</a> das Betäubungsmittel nicht abgeben.</p>`],
    ['frist', 'Die Sieben-Tage-Regel', `<p>Nach § 12 BtMVV dürfen Betäubungsmittel nicht abgegeben werden auf eine Verschreibung, die bei Vorlage vor mehr als sieben Tagen ausgefertigt wurde. Das heißt: Löse das Rezept zeitnah ein. Für Verschreibungen, die als Notfall gekennzeichnet sind, gelten Sonderregeln.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Trag Dir den Rezepttermin und das Ablaufdatum von sieben Tagen in den Kalender ein. Das hilft besonders bei ADHS, wenn Termine untergehen.</li><li>Prüf in der Praxis oder Apotheke, ob Name und Anschrift stimmen, bevor Du gehst.</li><li>Frag früh nach dem Folgerezept, nicht erst, wenn die Packung leer ist.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Warum braucht Methylphenidat ein besonderes Rezept?', 'Der Wirkstoff gehört zu den Betäubungsmitteln der Anlage III BtMG und wird deshalb nach der BtMVV auf dem Betäubungsmittelrezept verschrieben (§ 3 BtMVV nennt ihn ausdrücklich).'],
    ['Wie lange kann ich das Rezept einlösen?', 'Die Apotheke darf nach § 12 BtMVV nicht auf eine Verschreibung abgeben, die bei Vorlage vor mehr als sieben Tagen ausgefertigt wurde.'],
    ['Was passiert bei Fehlern auf dem Rezept?', 'Wurde § 9 BtMVV nicht beachtet, darf die Apotheke nicht abgeben. Lass das Rezept von der Praxis korrigieren.'],
    ['Wer entscheidet über die Medikation?', 'Die behandelnde Ärztin oder der Arzt. Mehr zum Überblick findest Du im Beitrag über ADHS-Medikamente.'],
  ],
  sources: [S6.btmvv3, S6.btmvv9, S6.btmvv12],
  related: ['adhs-medikamente-ueberblick', 'adhs-und-krankenkasse', 'adhs-diagnose-erwachsene'],
});

/* 01.01. */
A6.push({
  slug: 'adhs-probezeit-kuendigung', cat: 'arbeit', author: 'angie', publishedAt: '2027-01-01', readMin: 5,
  title: 'ADHS in der Probezeit: Kündigungsfrist und Rechte',
  desc: 'ADHS in der Probezeit: Welche Kündigungsfrist nach § 622 BGB gilt, wann das Kündigungsschutzgesetz greift und welche Frist von drei Wochen für die Klage zählt.',
  short: 'In der Probezeit kann das Arbeitsverhältnis mit einer Frist von zwei Wochen gekündigt werden, der allgemeine Kündigungsschutz greift erst nach sechs Monaten. Wer eine Kündigung für unwirksam hält, hat nur drei Wochen Zeit für die Klage. Hier stehen die Regeln im Überblick.',
  sections: [
    ['frist', 'Die Kündigungsfrist in der Probezeit', `<p>Nach <a href="https://www.gesetze-im-internet.de/bgb/__622.html" rel="noopener">§ 622 Abs. 3 BGB</a> kann das Arbeitsverhältnis während einer vereinbarten Probezeit, längstens für die Dauer von sechs Monaten, mit einer Frist von zwei Wochen gekündigt werden. Abweichende Regelungen können durch Tarifvertrag vereinbart werden.</p>`],
    ['schutz', 'Wann der Kündigungsschutz greift', `<p>Das Kündigungsschutzgesetz schützt nach <a href="https://www.gesetze-im-internet.de/kschg/__1.html" rel="noopener">§ 1 KSchG</a> Arbeitsverhältnisse, die in demselben Betrieb ohne Unterbrechung länger als sechs Monate bestanden haben. Sozial ungerechtfertigte Kündigungen sind dann rechtsunwirksam. In der Probezeit gilt dieser besondere Schutz in der Regel noch nicht. Unabhängig davon verbietet das Allgemeine Gleichbehandlungsgesetz laut <a href="https://www.gesetze-im-internet.de/agg/__1.html" rel="noopener">§ 1 AGG</a> Benachteiligungen unter anderem wegen einer Behinderung. Ob eine ADHS im Einzelfall darunterfällt, ist eine Frage des Einzelfalls und gehört in eine Beratung.</p>`],
    ['klage', 'Die Frist für die Klage', `<p>Wer eine Kündigung für unwirksam hält, muss nach <a href="https://www.gesetze-im-internet.de/kschg/__4.html" rel="noopener">§ 4 KSchG</a> innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung Klage beim Arbeitsgericht erheben. Notiere, wann die Kündigung bei Dir ankam, und lass Dich sofort beraten, etwa bei Gewerkschaft, Betriebsrat oder einer Fachanwältin.</p>`],
    ['praxis', 'Was in der Probezeit helfen kann', `<p>Praktische Anregungen, keine rechtlichen Zusagen: Kläre früh, welche Erwartungen der Betrieb hat, und halte Absprachen schriftlich fest. Überlege, welche Anpassungen Dir helfen, etwa feste Absprachen zu Aufgaben, und besprich sie. Mehr dazu im Beitrag zum Nachteilsausgleich und im Beitrag zu ADHS im Beruf.</p>${NOLAW}`],
  ],
  faq: [
    ['Welche Kündigungsfrist gilt in der Probezeit?', 'Zwei Wochen, wenn eine Probezeit vereinbart ist, längstens für sechs Monate (§ 622 Abs. 3 BGB). Tarifverträge können abweichen.'],
    ['Gilt in der Probezeit das Kündigungsschutzgesetz?', 'Der allgemeine Kündigungsschutz setzt voraus, dass das Arbeitsverhältnis länger als sechs Monate bestanden hat (§ 1 KSchG).'],
    ['Wie lange habe ich für eine Klage Zeit?', 'Drei Wochen nach Zugang der schriftlichen Kündigung (§ 4 KSchG).'],
    ['Schützt mich das AGG bei ADHS?', 'Es verbietet Benachteiligungen unter anderem wegen einer Behinderung (§ 1 AGG). Ob das bei Dir zutrifft, klärt eine Beratung.'],
  ],
  sources: [S6.bgb622, S6.kschg1, S6.kschg4, S6.agg1],
  related: ['nachteilsausgleich-adhs', 'adhs-im-beruf', 'adhs-grad-der-behinderung'],
});

/* 04.01. */
A6.push({
  slug: 'adhs-behandlungsakte-unterlagen-einsehen', cat: 'diagnose', author: 'angie', publishedAt: '2027-01-04', readMin: 5,
  title: 'ADHS-Diagnose: Befunde und Behandlungsakte einsehen',
  desc: 'Befunde und Behandlungsakte nach ADHS-Diagnostik anfordern: Was § 630g und § 630f BGB zu Einsicht, kostenloser Abschrift und Aufbewahrung festlegen.',
  short: 'Nach einer Diagnostik brauchst Du Befunde für Anträge, Nachteilsausgleich oder einen Arztwechsel. Das Gesetz gibt Dir das Recht auf Einsicht in Deine Behandlungsakte, die erste Abschrift ist kostenlos. Hier steht, wie Du sie anforderst.',
  sections: [
    ['recht', 'Dein Recht auf Einsicht und Abschrift', `<p>Nach <a href="https://www.gesetze-im-internet.de/bgb/__630g.html" rel="noopener">§ 630g BGB</a> ist dem Patienten auf Verlangen unverzüglich Einsicht in die vollständige, ihn betreffende Behandlungsakte zu gewähren. Du kannst auch Abschriften verlangen, einschließlich elektronischer. Die erste Abschrift wird unentgeltlich zur Verfügung gestellt. Das Recht besteht nicht, soweit erhebliche therapeutische Gründe oder erhebliche Rechte Dritter entgegenstehen, und eine Ablehnung ist zu begründen.</p>`],
    ['inhalt', 'Was in der Akte stehen muss', `<p><a href="https://www.gesetze-im-internet.de/bgb/__630f.html" rel="noopener">§ 630f BGB</a> verpflichtet Behandelnde, die wesentlichen Maßnahmen und Ergebnisse aufzuzeichnen, insbesondere Anamnese, Diagnosen, Untersuchungen, Befunde, Therapien und Einwilligungen. Arztbriefe gehören dazu. Aufbewahrt wird die Akte zehn Jahre nach Abschluss der Behandlung, soweit keine andere Frist gilt.</p>`],
    ['praxis', 'So gehst Du vor', `<ul><li>Schreib der Praxis kurz, dass Du Einsicht und eine Kopie Deiner Behandlungsakte wünschst. Nenne Name und Geburtsdatum.</li><li>Bewahre die Unterlagen geordnet auf, etwa für Anträge auf Nachteilsausgleich oder einen Grad der Behinderung.</li><li>Wenn Du eine Zweitmeinung möchtest, nimm die Befunde mit.</li></ul><p>Wie die Diagnostik bei Erwachsenen abläuft, steht im Beitrag zur ADHS-Diagnose bei Erwachsenen.</p>${NOLAW}`],
  ],
  faq: [
    ['Kostet die erste Kopie etwas?', 'Nein, die erste Abschrift wird unentgeltlich zur Verfügung gestellt (§ 630g BGB).'],
    ['Darf mir die Einsicht verweigert werden?', 'Nur soweit erhebliche therapeutische Gründe oder erhebliche Rechte Dritter entgegenstehen, und die Ablehnung muss begründet werden.'],
    ['Wie lange wird die Akte aufbewahrt?', 'Zehn Jahre nach Abschluss der Behandlung, soweit keine andere Frist gilt (§ 630f BGB).'],
  ],
  sources: [S6.b630g, S6.b630f],
  related: ['adhs-diagnose-erwachsene', 'nachteilsausgleich-adhs', 'adhs-grad-der-behinderung'],
});

/* 06.01. */
A6.push({
  slug: 'adhs-zuzahlungen-belastungsgrenze', cat: 'recht', author: 'angie', publishedAt: '2027-01-06', readMin: 5,
  title: 'ADHS-Medikamente: Zuzahlung und Belastungsgrenze',
  desc: 'Zuzahlung bei ADHS-Medikamenten: Was § 61 SGB V (10 Prozent, mindestens 5, höchstens 10 Euro) regelt und wie die Belastungsgrenze nach § 62 SGB V schützt.',
  short: 'Wer dauerhaft Medikamente nimmt, zahlt über das Jahr einiges dazu. Das Gesetz begrenzt die Zuzahlung pro Mittel und deckelt sie jährlich bei zwei Prozent der Bruttoeinnahmen, für chronisch Kranke bei einem Prozent. Hier steht, wie das funktioniert.',
  sections: [
    ['zuzahlung', 'Die Zuzahlung pro Arzneimittel', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_5/__61.html" rel="noopener">§ 61 SGB V</a> betragen die Zuzahlungen, die Versicherte zu leisten haben, 10 Prozent des Abgabepreises, mindestens jedoch 5 Euro und höchstens 10 Euro, allerdings jeweils nicht mehr als die Kosten des Mittels. Bei Medikamenten, die Du dauerhaft nimmst, summiert sich das.</p>`],
    ['grenze', 'Die Belastungsgrenze', `<p><a href="https://www.gesetze-im-internet.de/sgb_5/__62.html" rel="noopener">§ 62 SGB V</a> deckelt die Zuzahlungen: Versicherte müssen im Kalenderjahr nur bis zur Belastungsgrenze zuzahlen. Sie beträgt 2 Prozent der jährlichen Bruttoeinnahmen zum Lebensunterhalt, für chronisch Kranke, die wegen derselben schwerwiegenden Krankheit in Dauerbehandlung sind, 1 Prozent. Ist die Grenze erreicht, stellt die Krankenkasse eine Bescheinigung aus, dass für den Rest des Jahres keine Zuzahlungen mehr zu leisten sind.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Heb Quittungen auf, in einem festen Umschlag oder als Foto in einem Ordner. Das hilft besonders, wenn Ordnung schwerfällt.</li><li>Frag Deine Krankenkasse, ob Du als chronisch krank gilst. Wer das festlegt, regelt der Gemeinsame Bundesausschuss.</li><li>Reich die Belege rechtzeitig ein, die Befreiung gilt für das laufende Kalenderjahr.</li></ul><p>Mehr zum Thema Krankenkasse im Beitrag ADHS und Krankenkasse.</p>${NOLAW}`],
  ],
  faq: [
    ['Wie hoch ist die Zuzahlung für ein Medikament?', '10 Prozent des Abgabepreises, mindestens 5 und höchstens 10 Euro, nicht mehr als die Kosten des Mittels (§ 61 SGB V).'],
    ['Wie hoch ist die Belastungsgrenze?', '2 Prozent der jährlichen Bruttoeinnahmen zum Lebensunterhalt, für chronisch Kranke in Dauerbehandlung 1 Prozent (§ 62 SGB V).'],
    ['Wie bekomme ich die Befreiung?', 'Wird die Grenze erreicht, stellt die Krankenkasse eine Bescheinigung aus, dass für den Rest des Jahres keine Zuzahlungen mehr anfallen.'],
  ],
  sources: [S6.sgb561, S6.sgb562],
  related: ['adhs-medikamente-ueberblick', 'adhs-und-krankenkasse', 'adhs-medikament-betaeubungsmittelrezept'],
});

/* 08.01. */
A6.push({
  slug: 'adhs-widerspruch-bescheid-frist', cat: 'recht', author: 'angie', publishedAt: '2027-01-08', readMin: 5,
  title: 'Widerspruch gegen einen Bescheid bei ADHS: Frist und Form',
  desc: 'Ablehnungsbescheid bei Grad der Behinderung oder Reha erhalten? Was § 84 und § 66 SGG zu Frist, Form und fehlender Rechtsbehelfsbelehrung festlegen.',
  short: 'Ein Ablehnungsbescheid, zum Beispiel zum Grad der Behinderung oder zur Reha, ist nicht das letzte Wort. Wer innerhalb eines Monats Widerspruch einlegt, bekommt die Entscheidung erneut geprüft. Hier stehen Frist und Form.',
  sections: [
    ['frist', 'Ein Monat Zeit', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgg/__84.html" rel="noopener">§ 84 SGG</a> ist der Widerspruch binnen eines Monats, nachdem der Bescheid bekanntgegeben worden ist, schriftlich, in elektronischer Form oder zur Niederschrift bei der Stelle einzureichen, die den Bescheid erlassen hat. Notiere, wann der Bescheid bei Dir ankam.</p>`],
    ['belehrung', 'Fehlende Rechtsbehelfsbelehrung', `<p>Ist die Belehrung unterblieben oder unrichtig erteilt, gilt nach <a href="https://www.gesetze-im-internet.de/sgg/__66.html" rel="noopener">§ 66 SGG</a> eine Frist von einem Jahr seit Zustellung, außer in Fällen höherer Gewalt. Verlass Dich nicht darauf, sondern handle früh.</p>`],
    ['praxis', 'So gehst Du praktisch vor', `<ul><li>Schreib kurz, dass Du gegen den Bescheid mit Datum und Aktenzeichen Widerspruch einlegst. Eine Begründung kannst Du, wenn Du es ankündigst, nachreichen.</li><li>Sammle Befunde, Arztbriefe und eine Stellungnahme Deiner Behandelnden. Wie Du Unterlagen anforderst, steht im Beitrag zur Behandlungsakte.</li><li>Bei Fragen zum Grad der Behinderung hilft der Beitrag ADHS und Grad der Behinderung; ob eine seelische Beeinträchtigung im Gesetz als Behinderung zählt, steht in <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__2.html" rel="noopener">§ 2 SGB IX</a>.</li><li>Lass Dich beraten, etwa durch einen Sozialverband oder die unabhängige Teilhabeberatung (EUTB).</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Wie lange habe ich für den Widerspruch Zeit?', 'Einen Monat nach Bekanntgabe des Bescheids (§ 84 SGG).'],
    ['Was gilt ohne Rechtsbehelfsbelehrung?', 'Ein Jahr seit Zustellung (§ 66 SGG).'],
    ['Muss ich den Widerspruch sofort begründen?', 'Nein, aber kündige die Begründung an und reiche sie zügig nach.'],
  ],
  sources: [S6.sgg84, S6.sgg66, S6.sgb92],
  related: ['adhs-grad-der-behinderung', 'nachteilsausgleich-adhs', 'adhs-behandlungsakte-unterlagen-einsehen'],
});

module.exports = { A6, S6 };

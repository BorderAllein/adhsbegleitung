// Artikel-Batch 7 (Termine 11.01. bis 25.01.2027): Recht, Arbeit und Medikation in der Schwangerschaft. Quellen: Gesetzestexte und Embryotox.
// Nur Aussagen, die in den verlinkten Quellen stehen. Praktische Anregungen sind als solche gekennzeichnet.
const GI = 'https://www.gesetze-im-internet.de/';
const S7 = {
  sgbx27: { t: 'Gesetze im Internet: § 27 SGB X, Wiedereinsetzung in den vorigen Stand', u: GI + 'sgb_10/__27.html' },
  sgb2_16a: { t: 'Gesetze im Internet: § 16a SGB II, Kommunale Eingliederungsleistungen (u. a. Schuldnerberatung, psychosoziale Betreuung)', u: GI + 'sgb_2/__16a.html' },
  tzbfg8: { t: 'Gesetze im Internet: § 8 TzBfG, Verringerung der Arbeitszeit', u: GI + 'tzbfg/__8.html' },
  sgb3_38: { t: 'Gesetze im Internet: § 38 SGB III, Rechte und Pflichten der Ausbildung- und Arbeitsuchenden', u: GI + 'sgb_3/__38.html' },
  sgb9_2: { t: 'Gesetze im Internet: § 2 SGB IX, Begriffsbestimmungen (Absatz 3: Gleichstellung)', u: GI + 'sgb_9_2018/__2.html' },
  sgb9_151: { t: 'Gesetze im Internet: § 151 SGB IX, Geltungsbereich (Gleichstellung)', u: GI + 'sgb_9_2018/__151.html' },
  sgb9_49: { t: 'Gesetze im Internet: § 49 SGB IX, Leistungen zur Teilhabe am Arbeitsleben', u: GI + 'sgb_9_2018/__49.html' },
  embryotox: { t: 'Embryotox (Pharmakovigilanzzentrum für Embryonaltoxikologie, Charité Berlin): Methylphenidat', u: 'https://www.embryotox.de/arzneimittel/details/ansicht/medikament/methylphenidat' },
};
const NOLAW = '<div class="box"><b>Keine Rechtsberatung.</b> Dieser Beitrag fasst Gesetzestexte zusammen. Wie sie in Deinem Fall gelten, klärt die zuständige Stelle oder eine unabhängige Beratung. Coaching ersetzt keine Diagnostik und keine Behandlung.</div>';
const A7 = [];

A7.push({
  slug: 'adhs-frist-verpasst-wiedereinsetzung', cat: 'recht', author: 'angie', publishedAt: '2027-01-11', readMin: 5,
  title: 'Frist verpasst? Wiedereinsetzung bei Behörden und ADHS',
  desc: 'Frist bei Behörde verpasst? § 27 SGB X erlaubt Wiedereinsetzung in den vorigen Stand, wenn Du ohne Verschulden verhindert warst. Antrag binnen zwei Wochen.',
  short: 'Fristen und Post von Ämtern gehen bei ADHS leicht unter. Das Sozialverwaltungsverfahren kennt die Wiedereinsetzung in den vorigen Stand: Wer ohne Verschulden verhindert war, kann auf Antrag eine Fristversäumnis ausgleichen lassen. Hier stehen die Regeln.',
  sections: [
    ['regel', 'Was § 27 SGB X sagt', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_10/__27.html" rel="noopener">§ 27 SGB X</a> ist jemandem, der ohne Verschulden verhindert war, eine gesetzliche Frist einzuhalten, auf Antrag Wiedereinsetzung in den vorigen Stand zu gewähren. Der Antrag ist innerhalb von zwei Wochen nach Wegfall des Hindernisses zu stellen. Die Tatsachen zur Begründung sind bei der Antragstellung oder im Verfahren glaubhaft zu machen, und innerhalb der Antragsfrist ist die versäumte Handlung nachzuholen. Nach einem Jahr seit dem Ende der versäumten Frist geht das grundsätzlich nicht mehr.</p>`],
    ['grenze', 'Worauf es ankommt', `<p>Entscheidend ist das Wort „ohne Verschulden“. Ob eine Fristversäumnis entschuldbar ist, entscheidet die Behörde im Einzelfall. Dass eine ADHS besteht, ersetzt die Begründung nicht. Beschreibe konkret, was Dich gehindert hat, und lege Belege bei, etwa ärztliche Bescheinigungen. Ein Anspruch auf Wiedereinsetzung besteht nicht automatisch.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Hol die versäumte Handlung sofort nach, zum Beispiel den Widerspruch, und beantrag zugleich die Wiedereinsetzung. Wie ein Widerspruch aussieht, steht im Beitrag zum Widerspruch bei ADHS.</li><li>Trag Fristen aus Bescheiden sofort in den Kalender ein und lass Dich per Erinnerung warnen.</li><li>Bitte eine Vertrauensperson, Post mit Dir durchzugehen.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Wie lange habe ich für den Wiedereinsetzungsantrag Zeit?', 'Zwei Wochen nach Wegfall des Hindernisses (§ 27 SGB X). Die versäumte Handlung ist innerhalb dieser Frist nachzuholen.'],
    ['Reicht die ADHS als Begründung?', 'Die Behörde prüft, ob Du ohne Verschulden verhindert warst. Beschreibe die konkreten Umstände und belege sie.'],
    ['Gibt es eine äußerste Grenze?', 'Nach einem Jahr seit Ende der versäumten Frist geht die Wiedereinsetzung grundsätzlich nicht mehr, außer bei höherer Gewalt.'],
  ],
  sources: [S7.sgbx27],
  related: ['adhs-widerspruch-bescheid-frist', 'adhs-grad-der-behinderung', 'zeitblindheit-adhs'],
});

A7.push({
  slug: 'adhs-geld-schulden-schuldnerberatung', cat: 'recht', author: 'angie', publishedAt: '2027-01-13', readMin: 5,
  title: 'ADHS und Schulden: Wo Schuldnerberatung ansetzt',
  desc: 'Schulden und ADHS: Was § 16a SGB II zu Schuldnerberatung und psychosozialer Betreuung sagt und wie Du früh Hilfe suchst, bevor Mahnungen sich stapeln.',
  short: 'Mahnungen ignorieren, weil sie Stress auslösen: Das kennen viele. Das Gesetz nennt Schuldnerberatung und psychosoziale Betreuung als mögliche Leistungen für erwerbsfähige Leistungsberechtigte. Hier steht, was das heißt und wie Du den ersten Schritt gehst.',
  sections: [
    ['gesetz', 'Was das Gesetz nennt', `<p><a href="https://www.gesetze-im-internet.de/sgb_2/__16a.html" rel="noopener">§ 16a SGB II</a> zählt kommunale Eingliederungsleistungen auf, die für die Eingliederung in das Erwerbsleben erforderlich sind und erbracht werden können. Dazu gehören die Schuldnerberatung, die psychosoziale Betreuung und die Suchtberatung. Das gilt für erwerbsfähige Leistungsberechtigte im Bürgergeldbezug. Ob die Leistung im Einzelfall bewilligt wird, entscheidet der Träger.</p>`],
    ['andere', 'Wenn Du kein Bürgergeld bekommst', `<p>Auch ohne Leistungsbezug gibt es Beratungsstellen. Frag bei Deiner Stadt oder Gemeinde, bei Wohlfahrtsverbänden oder der Verbraucherzentrale nach Angeboten in Deiner Nähe. Wie die Kosten geregelt sind, erfährst Du dort.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Sortier die Post in drei Stapel: dringend mit Frist, wichtig ohne Frist, erledigt. Oder lass jemanden helfen.</li><li>Geh mit allen Unterlagen zur Erstberatung, auch mit den Mahnungen, die Du nicht geöffnet hast.</li><li>Sprich offen darüber, wie Du Post bearbeitest. Eine gute Beratung stellt sich darauf ein.</li></ul><p>Mehr zum Thema Fristen im Beitrag <a href="/artikel/adhs-frist-verpasst-wiedereinsetzung/">Frist verpasst? Wiedereinsetzung</a>.</p>${NOLAW}`],
  ],
  faq: [
    ['Wer hat Anspruch auf Schuldnerberatung?', 'Das Gesetz nennt sie in § 16a SGB II als mögliche Eingliederungsleistung für erwerbsfähige Leistungsberechtigte. Andere Beratungsstellen findest Du über Kommune und Verbände.'],
    ['Zählt psychosoziale Betreuung auch dazu?', 'Ja, § 16a SGB II nennt sie ausdrücklich neben Schuldner- und Suchtberatung.'],
    ['Soll ich Mahnungen aufheben?', 'Ja. Bring alle Unterlagen mit, auch ungeöffnete Post.'],
  ],
  sources: [S7.sgb2_16a],
  related: ['adhs-und-sucht', 'adhs-im-beruf', 'adhs-frist-verpasst-wiedereinsetzung'],
});

A7.push({
  slug: 'adhs-arbeitszeit-verringern', cat: 'arbeit', author: 'angie', publishedAt: '2027-01-15', readMin: 5,
  title: 'Arbeitszeit verringern bei ADHS: Anspruch nach TzBfG',
  desc: 'Weniger arbeiten bei ADHS? § 8 TzBfG gibt Anspruch auf Verringerung der Arbeitszeit nach sechs Monaten. Antrag drei Monate vorher in Textform.',
  short: 'Wer dauerhaft überlastet ist, kann mit einer Teilzeit eine Entlastung schaffen. Das Teilzeit- und Befristungsgesetz gibt unter Voraussetzungen einen Anspruch auf Verringerung der Arbeitszeit. Hier stehen Frist, Form und Grenzen.',
  sections: [
    ['anspruch', 'Der Anspruch', `<p>Nach <a href="https://www.gesetze-im-internet.de/tzbfg/__8.html" rel="noopener">§ 8 TzBfG</a> kann ein Arbeitnehmer, dessen Arbeitsverhältnis länger als sechs Monate bestanden hat, verlangen, dass seine vertraglich vereinbarte Arbeitszeit verringert wird. Die Verringerung und ihr Umfang sind spätestens drei Monate vor Beginn in Textform geltend zu machen, und die gewünschte Verteilung der Arbeitszeit soll angegeben werden.</p>`],
    ['gespraech', 'Das Gespräch und die Grenzen', `<p>Der Arbeitgeber hat das Verlangen mit dem Ziel einer Vereinbarung zu erörtern. Er muss zustimmen und die Verteilung entsprechend den Wünschen festlegen, soweit betriebliche Gründe nicht entgegenstehen. Ein betrieblicher Grund liegt insbesondere vor, wenn die Verringerung die Organisation, den Arbeitsablauf oder die Sicherheit im Betrieb wesentlich beeinträchtigt oder unverhältnismäßige Kosten verursacht. Weitere Voraussetzungen und Ausnahmen, etwa zur Betriebsgröße, stehen im Gesetz und in Tarifverträgen.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Überlege vorher, welche Arbeitszeit Dir realistisch hilft, und schreib auf, wie Du sie verteilen möchtest.</li><li>Stell den Antrag früh und in Textform, zum Beispiel per E-Mail.</li><li>Lass Dich vorab beraten, etwa durch Betriebsrat oder Gewerkschaft. Mehr zu Anpassungen im Beruf im Beitrag Nachteilsausgleich bei ADHS.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Wann kann ich die Arbeitszeit verringern?', 'Wenn das Arbeitsverhältnis länger als sechs Monate bestanden hat (§ 8 Abs. 1 TzBfG).'],
    ['Wie früh muss ich den Antrag stellen?', 'Spätestens drei Monate vor Beginn der Verringerung, in Textform (§ 8 Abs. 2 TzBfG).'],
    ['Kann der Arbeitgeber ablehnen?', 'Nur aus betrieblichen Gründen, die das Gesetz nennt (§ 8 Abs. 4 TzBfG).'],
  ],
  sources: [S7.tzbfg8],
  related: ['adhs-im-beruf', 'nachteilsausgleich-adhs', 'adhs-probezeit-kuendigung'],
});

A7.push({
  slug: 'adhs-arbeitsuchend-melden', cat: 'arbeit', author: 'angie', publishedAt: '2027-01-18', readMin: 4,
  title: 'Arbeitsuchend melden: Frist für ADHS-Betroffene im Blick',
  desc: 'Arbeitsverhältnis endet? § 38 SGB III verlangt die Meldung als arbeitsuchend spätestens drei Monate vorher, bei kurzer Frist binnen drei Tagen nach Kenntnis.',
  short: 'Wenn eine Kündigung kommt oder ein befristeter Vertrag endet, läuft eine Meldefrist bei der Agentur für Arbeit. Wer sie vergisst, riskiert Nachteile. Hier steht, was § 38 SGB III verlangt und wie Du die Frist nicht verpasst.',
  sections: [
    ['regel', 'Die Meldepflicht', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_3/__38.html" rel="noopener">§ 38 SGB III</a> sind Personen, deren Ausbildungs- oder Arbeitsverhältnis endet, verpflichtet, sich spätestens drei Monate vor dessen Beendigung bei der Agentur für Arbeit arbeitsuchend zu melden. Liegen zwischen der Kenntnis des Beendigungszeitpunktes und der Beendigung weniger als drei Monate, haben sie sich innerhalb von drei Tagen nach Kenntnis zu melden. Die Pflicht besteht unabhängig davon, ob der Fortbestand des Arbeitsverhältnisses gerichtlich geltend gemacht oder vom Arbeitgeber in Aussicht gestellt wird.</p>`],
    ['folgen', 'Folgen und Rat', `<p>Welche Folgen eine verspätete Meldung für Leistungen hat, erklärt die Agentur für Arbeit. Frag dort nach, wenn Du die Frist versäumt hast. Wiedereinsetzung kann nur unter den Voraussetzungen des Gesetzes gewährt werden, siehe <a href="/artikel/adhs-frist-verpasst-wiedereinsetzung/">Frist verpasst?</a>.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Trag das Datum des Vertragsendes und die Meldefrist sofort in den Kalender ein, mit zwei Erinnerungen.</li><li>Melde Dich lieber am selben Tag, an dem Du von der Beendigung erfährst. Das ist meist online oder telefonisch möglich.</li><li>Hol Dir bei Bedarf Unterstützung beim Bewerbungsprozess, etwa im Beitrag zu ADHS im Beruf.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Wann muss ich mich arbeitsuchend melden?', 'Spätestens drei Monate vor Ende des Arbeitsverhältnisses, bei kürzerer Frist innerhalb von drei Tagen nach Kenntnis (§ 38 SGB III).'],
    ['Gilt das auch bei Kündigungsschutzklage?', 'Ja. Die Pflicht besteht unabhängig davon, ob der Fortbestand gerichtlich geltend gemacht wird.'],
    ['Was, wenn ich die Frist verpasst habe?', 'Wende Dich sofort an die Agentur für Arbeit und frag nach den Folgen.'],
  ],
  sources: [S7.sgb3_38],
  related: ['adhs-probezeit-kuendigung', 'adhs-im-beruf', 'adhs-frist-verpasst-wiedereinsetzung'],
});

A7.push({
  slug: 'adhs-gleichstellung-schwerbehinderte', cat: 'recht', author: 'angie', publishedAt: '2027-01-20', readMin: 5,
  title: 'Gleichstellung mit Schwerbehinderten bei ADHS',
  desc: 'Gleichstellung bei Grad der Behinderung 30 oder 40: Was § 2 Abs. 3 und § 151 SGB IX regeln, welche Bedingung gilt und wie der Antrag bei der Agentur für Arbeit läuft.',
  short: 'Auch mit einem Grad der Behinderung von 30 oder 40 kann eine Gleichstellung mit schwerbehinderten Menschen möglich sein. Voraussetzung ist, dass Du ohne sie keinen geeigneten Arbeitsplatz erlangen oder behalten kannst. Hier steht, wie das Gesetz es beschreibt.',
  sections: [
    ['regel', 'Die gesetzliche Voraussetzung', `<p><a href="https://www.gesetze-im-internet.de/sgb_9_2018/__2.html" rel="noopener">§ 2 Abs. 3 SGB IX</a> sieht vor, dass Menschen mit Behinderungen mit einem Grad der Behinderung von weniger als 50, aber wenigstens 30 schwerbehinderten Menschen gleichgestellt werden sollen, wenn sie infolge ihrer Behinderung ohne die Gleichstellung einen geeigneten Arbeitsplatz nicht erlangen oder nicht behalten können. Weitere Voraussetzungen des Gesetzes müssen ebenfalls vorliegen.</p>`],
    ['verfahren', 'So läuft der Antrag', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__151.html" rel="noopener">§ 151 SGB IX</a> erfolgt die Gleichstellung auf Antrag des behinderten Menschen durch die Bundesagentur für Arbeit. Sie wird mit dem Tag des Eingangs des Antrags wirksam und kann befristet werden. Auf gleichgestellte Menschen werden die besonderen Regelungen für schwerbehinderte Menschen angewendet, mit Ausnahme des § 208 und des Kapitels 13.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Kläre zuerst, ob Du einen Grad der Behinderung festgestellt hast. Hinweise dazu im Beitrag ADHS und Grad der Behinderung.</li><li>Lass Dich zur Frage beraten, ob und wann der Antrag sinnvoll ist, zum Beispiel bei der unabhängigen Teilhabeberatung oder einem Sozialverband.</li><li>Reiche den Antrag erst, wenn Du die Unterlagen beisammen hast, aber nicht zu spät: Er wirkt ab Eingang.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Ab welchem Grad der Behinderung ist Gleichstellung möglich?', 'Bei weniger als 50, aber wenigstens 30, wenn die Voraussetzungen des § 2 Abs. 3 SGB IX erfüllt sind.'],
    ['Wer entscheidet?', 'Die Bundesagentur für Arbeit auf Antrag (§ 151 SGB IX).'],
    ['Ab wann gilt die Gleichstellung?', 'Mit dem Tag des Eingangs des Antrags (§ 151 Abs. 2 SGB IX).'],
  ],
  sources: [S7.sgb9_2, S7.sgb9_151],
  related: ['adhs-grad-der-behinderung', 'nachteilsausgleich-adhs', 'adhs-widerspruch-bescheid-frist'],
});

A7.push({
  slug: 'adhs-teilhabe-am-arbeitsleben', cat: 'arbeit', author: 'angie', publishedAt: '2027-01-22', readMin: 5,
  title: 'Leistungen zur Teilhabe am Arbeitsleben bei ADHS',
  desc: 'Berufliche Reha bei ADHS: Was § 49 SGB IX zu Leistungen zur Teilhabe am Arbeitsleben nennt, vom Erhalt des Arbeitsplatzes bis zur Qualifizierung.',
  short: 'Wenn der Beruf zur Belastung wird, kann berufliche Reha helfen. Das Gesetz nennt Hilfen zur Erhaltung oder Erlangung eines Arbeitsplatzes und weitere Leistungen. Hier steht, was dahintersteckt und wie Du den Weg findest.',
  sections: [
    ['ziel', 'Was diese Leistungen erreichen sollen', `<p>Nach <a href="https://www.gesetze-im-internet.de/sgb_9_2018/__49.html" rel="noopener">§ 49 SGB IX</a> werden zur Teilhabe am Arbeitsleben die erforderlichen Leistungen erbracht, um die Erwerbsfähigkeit von Menschen mit Behinderungen oder von Behinderung bedrohter Menschen entsprechend ihrer Leistungsfähigkeit zu erhalten, zu verbessern, herzustellen oder wiederherzustellen und ihre Teilhabe am Arbeitsleben möglichst auf Dauer zu sichern.</p>`],
    ['leistungen', 'Was dazu gehören kann', `<p>Das Gesetz nennt unter anderem Hilfen zur Erhaltung oder Erlangung eines Arbeitsplatzes einschließlich Leistungen zur Aktivierung und beruflichen Eingliederung, eine Berufsvorbereitung und die individuelle betriebliche Qualifizierung im Rahmen Unterstützter Beschäftigung. Welche Leistung zu Dir passt, hängt von Deiner Situation ab und wird im Verfahren geprüft. Zuständig ist je nach Fall ein Rehabilitationsträger, etwa die Rentenversicherung oder die Agentur für Arbeit.</p>`],
    ['praxis', 'Praktische Anregungen', `<ul><li>Lass Dich vor dem Antrag unabhängig beraten, etwa durch die ergänzende unabhängige Teilhabeberatung.</li><li>Sammle Befunde und beschreibe konkret, was im Arbeitsalltag nicht gelingt.</li><li>Wenn ein Bescheid abgelehnt wird, beachte die Frist für den Widerspruch, siehe <a href="/artikel/adhs-widerspruch-bescheid-frist/">Widerspruch bei ADHS</a>.</li></ul>${NOLAW}`],
  ],
  faq: [
    ['Was sind Leistungen zur Teilhabe am Arbeitsleben?', 'Leistungen, die die Erwerbsfähigkeit erhalten, verbessern, herstellen oder wiederherstellen und die Teilhabe am Arbeitsleben möglichst auf Dauer sichern (§ 49 SGB IX).'],
    ['Gehört auch Hilfe beim Arbeitsplatz dazu?', 'Ja, das Gesetz nennt Hilfen zur Erhaltung oder Erlangung eines Arbeitsplatzes.'],
    ['Wer ist zuständig?', 'Je nach Fall ein Rehabilitationsträger. Die Beratungsstellen helfen bei der Klärung.'],
  ],
  sources: [S7.sgb9_49],
  related: ['adhs-im-beruf', 'adhs-gleichstellung-schwerbehinderte', 'nachteilsausgleich-adhs'],
});

A7.push({
  slug: 'adhs-schwangerschaft-methylphenidat', cat: 'behandlung', author: 'angie', publishedAt: '2027-01-25', readMin: 5,
  title: 'ADHS-Medikament in der Schwangerschaft: Was Embryotox empfiehlt',
  desc: 'Methylphenidat in Schwangerschaft und Stillzeit: Was Embryotox an der Charité empfiehlt, wann Weiterführen akzeptabel ist und warum Du das mit Deinem Behandlungsteam klärst.',
  short: 'Wer unter Methylphenidat schwanger wird oder es plant, hat viele Fragen. Das Beratungszentrum Embryotox empfiehlt, die Verordnung kritisch zu prüfen, hält die Anwendung aber für akzeptabel, wenn das Absetzen die Symptomatik deutlich verschlechtert. Entscheide nie allein.',
  sections: [
    ['empfehlung', 'Die Empfehlung von Embryotox', `<p>Embryotox, das Pharmakovigilanzzentrum für Embryonaltoxikologie der Charité Berlin, schreibt zu <a href="https://www.embryotox.de/arzneimittel/details/ansicht/medikament/methylphenidat" rel="noopener">Methylphenidat</a>: Die Verordnung während der Schwangerschaft, vor allem im ersten Trimenon, sollte kritisch geprüft werden. Ist das Absetzen mit einer eindeutigen und alltagsrelevanten Verschlechterung der ADHS-Symptomatik verbunden, ist die Anwendung in allen Phasen der Schwangerschaft akzeptabel. Als besser geeignete Alternativen nennt die Quelle keine.</p>`],
    ['begleitung', 'Begleitung nach Anwendung', `<p>Nach Anwendung in der Schwangerschaft empfiehlt Embryotox eine sorgfältige gynäkologische Überwachung und eine engmaschige psychiatrische Begleitung. Bei Exposition im ersten Trimenon soll eine weiterführende Ultraschalluntersuchung angeboten werden. Beim Neugeborenen ist in den ersten Lebenstagen auf Anpassungsstörungen zu achten, die Entbindung sollte in einer Klinik mit Neonatologie erfolgen. Zur Stillzeit liegen laut Quelle Erfahrungen zu einer kleinen Zahl von Mutter-Kind-Paaren vor.</p>`],
    ['praxis', 'Was das für Dich bedeutet', `<p>Setze Medikamente nie auf eigene Faust ab und beginne sie nicht ohne Rücksprache. Sprich mit Deiner Ärztin oder Deinem Arzt und lass Dich bei Embryotox oder einer gynäkologischen Praxis beraten, am besten schon bei der Planung einer Schwangerschaft. Mehr zu Medikamenten im Überblick findest Du im Beitrag zu ADHS-Medikamenten.</p><div class="box"><b>Keine medizinische Beratung.</b> Dieser Beitrag fasst eine Fachquelle zusammen. Entscheidungen zur Medikation triffst Du mit Deinem Behandlungsteam. Coaching ersetzt keine Diagnostik und keine Behandlung.</div>`],
  ],
  faq: [
    ['Darf ich Methylphenidat in der Schwangerschaft nehmen?', 'Embryotox empfiehlt eine kritische Prüfung, vor allem im ersten Trimenon, und hält die Anwendung für akzeptabel, wenn das Absetzen die Symptomatik eindeutig und alltagsrelevant verschlechtert.'],
    ['Soll ich das Medikament selbst absetzen?', 'Nein. Besprich jede Änderung mit Deiner Ärztin oder Deinem Arzt.'],
    ['Wo bekomme ich Beratung?', 'Bei Deinem Behandlungsteam und bei Beratungsstellen wie Embryotox.'],
  ],
  sources: [S7.embryotox],
  related: ['adhs-medikamente-ueberblick', 'adhs-medikament-betaeubungsmittelrezept', 'adhs-bei-frauen'],
});

module.exports = { A7, S7 };

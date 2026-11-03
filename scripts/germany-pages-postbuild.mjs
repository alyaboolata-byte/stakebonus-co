import fs from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const origin = 'https://stakebonus.co';
const partner = 'https://get-fastpromo.com/l/6ae0bbe14e6eb0f42f0e9792?sub_id={sub_id_1}&click_id={click_id}';

const pages = [
  {
    slug: 'stake-eu',
    title: 'Stake.eu Deutschland: Social Casino, Stake Cash und Login',
    h1: 'Stake.eu Deutschland: Social Casino, Stake Cash und Login',
    description: 'Stake.eu Deutschland erklärt: Social Casino, Gold Coins, Stake Cash, tägliche Rewards, Login, Einlösen und Unterschiede zu Stake.com.',
    lead: 'Stake.eu ist das neue, auf Deutschland ausgerichtete Social-Casino-Angebot der Stake-Marke. Die Plattform arbeitet mit Gold Coins und Stake Cash statt mit einem klassischen Echtgeld-Casino-Konto.',
    sections: [
      ['Was ist Stake.eu?', 'Stake.eu ist ein Social Casino für volljährige Nutzer in Deutschland. Gold Coins dienen ausschließlich dem Spiel und haben keinen Geldwert. Stake Cash ist eine separate Gewinnspielwährung, die unter den geltenden Bedingungen gegen Preise eingelöst werden kann. Die Plattform ist deshalb nicht identisch mit dem internationalen Stake.com Casino.'],
      ['Stake.eu und Stake.com im Vergleich', 'Der wichtigste Unterschied ist das Produktmodell. Stake.com ist ein internationales Krypto-Casino mit Sportwetten. Stake.eu nutzt ein Social-Gaming- und Sweepstakes-Modell für Deutschland. Ein bestehendes Stake.com-Konto, ein Guthaben oder ein VIP-Status muss deshalb nicht automatisch auf Stake.eu verfügbar sein.'],
      ['Gold Coins und Stake Cash', 'Gold Coins besitzen keinen Geldwert und lassen sich weder auszahlen noch in Stake Cash umwandeln. Stake Cash kann über Aktionen oder als kostenlose Beigabe zu bestimmten Gold-Coin-Paketen verfügbar werden. Vor einer Einlösung gelten die im Konto angezeigten Umsatz- und Identitätsanforderungen.'],
      ['Registrierung und Kontoprüfung', 'Für die Registrierung sind korrekte persönliche Angaben, eine erreichbare E-Mail-Adresse und ein sicheres Passwort entscheidend. Vor einer Einlösung kann eine Identitätsprüfung verlangt werden. Name, Geburtsdatum und Zahlungsdaten sollten deshalb von Anfang an zusammenpassen.'],
      ['Spiele und mobile Nutzung', 'Stake.eu läuft im Browser auf Smartphone, Tablet und Desktop. Der Spielekatalog kann sich vom internationalen Stake-Angebot unterscheiden. Maßgeblich ist immer die deutsche Produktoberfläche, nicht ein Screenshot oder eine Liste aus einem anderen Land.'],
      ['Stake Cash einlösen', 'Prüfe im Konto zuerst den verfügbaren Stake-Cash-Saldo, den Fortschritt der erforderlichen Spielaktivität und die freigeschaltete Einlösemethode. Kostenlose Stake-Cash-Beträge müssen laut Produktangaben zunächst dreifach umgesetzt werden, bevor eine Einlösung möglich ist.']
    ],
    faq: [
      ['Ist Stake.eu ein Echtgeld-Casino?', 'Nein. Stake.eu beschreibt sich als Social Casino mit Gold Coins und Stake Cash.'],
      ['Kann ich Gold Coins auszahlen?', 'Nein. Gold Coins haben keinen Geldwert und sind nicht einlösbar.'],
      ['Kann Stake Cash eingelöst werden?', 'Ja, wenn die im Konto angezeigten Bedingungen erfüllt sind.'],
      ['Funktioniert mein Stake.com-Login?', 'Stake.eu ist ein eigenständiges Produkt. Prüfe die Registrierung direkt auf Stake.eu.'],
      ['Gibt es Stake.eu auf dem Handy?', 'Ja. Die Plattform lässt sich im mobilen Browser nutzen.']
    ]
  },
  {
    slug: 'stake-eu-login',
    title: 'Stake.eu Login Deutschland: Anmeldung und Kontozugang',
    h1: 'Stake.eu Login Deutschland: sicher anmelden',
    description: 'Stake.eu Login für Deutschland: Anmeldung, Passwort zurücksetzen, Kontoprüfung, mobile Nutzung und Lösungen bei gesperrtem Zugang.',
    lead: 'Beim Stake.eu Login zählt zuerst die richtige Plattform. Stake.eu ist nicht einfach eine deutsche Sprachversion von Stake.com, sondern ein eigenes Social-Casino-Angebot für Deutschland.',
    sections: [
      ['Der richtige Stake.eu Login', 'Öffne die deutsche Stake.eu-Adresse und kontrolliere die Domain, bevor du E-Mail-Adresse und Passwort eingibst. Gespeicherte Links zu Stake.com, alte App-Verknüpfungen oder Suchanzeigen können zu einem anderen Produkt führen.'],
      ['Anmeldung auf dem Smartphone', 'Die Anmeldung funktioniert im mobilen Browser. Wenn du eine Verknüpfung auf dem Startbildschirm verwendest, prüfe nach Updates oder einer Weiterleitung weiterhin die echte Adresse. Ein Browser-Shortcut ist keine eigenständige App und aktualisiert sich über die Website.'],
      ['Passwort vergessen', 'Nutze die Passwort-Wiederherstellung nur auf Stake.eu. Prüfe Spam-Ordner, Schreibweise der E-Mail-Adresse und die Gültigkeit des zugesandten Links. Wiederholte Fehlversuche können eine temporäre Sicherheitssperre auslösen.'],
      ['Kontoprüfung vor der Einlösung', 'Ein funktionierender Login bedeutet noch nicht, dass Stake Cash sofort einlösbar ist. Offene Identitätsprüfung, nicht erfüllte Spielbedingungen oder abweichende Kontodaten können den Vorgang blockieren.'],
      ['Login funktioniert nicht', 'Trenne technische Fehler von Kontofragen. Teste eine aktuelle Browser-Version, lösche nur die Daten der betroffenen Website und deaktiviere störende Erweiterungen. Bei einer Kontosperre brauchst du die konkrete Meldung und den Support, nicht mehrere neue Konten.'],
      ['Sicherheit des Kontos', 'Verwende ein einzigartiges Passwort und teile keine Codes aus E-Mails oder SMS. Prüfe Links, die über Messenger oder Kommentare verschickt werden. Ein Support-Mitarbeiter benötigt niemals dein vollständiges Passwort.']
    ],
    faq: [
      ['Wo finde ich den Stake.eu Login?', 'Auf der deutschen Stake.eu-Website über die Schaltfläche für die Anmeldung.'],
      ['Warum funktioniert mein Stake.com-Passwort nicht?', 'Stake.eu ist ein eigenständiges Produkt und kann eine separate Registrierung verlangen.'],
      ['Kann ich mich mobil anmelden?', 'Ja, über einen aktuellen mobilen Browser.'],
      ['Wie setze ich mein Passwort zurück?', 'Nutze die Wiederherstellung auf Stake.eu und den zugesandten Link.'],
      ['Warum ist die Einlösung trotz Login gesperrt?', 'Mögliche Gründe sind Kontoprüfung, Umsatzanforderungen oder abweichende Daten.']
    ]
  },
  {
    slug: 'stake-cash',
    title: 'Stake Cash Deutschland: Einlösen, 3x Umsatz und Auszahlung',
    h1: 'Stake Cash Deutschland: erhalten, nutzen und einlösen',
    description: 'Stake Cash erklärt: Unterschied zu Gold Coins, kostenlos erhalten, 3x Umsatz, Kontoprüfung, Einlösung und mögliche Auszahlungsprobleme.',
    lead: 'Stake Cash ist die Gewinnspielwährung von Stake.eu. Sie ist nicht mit Gold Coins identisch und kann nur nach den jeweils angezeigten Regeln gegen Preise eingelöst werden.',
    sections: [
      ['Stake Cash oder Gold Coins', 'Gold Coins dienen dem Social Gaming und besitzen keinen Geldwert. Stake Cash läuft getrennt und kann einlösbar sein. Eine Umwandlung von Gold Coins in Stake Cash ist nicht vorgesehen. Achte im Wallet deshalb immer auf den ausgewählten Saldo.'],
      ['Wie erhält man Stake Cash?', 'Stake Cash kann über kostenlose Aktionen, tägliche Rewards oder als kostenlose Beigabe zu bestimmten Gold-Coin-Paketen verfügbar werden. Stake Cash selbst wird nach den Produktangaben nicht verkauft. Verfügbarkeit und Höhe können sich im Konto ändern.'],
      ['Die 3x-Umsatzanforderung', 'Kostenlos erhaltenes Stake Cash muss laut Stake.eu zunächst dreifach eingesetzt werden, bevor es einlösbar wird. Entscheidend ist der Fortschritt im Konto. Eine abgeschlossene Runde, ein stornierter Einsatz und ein bereits freigegebener Betrag können unterschiedlich behandelt werden.'],
      ['Stake Cash einlösen', 'Öffne den Einlösebereich, prüfe verfügbaren und noch gebundenen Saldo, bestätige die Kontodaten und wähle die freigeschaltete Methode. Speichere Status, Betrag und Referenz des Vorgangs, bis der Geldeingang abgeschlossen ist.'],
      ['Identitätsprüfung und Bankdaten', 'Vor der Einlösung kann eine Verifizierung erforderlich sein. Der Name des Kontoinhabers sollte zu den registrierten Angaben passen. Abweichungen bei Schreibweise, Adresse oder Geburtsdatum führen häufig zu Rückfragen.'],
      ['Warum eine Einlösung hängt', 'Typische Ursachen sind nicht erfüllter Umsatz, offene Verifizierung, ein Mindestbetrag, falsche Bankdaten oder eine manuelle Prüfung. Entscheidend ist die konkrete Statusmeldung im Konto.']
    ],
    faq: [
      ['Hat Stake Cash einen festen Euro-Wert?', 'Maßgeblich ist die im Stake.eu-Konto angezeigte Einlöseregel.'],
      ['Kann ich Stake Cash kaufen?', 'Nach den Produktangaben wird Stake Cash nicht direkt verkauft.'],
      ['Was bedeutet 3x Umsatz?', 'Kostenlos erhaltenes Stake Cash muss dreimal eingesetzt werden, bevor es einlösbar wird.'],
      ['Kann ich Gold Coins in Stake Cash tauschen?', 'Nein. Beide Guthaben sind getrennt.'],
      ['Warum ist mein Stake Cash nicht einlösbar?', 'Prüfe Umsatzfortschritt, Kontoprüfung, Mindestbetrag und Status des Vorgangs.']
    ]
  },
  {
    slug: 'stake-eu-erfahrungen',
    title: 'Stake.eu Erfahrungen 2026: Social Casino Deutschland im Test',
    h1: 'Stake.eu Erfahrungen 2026: das deutsche Social Casino',
    description: 'Stake.eu Erfahrungen 2026: Gold Coins, Stake Cash, Spiele, Login, mobile Nutzung, Einlösung und Unterschiede zum internationalen Stake Casino.',
    lead: 'Für einen sinnvollen Stake.eu Test muss man das Produkt korrekt einordnen: Es ist ein deutsches Social Casino mit zwei getrennten virtuellen Währungen und kein unverändertes Stake.com-Konto.',
    sections: [
      ['Erster Eindruck', 'Die Oberfläche greift die bekannte Stake-Gestaltung auf, führt deutsche Nutzer aber in ein anderes Produktmodell. Navigation, Spiele und Rewards wirken vertraut, während Guthaben und Einlösung über Gold Coins und Stake Cash organisiert sind.'],
      ['Stärken von Stake.eu', 'Der Einstieg ist ohne verpflichtende Einzahlung möglich. Tägliche Rewards und browserbasierte Nutzung senken die Hürde. Die Trennung der Guthaben wird im Konto sichtbar dargestellt, wenn man nicht nur auf den Gesamtstand, sondern auf die einzelne Wallet achtet.'],
      ['Schwächen und Missverständnisse', 'Die größte Fehlerquelle ist die Verwechslung mit Stake.com. Gold Coins sind nicht auszahlbar. Stake Cash kann Bedingungen unterliegen. Wer nur Logo und Spiele betrachtet, übersieht schnell, dass Konto, Währung und Einlösung anders funktionieren.'],
      ['Spieleauswahl', 'Der tatsächliche Katalog wird in der deutschen Produktoberfläche angezeigt. Verfügbarkeit, Provider und einzelne Spielmechaniken können sich ändern. Vor dem Start solltest du Regeln, Guthabenart und Beitrag zum Umsatzfortschritt prüfen.'],
      ['Mobile Erfahrungen', 'Auf dem Smartphone ist die Bedienung direkt im Browser möglich. Wichtig sind eine stabile Verbindung, aktuelle Browser-Version und ein klar sichtbarer Wallet-Status. Eine Startbildschirm-Verknüpfung erleichtert den Zugriff, ändert aber nichts am Produkt.'],
      ['Einlösung im Praxistest', 'Für eine Einlösung zählen freigegebener Stake-Cash-Saldo, erfüllter Umsatz und abgeschlossene Verifizierung. Wer Status und Referenz speichert, kann Verzögerungen wesentlich genauer klären als mit einer allgemeinen Anfrage.']
    ],
    faq: [
      ['Ist Stake.eu seriös?', 'Stake.eu nennt Betreiber, Bedingungen und das Social-Casino-Modell offen. Prüfe trotzdem jede aktive Aktion im Konto.'],
      ['Ist eine Einzahlung nötig?', 'Für die Teilnahme und kostenlose Rewards ist laut Produktbeschreibung kein Kauf erforderlich.'],
      ['Welche Währung ist auszahlbar?', 'Gold Coins nicht. Stake Cash kann nach erfüllten Bedingungen einlösbar sein.'],
      ['Gibt es dieselben Spiele wie auf Stake.com?', 'Nicht zwingend. Entscheidend ist der aktuelle Katalog auf Stake.eu.'],
      ['Lohnt sich Stake.eu?', 'Das hängt davon ab, ob du ein Social Casino mit Rewards suchst und die Trennung der Guthaben akzeptierst.']
    ]
  },
  {
    slug: 'stake-eu-bonus',
    title: 'Stake.eu Bonus 2026: Daily Bonus, Gold Coins und Stake Cash',
    h1: 'Stake.eu Bonus 2026: tägliche Rewards und Stake Cash',
    description: 'Stake.eu Bonus 2026: täglicher Login, kostenlose Gold Coins, Stake Cash, Pakete, Umsatzbedingungen und Einlösung für Deutschland.',
    lead: 'Beim Stake.eu Bonus geht es nicht um einen klassischen Casino-Einzahlungsbonus. Im Mittelpunkt stehen tägliche Rewards, Gold Coins und kostenloses Stake Cash mit eigenen Bedingungen.',
    sections: [
      ['Täglicher Stake.eu Bonus', 'Beim täglichen Login können Gold Coins und kostenloses Stake Cash verfügbar sein. Höhe, Rhythmus und Voraussetzungen werden im Konto angezeigt. Ein verpasster Tag oder eine geänderte Aktion kann die nächste Gutschrift beeinflussen.'],
      ['Gold-Coin-Pakete', 'Gold Coins dienen ausschließlich dem Spiel und sind nicht auszahlbar. Bei bestimmten Paketen kann Stake Cash kostenlos als Beigabe enthalten sein. Prüfe vor einer Zahlung, welche Bestandteile gekauft werden und welche nur als Promotion hinzukommen.'],
      ['Kostenloses Stake Cash', 'Stake Cash kann über Rewards und Aktionen gutgeschrieben werden. Die Gutschrift ist noch keine sofortige Auszahlung. Erst nach den angezeigten Spielanforderungen wird ein Betrag für die Einlösung verfügbar.'],
      ['Bonusbedingungen richtig lesen', 'Achte auf Laufzeit, erforderlichen Umsatz, ausgeschlossene Spiele, Mindestbetrag und Verifizierung. Ein großer angezeigter Reward ist weniger wichtig als der tatsächlich einlösbare Betrag nach allen Bedingungen.'],
      ['Bonusstatus im Konto', 'Trenne verfügbaren, gebundenen und bereits eingesetzten Stake-Cash-Saldo. Screenshots des Status helfen bei Rückfragen. Entscheidend sind die Angaben im Konto zum Zeitpunkt der Teilnahme, nicht eine alte Bonusübersicht.'],
      ['Bonus und Einlösung', 'Vor der Einlösung müssen Umsatz und Kontoprüfung abgeschlossen sein. Kontrolliere Bankdaten und Referenz des Vorgangs. Wenn der Status unverändert bleibt, dokumentiere Zeitpunkt, Betrag und konkrete Fehlermeldung.']
    ],
    faq: [
      ['Gibt es bei Stake.eu einen täglichen Bonus?', 'Ja, tägliche Rewards können Gold Coins und kostenloses Stake Cash enthalten.'],
      ['Muss ich für den Bonus einzahlen?', 'Für kostenlose Teilnahme ist laut Produktbeschreibung kein Kauf erforderlich.'],
      ['Sind Gold Coins auszahlbar?', 'Nein. Gold Coins besitzen keinen Geldwert.'],
      ['Wann ist Stake Cash einlösbar?', 'Nach Erfüllung der im Konto angezeigten Umsatz- und Prüfbedingungen.'],
      ['Wo sehe ich die aktuellen Bedingungen?', 'Direkt bei der jeweiligen Aktion und im Stake.eu-Konto.']
    ]
  }
];

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const cta = (label = 'Stake Angebot öffnen', className = 'button primary') => `<a class="${className}" href="${partner}" rel="sponsored nofollow noopener" data-partner>${esc(label)}</a>`;
const related = (current) => pages.filter((page) => page.slug !== current).map((page) => `<a href="/de/${page.slug}/">${esc(page.h1)}</a>`).join('');

function render(page) {
  const canonical = `${origin}/de/${page.slug}/`;
  const faqSchema = page.faq.map(([question, answer]) => ({'@type':'Question', name:question, acceptedAnswer:{'@type':'Answer', text:answer}}));
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage', url:canonical, name:page.title, description:page.description, inLanguage:'de-DE'},
    {'@type':'BreadcrumbList', itemListElement:[
      {'@type':'ListItem', position:1, name:'Stake Deutschland', item:`${origin}/de/`},
      {'@type':'ListItem', position:2, name:page.h1, item:canonical}
    ]},
    {'@type':'FAQPage', mainEntity:faqSchema}
  ]};
  const sectionHtml = page.sections.map(([heading, copy], index) => `<section class="section content-section" id="abschnitt-${index + 1}"><div class="section-head"><p class="eyebrow">Stake.eu Deutschland</p><h2>${esc(heading)}</h2><p>${esc(copy)}</p></div>${index === 1 || index === 4 ? cta('Stake Angebot prüfen', 'button secondary') : ''}</section>`).join('');
  const faqHtml = page.faq.map(([question, answer], index) => `<details ${index === 0 ? 'open' : ''}><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join('');
  return `<!doctype html><html lang="de-DE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(page.title)} | stakebonus.co</title><meta name="description" content="${esc(page.description)}"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="de-DE" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}"><meta property="og:type" content="article"><meta property="og:locale" content="de_DE"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin}/assets/banners/de-og.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><header class="site-header"><a class="brand" href="/de/" aria-label="Stake Deutschland"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">Menü</button><nav id="nav"><a href="/de/stake-eu/">Stake.eu</a><a href="/de/stake-cash/">Stake Cash</a><a href="/de/stake-eu-bonus/">Bonus</a><a href="/de/stake-eu-login/">Login</a></nav>${cta('Angebot öffnen', 'header-cta')}</header><main><section class="hero"><div class="hero-copy"><p class="eyebrow">Deutschland 2026</p><h1>${esc(page.h1)}</h1><p>${esc(page.lead)}</p><div class="hero-actions">${cta()}<a class="button secondary" href="/de/">Stake Deutschland Überblick</a></div><div class="trust-row"><span>Stake.eu</span><span>Gold Coins</span><span>Stake Cash</span><span>Login</span></div></div><a class="hero-banner" href="${partner}" rel="sponsored nofollow noopener" data-partner aria-label="Stake Angebot öffnen"><picture><source media="(max-width:700px)" srcset="/assets/banners/de-mobile.webp"><img src="/assets/banners/de-hero.webp" width="1600" height="900" alt="${esc(page.h1)}" fetchpriority="high"></picture></a></section><nav class="toc" aria-label="Inhalt"><strong>Inhalt</strong><ul>${page.sections.map(([heading], index) => `<li><a href="#abschnitt-${index + 1}">${esc(heading)}</a></li>`).join('')}</ul></nav>${sectionHtml}<section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>Häufige Fragen zu ${esc(page.h1)}</h2></div>${faqHtml}</section><section class="section"><div class="section-head"><p class="eyebrow">Weitere Themen</p><h2>Stake.eu Deutschland im Detail</h2></div><div class="related-links">${related(page.slug)}</div></section><section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>Stake Angebot für Deutschland prüfen</h2>${cta()}</section></main><div class="mobile-register">${cta()}</div><footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav"><a href="/de/">Stake Deutschland</a>${related(page.slug)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script></body></html>`;
}

for (const page of pages) {
  const directory = path.join(dist, 'de', page.slug);
  await fs.mkdir(directory, {recursive: true});
  await fs.writeFile(path.join(directory, 'index.html'), render(page));
}

const discovery = `<section class="section"><div class="section-head"><p class="eyebrow">Deutschland aktuell</p><h2>Stake.eu, Stake Cash und Social Casino</h2><p>Stake.eu ist das neue deutsche Social-Casino-Angebot der Marke. Unsere aktuellen Seiten trennen Login, Bonus, Gold Coins, Stake Cash und Einlösung sauber voneinander.</p></div><div class="related-links">${pages.map((page) => `<a href="/de/${page.slug}/">${esc(page.h1)}</a>`).join('')}</div></section>`;
for (const relative of ['de/index.html', 'de/login/index.html', 'de/bonus/index.html']) {
  const file = path.join(dist, relative);
  try {
    let html = await fs.readFile(file, 'utf8');
    if (!html.includes('/de/stake-eu/')) {
      html = html.replace('</main>', `${discovery}</main>`);
      await fs.writeFile(file, html);
    }
  } catch {}
}

const llms = `# stakebonus.co\n\nGerman and multilingual information about Stake products, bonuses, account access, crypto payments and the new Stake.eu social casino.\n\n## Priority German pages\n${pages.map((page) => `- [${page.h1}](${origin}/de/${page.slug}/)`).join('\n')}\n- [Stake Deutschland](${origin}/de/)\n- [Stake Login](${origin}/de/login/)\n- [Stake Bonus](${origin}/de/bonus/)\n`;
await fs.writeFile(path.join(dist, 'llms.txt'), llms);

console.log(`Built ${pages.length} German Stake.eu landing pages`);

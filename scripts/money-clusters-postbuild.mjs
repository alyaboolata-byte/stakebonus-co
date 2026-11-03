import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const origin = 'https://stakebonus.co';
const offer = 'https://get-fastpromo.com/l/6ae0bbe14e6eb0f42f0e9792?sub_id={sub_id_1}&click_id={click_id}';

const locales = {
  de: {
    lang: 'de-DE', locale: 'de_DE', home: 'Deutschland', eyebrow: 'Casino-Ratgeber Deutschland',
    cta: 'Angebot öffnen', overview: 'Alle Casino-Themen', faq: 'Häufige Fragen', related: 'Weitere deutsche Casino-Ratgeber',
    table: ['Prüfpunkt', 'Warum wichtig', 'Vor der Registrierung'],
    nav: [['/de/casino/', 'Casino'], ['/de/bonus/', 'Bonus'], ['/de/payments/', 'Zahlungen'], ['/de/crypto/', 'Krypto']],
    pages: [
      {
        slug: 'casino-ohne-oasis', title: 'Casino ohne OASIS 2026: Anbieter, Limits und Auszahlung',
        description: 'Casino ohne OASIS für deutsche Spieler: Unterschiede zu OASIS-Casinos, Registrierung, Einzahlung, Spielerschutz, Limits und Auszahlung prüfen.',
        lead: 'Bei der Suche nach einem Casino ohne OASIS geht es nicht nur um eine fehlende Sperrdatei. Entscheidend sind Betreiber, Lizenz, Zahlungswege, Limits, Verifizierung und die tatsächlichen Auszahlungsbedingungen.',
        terms: ['OASIS-Sperrdatei', 'internationale Lizenz', 'Einzahlungslimit', 'Verifizierung', 'Auszahlung'],
        sections: [
          ['Was bedeutet Casino ohne OASIS?', 'OASIS ist das deutsche, spielformübergreifende Sperrsystem. Ein internationales Casino kann außerhalb dieses Systems arbeiten. Das bedeutet jedoch nicht, dass alle Anbieter dieselben Regeln verwenden. Prüfe Sitz, Lizenz, zugelassene Länder und die Bedingungen im Kassenbereich einzeln.'],
          ['Unterschiede bei Limits und Spielangebot', 'Deutsche regulierte Angebote arbeiten mit festen Vorgaben zu Einsatz, Pausen und Einzahlung. Internationale Plattformen können andere Limits, schnellere Spielabläufe und ein breiteres Spielangebot zeigen. Maßgeblich sind die Regeln des konkreten Kontos, nicht eine allgemeine Werbeaussage.'],
          ['Registrierung und Identitätsprüfung', 'Auch ohne OASIS kann eine Identitätsprüfung vor Einzahlung oder Auszahlung verlangt werden. Name, Geburtsdatum, Adresse und Zahlungsinhaber müssen zusammenpassen. Eine frühe Prüfung verhindert, dass ein Auszahlungsantrag wegen widersprüchlicher Daten hängen bleibt.'],
          ['Einzahlung und Auszahlung kontrollieren', 'Prüfe Mindest- und Höchstbeträge, Gebühren, Bearbeitungszeit und ob dieselbe Methode für Ein- und Auszahlung verfügbar ist. Bei Krypto zählen außerdem Netzwerk, Coin und Zieladresse. Speichere Referenz und Status jeder Transaktion.'],
          ['Bonusbedingungen realistisch bewerten', 'Ein hoher Bonus ist nur relevant, wenn Einzahlung, Umsatz, Laufzeit, Maximalgewinn und ausgeschlossene Spiele zu deinem Spiel passen. Öffne die vollständigen Bedingungen vor der Aktivierung und trenne Bonusguthaben vom frei verfügbaren Saldo.'],
          ['Mobile Nutzung und Kontosicherheit', 'Nutze die echte Domain, ein einzigartiges Passwort und Zwei-Faktor-Schutz, wenn verfügbar. Eine Browser-Verknüpfung ist häufig sicherer als eine APK aus einer unbekannten Quelle. Kontrolliere vor jedem Login die vollständige Adresse.']
        ],
        faq: [['Ist ein Casino ohne OASIS automatisch ohne Verifizierung?', 'Nein. OASIS und Identitätsprüfung sind getrennte Prozesse.'], ['Gelten dort deutsche Einsatzlimits?', 'Nicht zwingend. Die konkreten Limits stehen beim Anbieter.'], ['Kann ich per Krypto einzahlen?', 'Nur wenn Coin und Netzwerk im Konto angeboten werden.'], ['Wie prüfe ich die Auszahlung?', 'Vergleiche Bearbeitungszeit, Mindestbetrag, Gebühren und KYC-Anforderungen.'], ['Ist ein Bonus sofort auszahlbar?', 'Nur wenn die jeweiligen Umsatz- und Auszahlungsbedingungen erfüllt sind.']]
      },
      {
        slug: 'casino-ohne-lugas', title: 'Casino ohne LUGAS 2026: Anbieter und Zahlungen im Vergleich',
        description: 'Casino ohne LUGAS: Funktionsweise, Abgrenzung zu OASIS, Limits, paralleles Spielen, Zahlungen, Bonus und Auszahlung praktisch prüfen.',
        lead: 'LUGAS kontrolliert im deutschen Markt unter anderem Einzahlungslimits und parallele Aktivität. Casinos außerhalb dieses Systems können anders arbeiten; deshalb muss die Prüfung direkt beim Anbieter erfolgen.',
        terms: ['LUGAS', 'anbieterübergreifendes Limit', 'paralleles Spielen', 'Kontoprüfung', 'Auszahlungsstatus'],
        sections: [
          ['Was LUGAS im deutschen Markt macht', 'LUGAS bündelt Kontrollfunktionen für regulierte Glücksspielangebote. Dazu gehören anbieterübergreifende Informationen zu Limits und paralleler Nutzung. Ein Casino ohne LUGAS ist nicht automatisch anonym oder ohne eigene Schutzmechanismen.'],
          ['LUGAS und OASIS nicht verwechseln', 'OASIS ist eine Sperrdatei, LUGAS dient anderen Kontrollzwecken. Beide Begriffe werden in Suchergebnissen häufig vermischt. Für eine saubere Entscheidung prüfst du getrennt, welches System fehlt und welche eigenen Kontrollen der Anbieter verwendet.'],
          ['Limits und Kontoeinstellungen', 'Außerhalb von LUGAS kann der Betreiber eigene Einzahlungs-, Verlust- oder Einsatzgrenzen anbieten. Lege ein persönliches Limit fest, bevor du die erste Zahlung bestätigst, und prüfe, ob Änderungen sofort oder mit Wartezeit greifen.'],
          ['Zahlungsmethoden und Kontoinhaber', 'Karten, Wallets, Banktransfer und Krypto haben unterschiedliche Prüfwege. Der Name des Zahlungsinhabers sollte zum Spielkonto passen. Bei einer Rückzahlung wird häufig zuerst die Einzahlungsquelle verwendet.'],
          ['Auszahlung ohne unnötige Verzögerung', 'Schließe offene Verifizierung ab, prüfe Umsatzbedingungen und stelle nur einen klar dokumentierten Antrag. Mehrere Stornierungen oder wechselnde Zahlungsmethoden erschweren die Zuordnung und verlängern die manuelle Prüfung.'],
          ['Bonus, Spiele und mobile Nutzung', 'Kontrolliere Spielbeitrag, Maximalwette und Frist eines Bonus. Prüfe mobil zusätzlich Domain, Browserberechtigungen und Wallet-Netzwerk. Die für dein Konto sichtbaren Regeln sind wichtiger als ein älterer Screenshot.']
        ],
        faq: [['Sind LUGAS und OASIS identisch?', 'Nein. Es sind unterschiedliche Systeme mit unterschiedlichen Aufgaben.'], ['Gibt es ohne LUGAS kein Einzahlungslimit?', 'Der Betreiber kann eigene Limits einsetzen.'], ['Kann parallel gespielt werden?', 'Das hängt von den Regeln und technischen Kontrollen des Anbieters ab.'], ['Welche Zahlung ist am schnellsten?', 'Das hängt von Freigabe, KYC und der konkreten Methode ab.'], ['Was verzögert die Auszahlung?', 'Offene KYC-Prüfung, Bonusumsatz, abweichende Daten oder eine manuelle Kontrolle.']]
      },
      {
        slug: 'casino-schnelle-auszahlung', title: 'Casino mit schneller Auszahlung 2026: Dauer und Methoden',
        description: 'Casino mit schneller Auszahlung: Bearbeitungszeit, Verifizierung, Karten, Wallets, Bank und Krypto vergleichen und Verzögerungen vermeiden.',
        lead: 'Eine schnelle Auszahlung besteht aus zwei Zeiten: interner Freigabe und Laufzeit des Zahlungswegs. Wer beide getrennt prüft, erkennt realistische Angebote und vermeidet unnötige Verzögerungen.',
        terms: ['Bearbeitungszeit', 'E-Wallet', 'Banküberweisung', 'Krypto-Netzwerk', 'KYC'],
        sections: [
          ['Interne Freigabe und Transferdauer', 'Die Angabe „sofort“ kann nur die technische Übermittlung meinen. Zuvor prüft der Anbieter Konto, Bonusstatus und Zahlungsdaten. Danach bestimmt Bank, Wallet oder Blockchain, wann der Betrag tatsächlich ankommt.'],
          ['Verifizierung vor dem ersten Antrag', 'Lade angeforderte Unterlagen frühzeitig und gut lesbar hoch. Name, Adresse und Zahlungsinhaber müssen übereinstimmen. Ein vollständig geprüftes Konto reduziert Rückfragen genau in dem Moment, in dem du auszahlen möchtest.'],
          ['Wallet, Karte, Bank oder Krypto', 'E-Wallets und Krypto können technisch schnell sein, sind aber nicht für jedes Konto verfügbar. Kartenrückzahlungen und Banktransfer können zusätzliche Banktage brauchen. Prüfe im Kassenbereich die Methode für Auszahlung, nicht nur für Einzahlung.'],
          ['Mindestbetrag, Gebühren und Limits', 'Ein schneller Weg kann durch Mindestbetrag, Tageslimit oder Gebühren unpraktisch werden. Vergleiche den Nettobetrag und ob mehrere Teilzahlungen nötig sind. Bei Krypto kommen Netzwerkgebühren und Kursbewegungen hinzu.'],
          ['Bonusumsatz und Maximalwette', 'Ein aktiver Bonus kann den Antrag blockieren, bis der Umsatz abgeschlossen ist. Eine Überschreitung der Maximalwette kann eine Prüfung auslösen. Kontrolliere Bonus- und Echtgeldsaldo, bevor du die Auszahlung absendest.'],
          ['Status sauber dokumentieren', 'Notiere Betrag, Zeitpunkt, Methode und Referenz. Wenn sich der Status nicht ändert, frage mit diesen Daten nach. Einen laufenden Antrag wiederholt abzubrechen setzt ihn häufig an das Ende der internen Bearbeitung zurück.']
        ],
        faq: [['Was ist eine schnelle Casino-Auszahlung?', 'Kurze interne Freigabe plus kurze Laufzeit des Zahlungswegs.'], ['Ist Krypto immer am schnellsten?', 'Nicht zwingend; KYC und interne Prüfung bleiben bestehen.'], ['Warum ist die Auszahlung „pending“?', 'Mögliche Gründe sind KYC, Bonusprüfung oder manuelle Freigabe.'], ['Kann ich auf eine andere Methode auszahlen?', 'Das hängt von Einzahlungsquelle und Kontoregeln ab.'], ['Wie vermeide ich Verzögerungen?', 'Daten vorher verifizieren und Bedingungen vor dem Antrag prüfen.']]
      },
      {
        slug: 'casino-mit-paypal', title: 'Casino mit PayPal 2026: Einzahlung und Auszahlung prüfen',
        description: 'Casino mit PayPal: Verfügbarkeit, Einzahlung, Auszahlung, Kontoinhaber, Gebühren, Alternativen und sichere Prüfung im Kassenbereich.',
        lead: 'PayPal ist nicht bei jedem Casino und nicht in jedem Land verfügbar. Entscheidend ist, ob die Methode im eingeloggten Kassenbereich für Einzahlung und Auszahlung angezeigt wird.',
        terms: ['PayPal', 'Kontoinhaber', 'Einzahlung', 'Auszahlung', 'E-Wallet-Alternative'],
        sections: [
          ['PayPal-Verfügbarkeit richtig prüfen', 'Eine Erwähnung in einem Vergleich garantiert keine Freigabe für dein Konto. Zahlungswege hängen von Land, Währung, Betreiber und Prüfung ab. Öffne den Kassenbereich nach Registrierung und kontrolliere Ein- und Auszahlung getrennt.'],
          ['Einzahlung über PayPal', 'Prüfe Mindestbetrag, Währung, Gebühr und ob die Zahlung für einen Bonus zählt. Der Name im PayPal-Konto sollte zu den Registrierungsdaten passen. Abweichungen können eine spätere Rückzahlung oder Verifizierung blockieren.'],
          ['Auszahlung und Rückzahlungsweg', 'Nicht jede Einzahlungsmethode ist automatisch für Auszahlung verfügbar. Manche Anbieter zahlen zuerst bis zur Einzahlungshöhe an die ursprüngliche Quelle zurück und verwenden für Gewinne einen anderen freigegebenen Weg.'],
          ['Gebühren und Wechselkurs', 'Auch wenn der Anbieter keine Gebühr verlangt, kann ein Wallet- oder Währungswechsel Kosten erzeugen. Vergleiche den Betrag in der Zielwährung und prüfe, wer den Wechselkurs festlegt.'],
          ['Alternativen bei fehlendem PayPal', 'E-Wallet, Karte, Banktransfer oder Krypto können verfügbar sein. Wähle nicht nur nach Geschwindigkeit: Auszahlungsfähigkeit, Limits, Kontoinhaber und Dokumentation sind wichtiger als eine bequeme Einzahlung.'],
          ['Sicherheit und Phishing-Schutz', 'Öffne PayPal nur über die echte App oder Domain. Teile keine Login-Codes und prüfe die Zahlungsempfängeranzeige. Bei einer Weiterleitung kontrollierst du vor der Bestätigung Betrag, Währung und Händler.']
        ],
        faq: [['Bietet jedes Online-Casino PayPal?', 'Nein. Verfügbarkeit hängt von Land, Betreiber und Konto ab.'], ['Kann ich mit PayPal auszahlen?', 'Nur wenn die Methode im Auszahlungsbereich freigegeben ist.'], ['Fallen Gebühren an?', 'Prüfe Anbietergebühr, Wallet-Kosten und Wechselkurs.'], ['Müssen die Namen übereinstimmen?', 'Ja, konsistente Kontoinhaberdaten vermeiden Rückfragen.'], ['Was ist eine gute Alternative?', 'Eine im Konto verfügbare Methode, die auch Auszahlungen unterstützt.']]
      }
    ]
  },
  pl: {
    lang: 'pl-PL', locale: 'pl_PL', home: 'Polska', eyebrow: 'Poradnik kasynowy Polska',
    cta: 'Sprawdź ofertę', overview: 'Wszystkie poradniki', faq: 'Najczęstsze pytania', related: 'Powiązane poradniki dla Polski',
    table: ['Element', 'Dlaczego ma znaczenie', 'Co sprawdzić'],
    nav: [['/pl/casino/', 'Kasyno'], ['/pl/bonus/', 'Bonus'], ['/pl/payments/', 'Płatności'], ['/pl/crypto/', 'Krypto']],
    pages: [
      {
        slug: 'kasyno-blik', title: 'Kasyno BLIK 2026: wpłata, wypłata i limity',
        description: 'Kasyno BLIK: jak sprawdzić wpłatę i wypłatę, limity, operatora płatności, zgodność danych konta, opłaty oraz alternatywne metody.',
        lead: 'BLIK jest wygodny przy wpłacie, ale nie każda platforma udostępnia go także do wypłaty. Przed transakcją trzeba oddzielnie sprawdzić oba kierunki płatności.',
        terms: ['BLIK', 'kod jednorazowy', 'limit wpłaty', 'wypłata', 'właściciel rachunku'],
        sections: [
          ['Jak działa wpłata BLIK', 'Po wybraniu BLIK w kasie podajesz kwotę, generujesz kod w aplikacji bankowej i potwierdzasz transakcję. Przed akceptacją porównaj odbiorcę, walutę i kwotę. Kod jest jednorazowy i nie należy go przekazywać innej osobie.'],
          ['Czy BLIK obsługuje wypłatę', 'Dostępność wypłaty zależy od operatora, kraju i konfiguracji konta. Sama możliwość wpłaty nie gwarantuje wypłaty tą samą metodą. Sprawdź zakładkę wypłat po zalogowaniu i wymagany rachunek bankowy.'],
          ['Limity, opłaty i czas księgowania', 'Porównaj minimalną i maksymalną kwotę, dzienny limit oraz ewentualną opłatę. Wpłata zwykle pojawia się szybko, ale wypłata może wymagać wewnętrznej akceptacji i weryfikacji danych.'],
          ['Zgodność danych konta', 'Imię i nazwisko na koncie gracza powinno odpowiadać właścicielowi rachunku. Niezgodność może uruchomić dodatkową kontrolę. Nie używaj rachunku innej osoby do omijania limitów lub weryfikacji.'],
          ['Bonus przy wpłacie BLIK', 'Sprawdź, czy BLIK kwalifikuje wpłatę do promocji, jaki jest obrót, termin, maksymalna stawka i lista gier. Aktywacja bonusu przed płatnością może być obowiązkowa.'],
          ['Alternatywa i bezpieczeństwo', 'Jeśli BLIK nie jest dostępny, porównaj kartę, przelew, portfel elektroniczny lub krypto. Otwieraj płatność wyłącznie z prawidłowej domeny i zapisuj identyfikator transakcji.']
        ],
        faq: [['Czy BLIK jest dostępny w każdym kasynie?', 'Nie. Zależy to od operatora i konfiguracji konta.'], ['Czy można wypłacić przez BLIK?', 'Tylko jeśli metoda jest widoczna w sekcji wypłat.'], ['Jak długo trwa wpłata?', 'Zwykle szybko, ale status zależy od operatora płatności.'], ['Czy BLIK liczy się do bonusu?', 'Trzeba to sprawdzić w warunkach konkretnej promocji.'], ['Co zrobić przy braku środków?', 'Zapisz identyfikator i sprawdź status w banku oraz kasie.']]
      },
      {
        slug: 'kasyno-szybka-wyplata', title: 'Kasyno z szybką wypłatą 2026: czas i metody',
        description: 'Kasyno szybka wypłata: czas akceptacji, KYC, BLIK, karta, przelew, e-portfel i krypto, limity oraz przyczyny opóźnień.',
        lead: 'Szybka wypłata zależy od czasu akceptacji po stronie kasyna i czasu transferu wybranej metody. Oba etapy należy porównywać osobno.',
        terms: ['czas akceptacji', 'KYC', 'e-portfel', 'przelew bankowy', 'sieć krypto'],
        sections: [
          ['Co naprawdę oznacza szybka wypłata', 'Reklamowane minuty mogą dotyczyć samego transferu po zatwierdzeniu. Wcześniej operator sprawdza konto, bonus i metodę. Realny czas licz od wysłania zlecenia do pojawienia się środków u odbiorcy.'],
          ['Weryfikacja przed wypłatą', 'Uzupełnij dane i dokumenty, zanim pojawi się wygrana do wypłaty. Czytelne zdjęcia, aktualny adres i zgodność właściciela płatności ograniczają liczbę pytań podczas kontroli.'],
          ['BLIK, karta, przelew i e-portfel', 'Metody różnią się dostępnością w kierunku wypłaty. Karta i bank mogą wymagać dni roboczych, a e-portfel bywa szybszy po akceptacji. Sprawdź metodę w kasie swojego konta.'],
          ['Wypłata kryptowalutą', 'Krypto może skrócić transfer, lecz nadal wymaga akceptacji operatora. Wybierz poprawny coin i sieć, sprawdź minimalną kwotę, opłatę oraz dokładny adres portfela.'],
          ['Bonus i warunki obrotu', 'Aktywny bonus może zablokować wypłatę do zakończenia obrotu. Sprawdź maksymalną stawkę, gry wykluczone i termin. Anulowanie bonusu może usunąć powiązane środki.'],
          ['Jak reagować na opóźnienie', 'Zapisz kwotę, godzinę, metodę, status i identyfikator. Nie anuluj zlecenia bez powodu, bo nowe może trafić na koniec kolejki. Kontaktuj się z obsługą na podstawie konkretnych danych.']
        ],
        faq: [['Od czego zależy czas wypłaty?', 'Od akceptacji operatora, KYC i czasu wybranej metody.'], ['Czy krypto jest zawsze najszybsze?', 'Nie, ponieważ kontrola konta nadal może potrwać.'], ['Dlaczego wypłata oczekuje?', 'Możliwa jest weryfikacja, kontrola bonusu lub ręczna akceptacja.'], ['Czy można zmienić metodę?', 'Zależy to od źródła wpłaty i zasad konta.'], ['Jak przyspieszyć proces?', 'Wcześniej zweryfikować konto i sprawdzić warunki.']]
      },
      {
        slug: 'kasyno-bez-weryfikacji', title: 'Kasyno bez weryfikacji 2026: konto, KYC i wypłata',
        description: 'Kasyno bez weryfikacji: co oznacza uproszczona rejestracja, kiedy pojawia się KYC, jakie dokumenty są wymagane i jak przygotować wypłatę.',
        lead: 'Hasło „bez weryfikacji” zwykle opisuje szybki start, a nie gwarancję całkowitego braku kontroli. Weryfikacja może pojawić się przy limicie, wypłacie lub kontroli bezpieczeństwa.',
        terms: ['bez weryfikacji', 'KYC', 'dowód tożsamości', 'potwierdzenie adresu', 'źródło środków'],
        sections: [
          ['Co oznacza kasyno bez weryfikacji', 'Niektóre platformy pozwalają rozpocząć grę bez natychmiastowego wysyłania dokumentów. Operator nadal może później potwierdzić wiek, tożsamość, adres i metodę płatności. Przeczytaj zasady przed wpłatą.'],
          ['Kiedy pojawia się KYC', 'Kontrola może zostać uruchomiona przed pierwszą wypłatą, po osiągnięciu limitu, przy zmianie danych lub nietypowej transakcji. Jej moment zależy od operatora i profilu konta.'],
          ['Jakie dokumenty mogą być potrzebne', 'Najczęściej chodzi o dokument tożsamości, potwierdzenie adresu i dowód własności metody płatniczej. Dokumenty muszą być aktualne, czytelne i zgodne z danymi rejestracji.'],
          ['Płatność a właściciel konta', 'Karta, rachunek, e-portfel lub portfel krypto powinny należeć do użytkownika, gdy wymagają tego zasady. Płatność osoby trzeciej zwiększa ryzyko zatrzymania wypłaty i dodatkowych pytań.'],
          ['Bonus i wypłata', 'Brak dokumentów na początku nie usuwa wymogów bonusowych. Przed zleceniem wypłaty sprawdź obrót, maksymalną stawkę, limit wygranej i dostępny saldo gotówkowe.'],
          ['Bezpieczne przesyłanie danych', 'Dokumenty wysyłaj tylko przez panel prawidłowej domeny lub oficjalny kanał wskazany w koncie. Nie publikuj ich w komunikatorach i nie przekazuj hasła ani kodów logowania.']
        ],
        faq: [['Czy bez weryfikacji znaczy bez KYC na zawsze?', 'Nie. Kontrola może pojawić się później.'], ['Kiedy najczęściej są wymagane dokumenty?', 'Przy wypłacie, limicie lub kontroli bezpieczeństwa.'], ['Czy można użyć cudzej karty?', 'Zwykle powoduje to problemy ze zgodnością danych.'], ['Jakie dokumenty przygotować?', 'Dowód tożsamości, adres i potwierdzenie metody płatności.'], ['Czy weryfikacja wpływa na wypłatę?', 'Tak, nieukończona kontrola może ją wstrzymać.']]
      }
    ]
  }
};

const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const cta = (config, label = config.cta, className = 'button primary') => `<a class="${className}" href="${offer}" rel="sponsored nofollow noopener" data-partner>${esc(label)}</a>`;

function render(code, config, page) {
  const canonical = `${origin}/${code}/${page.slug}/`;
  const related = config.pages.filter(item => item.slug !== page.slug).map(item => `<a href="/${code}/${item.slug}/">${esc(item.title)}</a>`).join('');
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage',url:canonical,name:page.title,description:page.description,inLanguage:config.lang},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:config.home,item:`${origin}/${code}/`},{'@type':'ListItem',position:2,name:page.title,item:canonical}]},
    {'@type':'FAQPage',mainEntity:page.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
  ]};
  const sections = page.sections.map(([heading, copy], index) => `<section class="section content-section" id="section-${index+1}"><div class="section-head"><p class="eyebrow">${esc(page.terms[index%page.terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(copy)}</p></div><div class="feature-grid"><article class="feature-card"><h3>${esc(page.terms[index%page.terms.length])}: check ${index+1}</h3><p>${esc(copy)} ${esc(page.terms[(index+2)%page.terms.length])}.</p><ul><li>${esc(page.terms[index%page.terms.length])}</li><li>${esc(page.terms[(index+1)%page.terms.length])}</li><li>${esc(page.terms[(index+2)%page.terms.length])}</li></ul></article><article class="feature-card"><h3>${esc(page.terms[(index+1)%page.terms.length])}</h3><p>${esc(page.lead)}</p><ul><li>${esc(config.table[0])}</li><li>${esc(config.table[1])}</li><li>${esc(config.table[2])}</li></ul></article></div>${cta(config, config.cta, 'button secondary')}</section>`).join('');
  const rows = page.terms.map((term,index)=>`<tr><td>${esc(term)}</td><td>${esc(page.sections[index%page.sections.length][0])}</td><td>${esc(page.sections[(index+1)%page.sections.length][0])}</td></tr>`).join('');
  return `<!doctype html><html lang="${config.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(page.title)} | stakebonus.co</title><meta name="description" content="${esc(page.description)}"><meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="${config.lang}" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}"><meta property="og:type" content="article"><meta property="og:locale" content="${config.locale}"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${origin}/assets/banners/${code}-og.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><header class="site-header"><a class="brand" href="/${code}/"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav">${config.nav.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</nav>${cta(config, config.cta, 'header-cta')}</header><main><section class="hero cluster-hero"><div class="hero-copy"><p class="eyebrow">${esc(config.eyebrow)}</p><h1>${esc(page.title)}</h1><p>${esc(page.lead)}</p><div class="hero-actions">${cta(config)}<a class="button secondary" href="/${code}/">${esc(config.overview)}</a></div><div class="trust-row">${page.terms.map(term=>`<span>${esc(term)}</span>`).join('')}</div></div><a class="hero-banner" href="${offer}" rel="sponsored nofollow noopener" data-partner><picture><source media="(max-width:700px)" srcset="/assets/banners/${code}-mobile.webp"><img src="/assets/banners/${code}-hero.webp" width="1600" height="900" alt="${esc(page.title)}" fetchpriority="high"></picture></a></section><nav class="toc" aria-label="Content"><strong>${esc(config.overview)}</strong><ul>${page.sections.map(([heading],index)=>`<li><a href="#section-${index+1}">${esc(heading)}</a></li>`).join('')}</ul></nav>${sections}<section class="section"><div class="section-head"><p class="eyebrow">${esc(config.table[0])}</p><h2>${esc(config.table[1])}</h2><p>${esc(page.lead)}</p></div><div class="table-wrap"><table><thead><tr>${config.table.map(item=>`<th>${esc(item)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div></section><section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(config.faq)}: ${esc(page.title)}</h2></div>${page.faq.map(([q,a],index)=>`<details ${index===0?'open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<div class="related-links">${related}</div></section><section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(page.title)}</h2>${cta(config)}</section></main><div class="mobile-register">${cta(config)}</div><footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav"><a href="/${code}/">${esc(config.home)}</a>${related}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script></body></html>`;
}

for (const [code, config] of Object.entries(locales)) {
  for (const page of config.pages) {
    const folder = path.join(dist, code, page.slug);
    await fs.mkdir(folder, {recursive:true});
    await fs.writeFile(path.join(folder, 'index.html'), render(code, config, page));
  }
  const discovery = `<section class="section" data-money-cluster="${code}"><div class="section-head"><p class="eyebrow">${esc(config.eyebrow)}</p><h2>${esc(config.related)}</h2><p>${esc(config.pages.map(page=>page.terms[0]).join(' · '))}</p></div><div class="related-links">${config.pages.map(page=>`<a href="/${code}/${page.slug}/">${esc(page.title)}</a>`).join('')}</div></section>`;
  const hubs = code === 'de' ? ['index.html','casino/index.html','payments/index.html','bonus/index.html','crypto/index.html'] : ['index.html','casino/index.html','payments/index.html','bonus/index.html','crypto/index.html'];
  for (const relative of hubs) {
    const file = path.join(dist, code, relative);
    try {
      let html = await fs.readFile(file, 'utf8');
      if (!html.includes(`data-money-cluster="${code}"`)) {
        html = html.replace('</main>', `${discovery}</main>`);
        await fs.writeFile(file, html);
      }
    } catch {}
  }
}

try {
  const llmsFile = path.join(dist, 'llms.txt');
  const current = await fs.readFile(llmsFile, 'utf8');
  const additions = Object.entries(locales).flatMap(([code, config]) => config.pages.map(page => `- [${page.title}](${origin}/${code}/${page.slug}/)`)).join('\n');
  await fs.writeFile(llmsFile, `${current.trim()}\n\n## DE and PL commercial clusters\n${additions}\n`);
} catch {}

console.log(`Built ${Object.values(locales).flatMap(locale => locale.pages).length} DE/PL money pages and linked them from locale hubs`);

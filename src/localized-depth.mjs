const keys = ['offerTerms','firstDeposit','wallet','network','confirmations','fee','slots','tableGames','rtp','volatility','limits','demo','roulette','blackjack','baccarat','password','twoFactor','verification','rewards','liveBetting','fairness','account'];

const raw = {
  en:['offer terms','first crypto deposit','wallet address','blockchain network','network confirmations','network fee','online slots','table games','return to player','game volatility','bet limits','demo mode','live roulette','live blackjack','live baccarat','unique password','two-factor authentication','identity verification','VIP rewards','live betting','provably fair verification','player account'],
  ru:['условия предложения','первый криптодепозит','адрес кошелька','сеть блокчейна','подтверждения сети','комиссия сети','онлайн-слоты','настольные игры','возврат игроку RTP','волатильность игры','лимиты ставок','деморежим','живая рулетка','живой блэкджек','живая баккара','уникальный пароль','двухфакторная аутентификация','проверка личности','VIP-награды','ставки в реальном времени','проверка честности игры','аккаунт игрока'],
  pl:['warunki oferty','pierwszy depozyt krypto','adres portfela','sieć blockchain','potwierdzenia sieci','opłata sieciowa','automaty online','gry stołowe','zwrot dla gracza RTP','zmienność gry','limity stawek','tryb demonstracyjny','ruletka na żywo','blackjack na żywo','baccarat na żywo','unikalne hasło','uwierzytelnianie dwuskładnikowe','weryfikacja tożsamości','nagrody VIP','zakłady na żywo','weryfikacja uczciwości gry','konto gracza'],
  pt:['termos da oferta','primeiro depósito cripto','endereço da carteira','rede blockchain','confirmações da rede','taxa de rede','slots online','jogos de mesa','retorno ao jogador RTP','volatilidade do jogo','limites de aposta','modo de demonstração','roleta ao vivo','blackjack ao vivo','bacará ao vivo','senha exclusiva','autenticação de dois fatores','verificação de identidade','recompensas VIP','apostas ao vivo','verificação de jogo justo','conta do jogador'],
  uk:['умови пропозиції','перший криптодепозит','адреса гаманця','мережа блокчейна','підтвердження мережі','комісія мережі','онлайн-слоти','настільні ігри','повернення гравцеві RTP','волатильність гри','ліміти ставок','деморежим','жива рулетка','живий блекджек','жива баккара','унікальний пароль','двофакторна автентифікація','перевірка особи','VIP-винагороди','ставки наживо','перевірка чесності гри','акаунт гравця'],
  hi:['ऑफर की शर्तें','पहली क्रिप्टो जमा','वॉलेट पता','ब्लॉकचेन नेटवर्क','नेटवर्क पुष्टियाँ','नेटवर्क शुल्क','ऑनलाइन स्लॉट','टेबल गेम','प्लेयर रिटर्न RTP','गेम अस्थिरता','बेट सीमा','डेमो मोड','लाइव रूलेट','लाइव ब्लैकजैक','लाइव बैकारेट','अलग पासवर्ड','दो-चरणीय प्रमाणीकरण','पहचान सत्यापन','VIP रिवार्ड','लाइव बेटिंग','निष्पक्षता सत्यापन','प्लेयर खाता'],
  uz:['taklif shartlari','birinchi kripto depozit','hamyon manzili','blokcheyn tarmog‘i','tarmoq tasdiqlari','tarmoq komissiyasi','onlayn slotlar','stol o‘yinlari','o‘yinchiga qaytish RTP','o‘yin o‘zgaruvchanligi','tikish limitlari','demo rejimi','jonli ruletka','jonli blackjack','jonli baccarat','noyob parol','ikki bosqichli tasdiqlash','shaxsni tasdiqlash','VIP mukofotlari','jonli tikish','halollikni tekshirish','o‘yinchi akkaunti'],
  kk:['ұсыныс шарттары','алғашқы криптодепозит','әмиян мекенжайы','блокчейн желісі','желі растаулары','желі комиссиясы','онлайн слоттар','үстел ойындары','ойыншыға қайтарым RTP','ойын құбылмалылығы','бәс лимиттері','деморежим','тікелей рулетка','тікелей блэкджек','тікелей баккара','бірегей құпиясөз','екі факторлы растау','жеке басты тексеру','VIP сыйақылары','тікелей бәс','әділдікті тексеру','ойыншы аккаунты'],
  tg:['шартҳои пешниҳод','аввалин криптодепозит','суроғаи ҳамён','шабакаи блокчейн','тасдиқи шабака','ҳаққи шабака','слотҳои онлайн','бозиҳои рӯимизӣ','бозгашт ба бозигар RTP','тағйирпазирии бозӣ','маҳдудияти шарт','ҳолати намоишӣ','рулеткаи зинда','блэкджеки зинда','баккараи зинда','рамзи нодир','тасдиқи дуомила','тасдиқи шахсият','мукофотҳои VIP','шартгузории зинда','санҷиши одилонагӣ','ҳисоби бозигар'],
  de:['Angebotsbedingungen','erste Krypto-Einzahlung','Wallet-Adresse','Blockchain-Netzwerk','Netzwerkbestätigungen','Netzwerkgebühr','Online-Slots','Tischspiele','Spielertrag RTP','Spielvolatilität','Einsatzlimits','Demomodus','Live Roulette','Live Blackjack','Live Baccarat','individuelles Passwort','Zwei-Faktor-Authentifizierung','Identitätsprüfung','VIP-Belohnungen','Live-Wetten','Fairness-Prüfung','Spielerkonto'],
  it:['condizioni dell’offerta','primo deposito crypto','indirizzo del portafoglio','rete blockchain','conferme di rete','commissione di rete','slot online','giochi da tavolo','ritorno al giocatore RTP','volatilità del gioco','limiti di puntata','modalità demo','roulette live','blackjack live','baccarat live','password univoca','autenticazione a due fattori','verifica dell’identità','ricompense VIP','scommesse live','verifica del gioco equo','conto giocatore'],
  es:['condiciones de la oferta','primer depósito cripto','dirección de la cartera','red blockchain','confirmaciones de red','comisión de red','tragamonedas online','juegos de mesa','retorno al jugador RTP','volatilidad del juego','límites de apuesta','modo de demostración','ruleta en vivo','blackjack en vivo','bacará en vivo','contraseña exclusiva','autenticación de dos factores','verificación de identidad','recompensas VIP','apuestas en vivo','verificación de juego justo','cuenta del jugador'],
  tr:['teklif koşulları','ilk kripto yatırımı','cüzdan adresi','blokzincir ağı','ağ onayları','ağ ücreti','çevrimiçi slotlar','masa oyunları','oyuncuya dönüş RTP','oyun volatilitesi','bahis limitleri','demo modu','canlı rulet','canlı blackjack','canlı bakara','benzersiz şifre','iki faktörlü doğrulama','kimlik doğrulaması','VIP ödülleri','canlı bahis','adil oyun doğrulaması','oyuncu hesabı'],
  az:['təklif şərtləri','ilk kripto depozit','pul kisəsi ünvanı','blokçeyn şəbəkəsi','şəbəkə təsdiqləri','şəbəkə komissiyası','onlayn slotlar','stol oyunları','oyunçuya qaytarma RTP','oyun dəyişkənliyi','mərc limitləri','demo rejimi','canlı rulet','canlı blackjack','canlı baccarat','unikal şifrə','iki mərhələli doğrulama','şəxsiyyət yoxlaması','VIP mükafatları','canlı mərclər','ədalətli oyun yoxlaması','oyunçu hesabı'],
  hy:['առաջարկի պայմաններ','առաջին կրիպտոավանդ','դրամապանակի հասցե','բլոկչեյն ցանց','ցանցի հաստատումներ','ցանցային վճար','առցանց սլոթեր','սեղանի խաղեր','վերադարձ խաղացողին RTP','խաղի տատանողականություն','խաղադրույքի սահմանաչափեր','դեմո ռեժիմ','կենդանի ռուլետկա','կենդանի բլեքջեք','կենդանի բակարա','եզակի գաղտնաբառ','երկփուլ հաստատում','ինքնության ստուգում','VIP պարգևներ','կենդանի խաղադրույքներ','արդարության ստուգում','խաղացողի հաշիվ'],
  'ro-md':['condițiile ofertei','prima depunere cripto','adresa portofelului','rețeaua blockchain','confirmări de rețea','taxă de rețea','sloturi online','jocuri de masă','retur la jucător RTP','volatilitatea jocului','limite de pariere','mod demonstrativ','ruletă live','blackjack live','baccarat live','parolă unică','autentificare în doi pași','verificarea identității','recompense VIP','pariuri live','verificarea corectitudinii','contul jucătorului'],
  fr:['conditions de l’offre','premier dépôt crypto','adresse du portefeuille','réseau blockchain','confirmations réseau','frais de réseau','machines à sous en ligne','jeux de table','retour au joueur RTP','volatilité du jeu','limites de mise','mode démo','roulette en direct','blackjack en direct','baccarat en direct','mot de passe unique','authentification à deux facteurs','vérification d’identité','récompenses VIP','paris en direct','vérification de l’équité','compte joueur']
};

const vocab = Object.fromEntries(Object.entries(raw).map(([code,values])=>[code,Object.fromEntries(keys.map((key,index)=>[key,values[index]]))]));

export function termsFor(code, key, language, ui){
  const v=vocab[code]||vocab.en;
  const terms={
    home:[language.titles[0],ui[3],ui[4],ui[5],ui[7],ui[8],ui[9],ui[10],ui[11],ui[12],ui[13],ui[14]],
    bonus:[language.titles[1],language.banner,v.firstDeposit,v.offerTerms,ui[7],v.rewards,v.limits,v.verification,v.account],
    crypto:[language.titles[2],v.wallet,v.network,v.confirmations,v.fee,ui[8],'Bitcoin','Ethereum','USDT'],
    casino:[language.titles[3],v.slots,v.tableGames,ui[5],ui[6],v.rtp,v.volatility,v.limits,v.demo],
    originals:[language.titles[4],'Crash','Mines','Dice','Limbo','Plinko','Keno',v.fairness,v.limits],
    live:[language.titles[5],v.roulette,v.blackjack,v.baccarat,ui[5],ui[6],v.limits,v.demo,ui[13]],
    registration:[language.titles[6],v.account,v.password,v.twoFactor,v.verification,ui[13],ui[14],v.offerTerms,v.firstDeposit],
    login:[language.titles[7],v.password,v.twoFactor,v.account,ui[13],v.verification,ui[14],v.wallet,v.network],
    app:[language.titles[8],ui[12],ui[12],v.account,v.wallet,ui[13],v.password,v.twoFactor,v.confirmations],
    vip:[language.titles[9],ui[11],v.rewards,'Bronze','Silver','Gold','Platinum',v.account,v.offerTerms],
    sports:[language.titles[10],ui[10],v.liveBetting,'Football','Basketball','Tennis','Esports',v.limits,v.account],
    payments:[language.titles[11],v.firstDeposit,v.wallet,v.network,v.confirmations,v.fee,v.limits,v.verification,ui[13]],
    faq:[language.titles[12],ui[15],v.offerTerms,v.account,v.wallet,v.network,v.fairness,v.rewards,ui[14]]
  };
  return terms[key]||terms.home;
}

export function sectionHeadingsFor(code,key,title,language,ui){
  const terms=termsFor(code,key,language,ui);
  return [title,...terms.slice(1,8)];
}

export function compactTableHeadings(ui, count=3){
  return [ui[20],ui[21],ui[22],ui[23]].slice(0,count);
}

const faqPatterns={
  en:['How does {term} work?','What should be checked for {term}?','Where can I find details about {term}?'],
  ru:['Как работает {term}?','Что нужно проверить для {term}?','Где найти подробности о {term}?'],
  pl:['Jak działa {term}?','Co należy sprawdzić przy {term}?','Gdzie znaleźć szczegóły dotyczące {term}?'],
  pt:['Como funciona {term}?','O que deve ser verificado em {term}?','Onde encontrar detalhes sobre {term}?'],
  uk:['Як працює {term}?','Що потрібно перевірити для {term}?','Де знайти подробиці про {term}?'],
  hi:['{term} कैसे काम करता है?','{term} के लिए क्या जाँचना चाहिए?','{term} की जानकारी कहाँ मिलेगी?'],
  uz:['{term} qanday ishlaydi?','{term} uchun nimalarni tekshirish kerak?','{term} haqida batafsil ma’lumot qayerda?'],
  kk:['{term} қалай жұмыс істейді?','{term} үшін нені тексеру керек?','{term} туралы толық ақпаратты қайдан табуға болады?'],
  tg:['{term} чӣ гуна кор мекунад?','Барои {term} чиро бояд санҷид?','Тафсилоти {term}-ро аз куҷо ёфтан мумкин?'],
  de:['Wie funktioniert {term}?','Was ist bei {term} zu prüfen?','Wo finde ich Details zu {term}?'],
  it:['Come funziona {term}?','Cosa bisogna controllare per {term}?','Dove trovare i dettagli su {term}?'],
  es:['¿Cómo funciona {term}?','¿Qué se debe comprobar en {term}?','¿Dónde se encuentran los detalles de {term}?'],
  tr:['{term} nasıl çalışır?','{term} için neler kontrol edilmelidir?','{term} ayrıntıları nerede bulunur?'],
  az:['{term} necə işləyir?','{term} üçün nələr yoxlanmalıdır?','{term} təfərrüatlarını harada tapmaq olar?'],
  hy:['Ինչպե՞ս է գործում {term}։','Ի՞նչ ստուգել {term}-ի համար։','Որտե՞ղ գտնել {term}-ի մանրամասները։'],
  'ro-md':['Cum funcționează {term}?','Ce trebuie verificat pentru {term}?','Unde găsești detalii despre {term}?'],
  fr:['Comment fonctionne {term} ?','Que faut-il vérifier pour {term} ?','Où trouver les détails sur {term} ?']
};

export function faqQuestion(code,term,index){
  return (faqPatterns[code]||faqPatterns.en)[index%3].replace('{term}',term);
}

const prosePatterns={
  en:['{section} covers {a}, {b} and {c}.','The practical checks are {d}, {e} and {f}.','Compare the current information shown for the account, selected market and transaction before confirming any action.'],
  ru:['Раздел «{section}» раскрывает {a}, {b} и {c}.','Практически важно проверить {d}, {e} и {f}.','Перед подтверждением любого действия сопоставьте актуальные данные аккаунта, выбранного раздела и операции.'],
  pl:['Sekcja „{section}” obejmuje {a}, {b} oraz {c}.','W praktyce należy sprawdzić {d}, {e} i {f}.','Przed zatwierdzeniem działania porównaj aktualne dane konta, wybranej sekcji i operacji.'],
  pt:['A secção “{section}” abrange {a}, {b} e {c}.','Na prática, verifique {d}, {e} e {f}.','Antes de confirmar uma ação, compare os dados atuais da conta, da secção escolhida e da operação.'],
  uk:['Розділ «{section}» охоплює {a}, {b} і {c}.','На практиці потрібно перевірити {d}, {e} та {f}.','Перед підтвердженням дії зіставте актуальні дані акаунта, вибраного розділу й операції.'],
  hi:['“{section}” अनुभाग में {a}, {b} और {c} शामिल हैं।','व्यवहार में {d}, {e} और {f} की जाँच करें।','किसी कार्रवाई की पुष्टि से पहले खाते, चुने गए अनुभाग और लेनदेन की मौजूदा जानकारी मिलाएँ।'],
  uz:['“{section}” bo‘limi {a}, {b} va {c} mavzularini qamrab oladi.','Amalda {d}, {e} va {f} ni tekshirish kerak.','Harakatni tasdiqlashdan oldin akkaunt, tanlangan bo‘lim va operatsiya ma’lumotlarini solishtiring.'],
  kk:['«{section}» бөлімі {a}, {b} және {c} тақырыптарын қамтиды.','Іс жүзінде {d}, {e} және {f} тексеріледі.','Әрекетті растау алдында аккаунттың, таңдалған бөлімнің және операцияның өзекті деректерін салыстырыңыз.'],
  tg:['Бахши «{section}» мавзӯъҳои {a}, {b} ва {c}-ро фаро мегирад.','Дар амал {d}, {e} ва {f}-ро санҷидан лозим аст.','Пеш аз тасдиқи амал маълумоти ҷории ҳисоб, бахши интихобшуда ва амалиётро муқоиса кунед.'],
  de:['Der Bereich „{section}“ behandelt {a}, {b} und {c}.','Praktisch zu prüfen sind {d}, {e} und {f}.','Vergleiche vor jeder Bestätigung die aktuellen Konto-, Bereichs- und Transaktionsdaten.'],
  it:['La sezione “{section}” tratta {a}, {b} e {c}.','In pratica occorre verificare {d}, {e} e {f}.','Prima di confermare un’azione, confronta i dati aggiornati del conto, della sezione scelta e dell’operazione.'],
  es:['La sección «{section}» cubre {a}, {b} y {c}.','En la práctica conviene comprobar {d}, {e} y {f}.','Antes de confirmar una acción, compara los datos actuales de la cuenta, la sección elegida y la operación.'],
  tr:['“{section}” bölümü {a}, {b} ve {c} konularını kapsar.','Uygulamada {d}, {e} ve {f} kontrol edilmelidir.','Herhangi bir işlemi onaylamadan önce hesap, seçilen bölüm ve işlem bilgilerini karşılaştırın.'],
  az:['“{section}” bölməsi {a}, {b} və {c} mövzularını əhatə edir.','Praktik olaraq {d}, {e} və {f} yoxlanmalıdır.','Əməliyyatı təsdiqləməzdən əvvəl hesabın, seçilmiş bölmənin və əməliyyatın aktual məlumatlarını müqayisə edin.'],
  hy:['«{section}» բաժինը ներառում է {a}, {b} և {c} թեմաները։','Գործնականում ստուգեք {d}, {e} և {f}։','Ցանկացած գործողություն հաստատելուց առաջ համեմատեք հաշվի, ընտրված բաժնի և գործարքի արդիական տվյալները։'],
  'ro-md':['Secțiunea „{section}” acoperă {a}, {b} și {c}.','În practică trebuie verificate {d}, {e} și {f}.','Înainte de confirmare, compară datele actuale ale contului, secțiunii alese și operațiunii.'],
  fr:['La rubrique « {section} » couvre {a}, {b} et {c}.','En pratique, vérifiez {d}, {e} et {f}.','Avant toute confirmation, comparez les données actuelles du compte, de la rubrique choisie et de l’opération.']
};

export function sectionCopy(code,section,terms,offset=0){
  const values={section,a:terms[offset%terms.length],b:terms[(offset+1)%terms.length],c:terms[(offset+2)%terms.length],d:terms[(offset+3)%terms.length],e:terms[(offset+4)%terms.length],f:terms[(offset+5)%terms.length]};
  return (prosePatterns[code]||prosePatterns.en).map(sentence=>sentence.replace(/\{(section|[a-f])\}/g,(_,key)=>values[key])).join(' ');
}

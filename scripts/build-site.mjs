import fs from 'node:fs/promises';
import path from 'node:path';
import { site, languages, localizedFacts } from '../src/site-data.mjs';
import { casinoGames, originals, providers, cryptoAssets, sports, betTypes, vipLevels, pageBlueprints, deepUi } from '../src/content-model.mjs';
import { termsFor, sectionHeadingsFor, compactTableHeadings, faqQuestion, sectionCopy } from '../src/localized-depth.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pageMap = Object.fromEntries(site.pages.map((p,i)=>[p[0],{slug:p[1],index:i}]));

const intentTerms = {
  home:['Stake Casino','crypto casino','casino bonus','Stake Originals','live casino','sportsbook','VIP Club','Bitcoin','mobile access'],
  bonus:['welcome offer','first crypto deposit','wagering requirement','eligible games','maximum conversion','bonus balance','expiry','terms'],
  crypto:['Bitcoin','Ethereum','USDT','Solana','Dogecoin','deposit network','wallet address','blockchain confirmations','withdrawal fee'],
  casino:['casino lobby','slots','table games','game providers','RTP','volatility','bet limits','demo mode','responsible play'],
  originals:['Crash','Mines','Dice','Limbo','Plinko','Keno','provably fair','client seed','server seed'],
  live:['live roulette','live blackjack','baccarat','game shows','real dealers','table limits','stream quality','side bets','live promotions'],
  registration:['create account','email verification','date of birth','country availability','password','two-factor authentication','KYC','responsible gaming'],
  login:['secure login','two-factor code','password reset','session security','phishing protection','account recovery','official address','support'],
  app:['mobile website','Android','iOS','home-screen shortcut','notifications','biometric protection','mobile cashier','connection security'],
  vip:['VIP Club','bronze','silver','gold','platinum','rakeback','weekly bonus','monthly bonus','host'],
  sports:['sportsbook','live betting','football','basketball','tennis','esports','odds','bet slip','settlement rules'],
  payments:['crypto deposit','withdrawal','minimum amount','network fee','wallet address','confirmation time','transaction ID','security review','limits'],
  faq:['bonus terms','account access','supported crypto','game fairness','withdrawals','verification','mobile access','VIP rewards','support']
};

const localizedFrames = {
  ru:['Что важно знать о','Страница отвечает на отдельный поисковый запрос и раскрывает','Перед использованием проверьте','Ключевые параметры','Практическая проверка','Связанные разделы'],
  pl:['Co warto wiedzieć o','Ta strona odpowiada na osobną intencję wyszukiwania i wyjaśnia','Przed użyciem sprawdź','Kluczowe parametry','Kontrola praktyczna','Powiązane sekcje'],
  en:['What to know about','This page answers a distinct search intent and explains','Check before using','Key parameters','Practical check','Related sections'],
  pt:['O que saber sobre','Esta página responde a uma intenção de pesquisa específica e explica','Verifique antes de usar','Parâmetros principais','Verificação prática','Secções relacionadas'],
  uk:['Що варто знати про','Сторінка відповідає на окремий пошуковий намір і пояснює','Перед використанням перевірте','Ключові параметри','Практична перевірка','Пов’язані розділи'],
  hi:['इसके बारे में क्या जानें','यह पेज अलग खोज उद्देश्य का उत्तर देता है और समझाता है','उपयोग से पहले जाँचें','मुख्य मानदंड','व्यावहारिक जाँच','संबंधित अनुभाग'],
  uz:['Nimani bilish kerak','Bu sahifa alohida qidiruv maqsadiga javob beradi va tushuntiradi','Foydalanishdan oldin tekshiring','Asosiy parametrlar','Amaliy tekshiruv','Bog‘liq bo‘limlar'],
  kk:['Нені білу керек','Бұл бет жеке іздеу мақсатына жауап береді және түсіндіреді','Пайдаланар алдында тексеріңіз','Негізгі параметрлер','Практикалық тексеру','Байланысты бөлімдер'],
  tg:['Чиро бояд донист','Ин саҳифа ба нияти алоҳидаи ҷустуҷӯ ҷавоб медиҳад ва шарҳ медиҳад','Пеш аз истифода санҷед','Параметрҳои асосӣ','Санҷиши амалӣ','Бахшҳои вобаста'],
  de:['Wissenswertes zu','Diese Seite beantwortet eine eigene Suchintention und erklärt','Vor der Nutzung prüfen','Wichtige Parameter','Praktische Prüfung','Verwandte Bereiche'],
  it:['Cosa sapere su','Questa pagina risponde a un intento di ricerca specifico e spiega','Controlla prima dell’uso','Parametri principali','Verifica pratica','Sezioni correlate'],
  es:['Qué saber sobre','Esta página responde a una intención de búsqueda concreta y explica','Comprueba antes de usar','Parámetros clave','Comprobación práctica','Secciones relacionadas'],
  tr:['Hakkında bilinmesi gerekenler','Bu sayfa ayrı bir arama amacını yanıtlar ve açıklar','Kullanmadan önce kontrol edin','Temel parametreler','Pratik kontrol','İlgili bölümler'],
  az:['Haqqında bilinməli olanlar','Bu səhifə ayrıca axtarış niyyətinə cavab verir və izah edir','İstifadədən əvvəl yoxlayın','Əsas parametrlər','Praktik yoxlama','Əlaqəli bölmələr'],
  hy:['Ինչ իմանալ','Այս էջը պատասխանում է առանձին որոնման նպատակին և բացատրում է','Օգտագործելուց առաջ ստուգեք','Հիմնական պարամետրեր','Գործնական ստուգում','Կապակցված բաժիններ'],
  'ro-md':['Ce trebuie să știi despre','Această pagină răspunde unei intenții de căutare distincte și explică','Verifică înainte de utilizare','Parametri principali','Verificare practică','Secțiuni asociate'],
  fr:['À savoir sur','Cette page répond à une intention de recherche distincte et explique','À vérifier avant utilisation','Paramètres clés','Vérification pratique','Rubriques associées']
};

const faqText = {
  ru:['Как работает бонус 500%?','Какие криптовалюты можно использовать?','Где проверить условия и лимиты?'], pl:['Jak działa bonus 500%?','Których kryptowalut można użyć?','Gdzie sprawdzić warunki i limity?'], en:['How does the 500% bonus work?','Which cryptocurrencies can be used?','Where can I check terms and limits?'], pt:['Como funciona o bônus de 500%?','Quais criptomoedas podem ser usadas?','Onde verificar condições e limites?'], uk:['Як працює бонус 500%?','Які криптовалюти можна використовувати?','Де перевірити умови та ліміти?'], hi:['500% बोनस कैसे काम करता है?','कौन-सी क्रिप्टोकरेंसी इस्तेमाल की जा सकती हैं?','नियम और सीमाएं कहां देखें?'], uz:['500% bonus qanday ishlaydi?','Qaysi kriptovalyutalardan foydalanish mumkin?','Shartlar va limitlar qayerda tekshiriladi?'], kk:['500% бонус қалай жұмыс істейді?','Қандай криптовалюталарды қолдануға болады?','Шарттар мен лимиттерді қайдан көруге болады?'], tg:['Бонуси 500% чӣ гуна кор мекунад?','Кадом криптовалютаро истифода бурдан мумкин аст?','Шартҳо ва маҳдудиятҳоро дар куҷо дидан мумкин?'], de:['Wie funktioniert der 500-%-Bonus?','Welche Kryptowährungen können genutzt werden?','Wo stehen Bedingungen und Limits?'], it:['Come funziona il bonus del 500%?','Quali criptovalute si possono usare?','Dove si verificano condizioni e limiti?'], es:['¿Cómo funciona el bono del 500%?','¿Qué criptomonedas se pueden usar?','¿Dónde se consultan condiciones y límites?'], tr:['%500 bonus nasıl çalışır?','Hangi kripto paralar kullanılabilir?','Koşullar ve limitler nerede kontrol edilir?'], az:['500% bonus necə işləyir?','Hansı kriptovalyutalardan istifadə etmək olar?','Şərtlər və limitlər harada yoxlanılır?'], hy:['Ինչպե՞ս է գործում 500% բոնուսը։','Ո՞ր կրիպտոարժույթները կարելի է օգտագործել։','Որտե՞ղ ստուգել պայմաններն ու սահմանաչափերը։'], 'ro-md':['Cum funcționează bonusul de 500%?','Ce criptomonede pot fi folosite?','Unde se verifică termenii și limitele?'], fr:['Comment fonctionne le bonus de 500 % ?','Quelles cryptomonnaies peuvent être utilisées ?','Où vérifier les conditions et les limites ?']
};

const ruGameVoice={
  'Sweet Bonanza':['каскадное поле без фиксированных линий: восемь одинаковых символов в любой части экрана дают расчёт, после чего выпавшие комбинации исчезают','цветные множители работают только вместе с выигрышным каскадом, а бесплатные вращения меняют темп серии','не стоит повышать ставку после двух-трёх почти собранных скэттеров: прошлый спин не приближает бонус'],
  'Gates of Olympus':['поле 6×5 с выплатами за восемь и более одинаковых символов и последовательными каскадами','Зевс добавляет множители, которые складываются в рамках одного выигрышного спина; в бесплатных вращениях их влияние заметнее','для этой высокодисперсной механики разумнее небольшая постоянная ставка и заранее выбранный предел сессии'],
  'The Dog House':['классическое поле 5×3 с двадцатью линиями, wild-символами и бонусом бесплатных вращений','в бонусной серии можно встретить липкие или перемещающиеся wild-множители — режим определяется выбором внутри игры','перед запуском полезно проверить общую ставку на все линии и не увеличивать её в погоне за бонусом'],
  'Big Bass Bonanza':['слот строится вокруг рыбака-коллектора, денежных символов и бесплатных вращений','во время бонуса появление рыбака собирает показанные денежные значения и двигает прогресс функции','тактика здесь не в прогнозе символов, а в контроле цены спина и отказе от догона после неполной комбинации скэттеров'],
  'Wanted Dead or a Wild':['вестерн Hacksaw Gaming с очень неровным ритмом, wild-множителями и несколькими разными бонусными сценариями','режимы Duel at Dawn, Dead Man’s Hand и Great Train Robbery играются по-разному, поэтому их условия нужно читать отдельно','покупку функции следует считать самостоятельной дорогой ставкой, а не способом вернуть расходы базовой игры'],
  'Le Bandit':['динамичный слот Hacksaw Gaming, где основная интрига связана с бонусными символами и преобразованием поля','ценность раунда определяется не темой и анимацией, а тем, какие функции реально активировались на текущем экране','лучший практический подход — ровная ставка и пауза, если скорость игры заставляет перестать замечать общую сумму расходов'],
  'Book of Dead':['пятибарабанный слот на десять линий с бесплатными вращениями и случайно выбранным расширяющимся символом','в бонусе выбранный символ может расширяться на весь барабан, но заранее узнать, какой именно выпадет, нельзя','перед игрой нужно проверить число активных линий и итоговую цену спина, а не ориентироваться на размер отдельной монеты'],
  'Reactoonz':['кластерный слот: одинаковые символы должны соприкасаться, а выигравшие группы исчезают, освобождая место новым','каскады заполняют шкалы функций и могут привести к появлению крупных специальных персонажей','серия пустых или удачных каскадов не прогнозирует следующий спин, поэтому ставка должна оставаться в пределах заранее заданного бюджета'],
  'Starburst':['простая сетка 5×3 с выплатами в обе стороны и расширяющимися wild-символами','когда wild расширяется, он остаётся на месте для бесплатного повторного вращения, иногда создавая цепочку респинов','игра кажется спокойной из-за простых правил, но скорость спинов всё равно требует ограничения времени и автопрокрутки'],
  'Gonzo’s Quest':['каскадная механика Avalanche заменяет выигравшие символы новыми без дополнительной ставки','последовательные лавины внутри одного спина повышают множитель, а бесплатные вращения усиливают эту идею','важно отличать продолжение текущего каскада от нового спина и не переносить достигнутый множитель на следующую ставку'],
  'Money Train':['вестерн-слот Relax Gaming с базовыми каскадами и отдельным бонусным респин-режимом','в бонусе специальные персонажи выполняют разные роли: добавляют значения, множители или взаимодействуют с уже выпавшими символами','до покупки бонуса, если она доступна, сравните цену с полным бюджетом — функция не обещает возврата стоимости'],
  'Mental':['экстремальный по характеру слот Nolimit City, рассчитанный на редкие и резкие бонусные сценарии','несколько режимов и модификаторов заметно меняют поле, но высокая сложность функций не даёт игроку контроля над исходом','это тот случай, где особенно важны минимальная комфортная ставка и жёсткий стоп без попытки отыграться'],
  'Crazy Time':['live-шоу Evolution с денежным колесом и четырьмя бонусными секторами','решение принимается до запуска колеса: после закрытия ставок изменить сектор или сумму уже нельзя','история последних результатов красиво выглядит на экране, но не делает конкретный сектор более вероятным в следующем раунде'],
  'Lightning Roulette':['live-рулетка Evolution, где до обычного вращения случайно выбираются номера и множители','повышенные множители связаны с отдельными правилами выплат по прямым номерам, поэтому таблицу нужно открыть до ставки','не стоит раскладывать фишки на слишком много полей только ради погони за молнией — сначала определите общий риск раунда'],
  'Infinite Blackjack':['live-блэкджек с общим местом за столом для большого числа игроков и отдельной рукой каждого участника','базовое решение по карте зависит от суммы руки и открытой карты дилера; дополнительные ставки имеют отдельную математику','сначала определите размер основной ставки, а побочные опции рассматривайте отдельно, не как страховку от проигрыша'],
  'Live Baccarat':['live-баккара со ставками на Player, Banker и Tie и фиксированным порядком добора карт','Banker обычно связан с комиссией или изменённой выплатой в зависимости от варианта стола; ничья имеет высокую выплату и более редкий исход','перед раундом полезнее понять правила конкретного стола, чем искать серии Player или Banker в истории'],
  'Monopoly Live':['live-шоу Evolution, соединяющее колесо с бонусными секторами в стиле настольной Monopoly','часть секторов запускает отдельные 3D-бонусы, но их появление определяется текущим вращением колеса','выбирайте сумму на весь раунд заранее и не расширяйте набор секторов после серии без бонуса'],
  'Mega Wheel':['простое live-колесо Pragmatic Play с числами и множителями, понятное без долгого обучения','разные сектора имеют разную частоту и выплату, а итог фиксируется одним вращением','простота формата часто ускоряет ставки, поэтому лимит числа раундов здесь полезнее любой системы по истории'],
  'Speed Roulette':['ускоренная live-рулетка Pragmatic Play с коротким окном для размещения фишек','математика остаётся рулеточной, меняется прежде всего темп между раундами и время на проверку ставки','подготовьте шаблон фишек заранее и не подтверждайте ставку, если из-за таймера не успели проверить сумму'],
  'Blackjack Azure':['live-блэкджек Pragmatic Play с классической целью набрать ближе к 21, не превысив её','правила дилера, число колод, доступность удвоения и разделения нужно смотреть на карточке конкретного стола','базовая стратегия снижает число импульсивных решений, но не отменяет преимущество игры и случайность раздачи'],
  'Crash':['оригинальная crash-механика с растущим множителем и случайным моментом завершения раунда','главное решение — вывести результат до остановки; автоматический cashout лишь исполняет выбранный порог','низкий целевой множитель уменьшает размах результата, но не превращает игру в гарантированный заработок'],
  'Mines':['поле со скрытыми минами, где игрок сам выбирает число опасных клеток и момент завершения раунда','каждая открытая безопасная клетка увеличивает потенциальную выплату, а попадание в мину завершает попытку','больше мин повышает коэффициент и одновременно риск; история прошлых полей не показывает расположение следующего'],
  'Plinko':['шар проходит через поле штифтов и попадает в нижнюю ячейку с множителем','число рядов и уровень риска меняют распределение значений по краям и центру','выберите риск и ставку до серии; отдельные падения независимы, поэтому дорожка прошлого шара ничего не предсказывает'],
  'Dice':['игрок задаёт порог броска, а интерфейс показывает вероятность и соответствующий множитель','чем ниже вероятность выбранного исхода, тем выше потенциальная выплата — это один и тот же баланс риска','удобно заранее определить вероятность и не менять её после проигрыша в попытке вернуть предыдущую ставку'],
  'Limbo':['нужно выбрать целевой множитель, после чего случайный результат либо достигает его, либо нет','высокая цель выглядит привлекательнее, но вероятность успеха уменьшается вместе с ростом множителя','для серии лучше сохранить один понятный порог и ограничить число раундов, а не повышать цель после неудачи'],
  'Keno':['игрок отмечает числа, затем случайный тираж определяет количество совпадений','число выбранных позиций меняет таблицу выплат и вероятность отдельных комбинаций','перед подтверждением проверьте не только числа, но и активную таблицу выплат — прошлые тиражи не дают подсказки'],
  'Dragon Tower':['пошаговая игра, где на каждом уровне выбирается безопасная клетка и решается, продолжать ли подъём','более сложный режим уменьшает число безопасных вариантов и быстрее повышает потенциальный результат','заранее выберите уровень выхода: импульсивное решение «ещё один этаж» чаще всего и ломает план'],
  'Hilo':['карточная игра на прогноз, будет следующая карта выше или ниже текущей','крайние значения дают более очевидное направление, а близость к середине делает выбор менее определённым','решение о выходе нужно принимать до следующей карты; череда предыдущих карт не меняет колоду магическим образом'],
  'Wheel':['игрок выбирает сегмент или уровень риска до запуска виртуального колеса','распределение секторов и выплаты зависят от активной конфигурации, которую видно в таблице','не расширяйте покрытие за пределы бюджета: больше секторов означает и большую общую сумму ставки'],
  'Blackjack':['виртуальный блэкджек с решениями hit, stand, double и split по правилам конкретного стола','разумный ход зависит от суммы руки, открытой карты дилера и ограничений варианта игры','откройте таблицу правил до ставки и отделяйте основную игру от побочных опций с другой математикой'],
  'Roulette':['виртуальная рулетка с внутренними и внешними ставками на одно вращение','прямые номера дают высокую выплату при низкой частоте, внешние рынки покрывают больше исходов с меньшим коэффициентом','система ставок не меняет вероятность сектора; контролировать можно только сумму и число вращений'],
  'Baccarat':['виртуальная баккара со ставками на Player, Banker и Tie','карты добираются по фиксированным правилам, поэтому после подтверждения игрок не принимает решений по руке','серии на табло описывают прошлое, а не следующий результат; особенно осторожно стоит относиться к высокооплачиваемой ничьей']
};

const ruSportVoice={
  Football:['турнир, стадия, подтверждённые составы, календарь и мотивация команд','для тоталов важны темп и стиль, для карточек — судья и характер встречи, для исхода — состав и контекст','в live смотрите счёт, удаления и реальный рисунок матча, а не только движение коэффициента'],
  Basketball:['темп, число владений, состав и усталость после календаря','при ставке на фору или тотал уточните период и входит ли овертайм','в live один рывок может быть случайной серией сложных бросков, поэтому полезно следить за владениями и фолами'],
  Tennis:['покрытие, подача, приём, физическое состояние и формат турнира','отдельно различайте рынок на матч, сет, гейм и тай-брейк','при снятии игрока расчёт зависит от правил выбранного рынка, а не от общего счёта на момент остановки'],
  Esports:['дисциплина, формат серии, актуальный состав, карта или патч','для CS важны экономика и стороны, для Dota — драфт, тайминги предметов и масштабирование','старые очные встречи быстро теряют смысл после замен или крупного обновления игры'],
  'Ice hockey':['стартовые вратари, матчи подряд, большинство и меньшинство','исход в основное время отличается от победителя с учётом овертайма и буллитов','в live удаления и снятый вратарь меняют картину быстрее, чем общий счёт'],
  Baseball:['стартовые питчеры, буллпен, парк и погодные условия','рынки первых иннингов отделяйте от полного матча, где заметнее роль запасных питчеров','в live важно понимать, кто подаёт и какая часть линейки отбивающих выходит следующей'],
  MMA:['стили бойцов, весогонка, кардио, борьба и длина раундов','победитель боя и метод победы требуют разной глубины прогноза','в live один успешный тейкдаун не всегда означает контроль до конца раунда'],
  Boxing:['стойка, размах рук, темп, защита и дистанция боя','решение судей, нокаут и тотал раундов — разные рынки с отдельными рисками','не переоценивайте один яркий эпизод: важно, кто стабильно контролирует раунд'],
  'Formula 1':['квалификация, темп длинных серий, шины, погода и штрафы на стартовой решётке','рынок победителя отличается от подиума, очков и дуэли пилотов','в live пит-стоп и машина безопасности могут полностью изменить стратегию'],
  'Horse racing':['дистанция, покрытие, форма лошади, вес и позиция на старте','ставки на победу и место имеют разные условия расчёта','до подтверждения сверяйте номер заезда и изменения состава участников'],
  Cricket:['формат матча, поле, погода, состав и порядок подачи','рынки по иннингам и отдельным игрокам нельзя оценивать как общий исход','в live темп набора очков нужно сопоставлять с оставшимися оверами и калитками'],
  Golf:['поле, погода, текущая форма и тип турнира','победитель турнира — длинный рынок, дуэль игроков оценивается иначе','после первого раунда важно учитывать позицию относительно линии cut'],
  Volleyball:['состав, качество приёма, подача и глубина ротации','тотал очков и фора по сетам отражают разные сценарии матча','в live серия на подаче может быстро изменить сет, но не всегда весь матч'],
  Handball:['темп, эффективность вратарей, удаления и глубина состава','тоталы чувствительны к количеству быстрых атак и реализации большинства','в live двухминутное удаление меняет краткосрочный темп и линию'],
  'Table tennis':['стиль подачи и приёма, скорость покрытия и формат встречи','рынки на матч, сет и точный счёт имеют разную дисперсию','короткий сет делает live особенно быстрым — проверяйте счёт до клика'],
  Snooker:['форма на дальних ударах, позиционная игра и формат матча','короткая серия фреймов повышает роль отдельной ошибки','в live важны доступные очки на столе и текущая позиция, а не только счёт по фреймам'],
  Darts:['средний набор, удвоения, формат легов и давление сцены','тотал 180 и победитель матча требуют разных показателей','в live один брейк броска важен, но матч может оставаться длинным'],
  Futsal:['высокий темп, короткие смены, фолы и игра с летучим вратарём','тоталы обычно чувствительны к поздней тактике проигрывающей команды','в live следите за накопленными фолами и оставшимся временем']
};

const ruVipVoice={
  Bronze:['входная ступень программы','показывает стартовый прогресс и доступные базовые награды','проверяйте карточку аккаунта: условия зависят от фактической активности'],
  Silver:['следующий этап после Bronze','акцент смещается с самого участия на накопленный прогресс','срок и способ получения каждой награды лучше смотреть до активации'],
  Gold:['средняя ступень между начальными и платиновыми уровнями','обычно здесь заметнее персональные предложения и регулярные начисления','не переносите условия соседнего уровня: карточка Gold рассчитывается отдельно'],
  'Platinum I':['первая продвинутая платиновая ступень','открывает отдельный участок шкалы после Gold','следующая цель — Platinum II, а не абстрактный общий Platinum'],
  'Platinum II':['вторая платиновая ступень','имеет собственную шкалу прогресса и набор предложений','награды Platinum I не считаются автоматически активными здесь'],
  'Platinum III':['следующий высокий уровень активности','персонализация сервиса становится важнее общих описаний','проверяйте точные лимиты и каналы получения в аккаунте'],
  'Platinum IV–VI':['группа верхних платиновых ступеней','различия между ними видны в индивидуальном прогрессе и обслуживании','не объединяйте условия: у каждой ступени своя карточка в профиле'],
  Diamond:['верхний уровень представленной лестницы','фокус смещён на индивидуальные условия и персональный сервис','актуальные привилегии и контакт менеджера видны только в активном аккаунте']
};

function ruDetailParagraph(type,label,entity,index){
  const voice=type==='games'?ruGameVoice[label]:type==='sports'?ruSportVoice[label]:ruVipVoice[label];
  if(!voice)return '';
  const openings=type==='games'?[
    `${label} лучше воспринимать не как набор ярких анимаций, а как понятную механику: ${voice[0]}.`,
    `Главная особенность ${label} — ${voice[1]}. Именно её стоит найти в правилах до первого запуска.`,
    `На практике полезнее всего следующее: ${voice[2]}. Это не меняет случайный результат, зато удерживает сессию в выбранных границах.`,
    `На телефоне интерфейс ${label} должен одновременно показывать ставку, ключевой счётчик функции и кнопку остановки. Если часть данных скрыта, сначала смените ориентацию или масштаб.`,
    `История раундов у ${label} описывает уже случившееся. Она помогает проверить расчёт, но не даёт сигнала на следующий спин.`,
    `Перед подтверждением проверьте цену одного раунда, режим автозапуска и правила бонусной функции. После старта менять план из-за эмоций обычно дороже, чем сделать паузу.`
  ]:type==='sports'?[
    `Для рынка «${label}» сначала нужен контекст: ${voice[0]}. Без него даже привлекательный коэффициент ничего не объясняет.`,
    `Рабочая последовательность проста: выберите событие, уточните состав участников и только затем открывайте конкретный рынок. ${voice[1]}.`,
    `В режиме live не гонитесь за цифрой. ${voice[2]}. Если момент уже изменился, рынок лучше пропустить, чем подтверждать его вслепую.`,
    `Перед отправкой купона ещё раз прочитайте название турнира, участника, период расчёта и сам исход. Похожие события часто стоят рядом в линии.`,
    `Статистика полезна как способ задать вопрос, но не как автоматический прогноз. Сравнивайте показатели с текущими составами и условиями события.`,
    `Одиночная ставка оставляет одну точку проверки; в экспрессе такую проверку нужно повторить для каждой позиции.`
  ]:[
    `${label} — ${voice[0]}. Это не просто название в общей таблице, а самостоятельное состояние аккаунта.`,
    `Смысл уровня: ${voice[1]}. Точный прогресс отображается после входа в VIP-раздел.`,
    `Практическое правило — ${voice[2]}. Публичное описание не заменяет персональную карточку.`,
    `Переход на следующую ступень фиксируется внутри аккаунта; случайная акция сама по себе не означает смену статуса.`,
    `Сравнивать ${label} стоит только с соседними уровнями, отдельно проверяя период, лимит и способ начисления каждой награды.`,
    `Если начисление не отображается, сначала откройте историю и условия уровня, затем обращайтесь в поддержку с конкретной операцией.`
  ];
  return openings[index%openings.length];
}

function ruDetailFaq(type,label,entity){
  const voice=type==='games'?ruGameVoice[label]:type==='sports'?ruSportVoice[label]:ruVipVoice[label];
  if(type==='games')return [
    {q:`Чем ${label} отличается от похожих игр?`,a:`Ключевая особенность — ${voice[0]}. Поэтому сначала стоит понять именно эту механику, а не ориентироваться на оформление.`},
    {q:`На что обратить внимание в ${label}?`,a:`${voice[1]}. Откройте таблицу правил и проверьте, как функция рассчитывается в активной версии.`},
    {q:`Есть ли рабочая тактика для ${label}?`,a:`Гарантированного способа предсказать результат нет. Практичный подход: ${voice[2]}.`},
    {q:`Можно ли открыть ${label} на телефоне?`,a:'Да. Перед серией проверьте, что на экране видны ставка, основные индикаторы и кнопка остановки автозапуска.'},
    {q:`Помогает ли история раундов ${label}?`,a:'Она показывает уже рассчитанные результаты, но не повышает точность прогноза следующего раунда.'},
    {q:`Когда лучше менять ставку в ${label}?`,a:'Не после выигрыша или проигрыша, а только по заранее принятому плану. Импульсивное повышение увеличивает расход, не меняя вероятность.'},
    {q:`Что проверить перед автоигрой ${label}?`,a:'Сумму одного раунда, число запусков, стоп-условия и доступность кнопки немедленной остановки.'},
    {q:`Где посмотреть точные правила ${label}?`,a:'В справке самой игры: там указаны активная таблица выплат, функции и параметры текущей версии.'}
  ];
  if(type==='sports')return [
    {q:`С чего начать анализ рынка ${label}?`,a:`С контекста события: ${voice[0]}. После этого можно переходить к конкретному исходу.`},
    {q:`Что особенно важно проверить для ${label}?`,a:`${voice[1]}. Формулировка рынка должна совпадать с тем, что вы собирались выбрать.`},
    {q:`Как подходить к live-ставкам на ${label}?`,a:`${voice[2]}. Не подтверждайте рынок, если событие уже изменилось, пока вы читали линию.`},
    {q:'Почему одного коэффициента недостаточно?',a:'Он отражает оценку рынка, но не объясняет составы, формат, текущую ситуацию и ваши основания для выбора.'},
    {q:'Что сверить в купоне?',a:'Турнир, участников, период расчёта, точный исход, коэффициент и общую сумму.'},
    {q:'Чем одиночная ставка отличается от экспресса?',a:'В одиночной ставке рассчитывается одно событие; в экспрессе проигрыш одной позиции обычно влияет на весь купон.'},
    {q:'Где читать правила расчёта?',a:'В карточке рынка и общих правилах спортивного раздела до подтверждения купона.'},
    {q:'Можно ли полагаться только на прошлую статистику?',a:'Нет. Её нужно сопоставлять с актуальными составами, условиями и форматом события.'}
  ];
  return [
    {q:`Что означает уровень ${label}?`,a:`${voice[0]}; ${voice[1]}.`},
    {q:`Где увидеть прогресс ${label}?`,a:'В VIP-разделе авторизованного аккаунта отображаются текущая ступень, шкала и следующая цель.'},
    {q:`Как проверить награды ${label}?`,a:`${voice[2]}. Откройте персональную карточку уровня перед активацией.`},
    {q:'Условия одинаковы для всех аккаунтов?',a:'Нет, часть предложений и лимитов может зависеть от аккаунта и региона.'},
    {q:'Акция автоматически повышает VIP-уровень?',a:'Не обязательно. Статус меняется по правилам прогресса, показанным в профиле.'},
    {q:'Можно ли перенести награду с соседнего уровня?',a:'Нет, если это прямо не указано в карточке действующего предложения.'},
    {q:'Что делать, если награда не появилась?',a:'Проверить срок, историю начислений и условия, затем обратиться в поддержку с данными операции.'},
    {q:'Где находятся точные лимиты?',a:'В активной карточке VIP-уровня после входа в аккаунт.'}
  ];
}

const stepText = {
  ru:['Создать аккаунт','Выбрать криптовалюту','Сделать первый депозит'], pl:['Utwórz konto','Wybierz kryptowalutę','Wykonaj pierwszy depozyt'], en:['Create an account','Choose cryptocurrency','Make the first deposit'], pt:['Criar uma conta','Escolher a criptomoeda','Fazer o primeiro depósito'], uk:['Створити акаунт','Вибрати криптовалюту','Зробити перший депозит'], hi:['खाता बनाएं','क्रिप्टोकरेंसी चुनें','पहली जमा करें'], uz:['Akkaunt yarating','Kriptovalyutani tanlang','Birinchi depozitni qiling'], kk:['Аккаунт ашыңыз','Криптовалютаны таңдаңыз','Алғашқы депозитті жасаңыз'], tg:['Ҳисоб созед','Криптовалютаро интихоб кунед','Аввалин депозитро гузоред'], de:['Konto erstellen','Kryptowährung wählen','Erste Einzahlung durchführen'], it:['Crea un conto','Scegli la criptovaluta','Effettua il primo deposito'], es:['Crear una cuenta','Elegir criptomoneda','Hacer el primer depósito'], tr:['Hesap oluştur','Kripto parayı seç','İlk yatırımı yap'], az:['Hesab yarat','Kriptovalyutanı seç','İlk depoziti et'], hy:['Ստեղծել հաշիվ','Ընտրել կրիպտոարժույթը','Կատարել առաջին ավանդը'], 'ro-md':['Creează contul','Alege criptomoneda','Fă prima depunere'], fr:['Créer un compte','Choisir la cryptomonnaie','Effectuer le premier dépôt']
};

const uiText = {
  ru: {menu:'Меню', games:'Stake Originals, слоты и live casino', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','LIVE CASINO','VIP']},
  pl: {menu:'Menu', games:'Stake Originals, automaty i kasyno na żywo', ticker:['STAKE CASINO','500%','KRYPTO','STAKE ORIGINALS','KASYNO NA ŻYWO','VIP']},
  en: {menu:'Menu', games:'Stake Originals, Slots & Live Casino', ticker:['STAKE CASINO','500%','CRYPTO','STAKE ORIGINALS','LIVE CASINO','VIP']},
  pt: {menu:'Menu', games:'Stake Originals, slots e cassino ao vivo', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CASSINO AO VIVO','VIP']},
  uk: {menu:'Меню', games:'Stake Originals, слоти та live casino', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','LIVE CASINO','VIP']},
  hi: {menu:'मेनू', games:'Stake Originals, स्लॉट्स और लाइव कैसीनो', ticker:['STAKE CASINO','500%','क्रिप्टो','STAKE ORIGINALS','लाइव कैसीनो','VIP']},
  uz: {menu:'Menyu', games:'Stake Originals, slotlar va jonli kazino', ticker:['STAKE CASINO','500%','KRIPTO','STAKE ORIGINALS','JONLI KAZINO','VIP']},
  kk: {menu:'Мәзір', games:'Stake Originals, слоттар және тірі казино', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','ТІРІ КАЗИНО','VIP']},
  tg: {menu:'Меню', games:'Stake Originals, слотҳо ва казинои зинда', ticker:['STAKE CASINO','500%','КРИПТО','STAKE ORIGINALS','КАЗИНОИ ЗИНДА','VIP']},
  de: {menu:'Menü', games:'Stake Originals, Slots und Live Casino', ticker:['STAKE CASINO','500%','KRYPTO','STAKE ORIGINALS','LIVE CASINO','VIP']},
  it: {menu:'Menu', games:'Stake Originals, slot e casinò live', ticker:['STAKE CASINO','500%','CRYPTO','STAKE ORIGINALS','CASINÒ LIVE','VIP']},
  es: {menu:'Menú', games:'Stake Originals, tragamonedas y casino en vivo', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CASINO EN VIVO','VIP']},
  tr: {menu:'Menü', games:'Stake Originals, slotlar ve canlı casino', ticker:['STAKE CASINO','%500','KRİPTO','STAKE ORIGINALS','CANLI CASINO','VIP']},
  az: {menu:'Menyu', games:'Stake Originals, slotlar və canlı kazino', ticker:['STAKE CASINO','500%','KRİPTO','STAKE ORIGINALS','CANLI KAZİNO','VIP']},
  hy: {menu:'Ընտրացանկ', games:'Stake Originals, սլոթեր և կենդանի կազինո', ticker:['STAKE CASINO','500%','ԿՐԻՊՏՈ','STAKE ORIGINALS','ԿԵՆԴԱՆԻ ԿԱԶԻՆՈ','VIP']},
  'ro-md': {menu:'Meniu', games:'Stake Originals, sloturi și cazino live', ticker:['STAKE CASINO','500%','CRIPTO','STAKE ORIGINALS','CAZINO LIVE','VIP']},
  fr: {menu:'Menu', games:'Stake Originals, machines à sous et casino en direct', ticker:['STAKE CASINO','500 %','CRYPTO','STAKE ORIGINALS','CASINO EN DIRECT','VIP']}
};

const hrefFor = (code, key) => `/${code}/${pageMap[key].slug ? `${pageMap[key].slug}/` : ''}`;
const partnerHref = (code) => site.partnerUrl || hrefFor(code, 'bonus');
const langLinks = (key) => Object.values(languages).map(l => `<link rel="alternate" hreflang="${esc(l.code === 'ro-md' ? 'ro-MD' : l.code)}" href="${site.domain}${hrefFor(l.code,key)}">`).join('\n');
const localeLinks = (key) => Object.values(languages).map(l => `<a href="${hrefFor(l.code,key)}" lang="${l.lang}" hreflang="${l.code}">${esc(l.name)}</a>`).join('');

const item = (value) => `<li>${esc(value)}</li>`;
const rows = (data) => data.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('');
const table = (heads,data,klass='data-table') => `<div class="table-wrap"><table class="${klass}"><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows(data)}</tbody></table></div>`;
const sectionKeyByIndex = ['home','casino','originals','live','casino','bonus','crypto','registration','sports','vip','app','login','faq','faq'];
const contentFacts = code => { const f=localizedFacts(code); return [f[0],f[2],f[3],f[4]]; };
const assetSlug = label => String(label).normalize('NFKD').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase()||'stake';
const allGames = [...casinoGames, ...originals.map(([name,mechanic,control])=>[name,'Stake Originals',mechanic,control])]
  .filter((row,index,list)=>list.findIndex(candidate=>candidate[0]===row[0])===index);
const detailHref = (code,type,label) => `/${code}/${type}/${assetSlug(label)}/`;
const detailLangLinks = (type,label) => Object.values(languages).map(l => `<link rel="alternate" hreflang="${esc(l.code === 'ro-md' ? 'ro-MD' : l.code)}" href="${site.domain}${detailHref(l.code,type,label)}">`).join('\n');
const detailLocaleLinks = (code,type,label) => Object.values(languages).map(l => `<a href="${detailHref(l.code,type,label)}" lang="${l.lang}" hreflang="${l.code}">${esc(l.name)}</a>`).join('');
const partnerAttrs = 'data-partner rel="sponsored nofollow noopener"';
const registerLink = (code,klass='button primary') => `<a class="${klass}" href="${partnerHref(code)}" ${partnerAttrs}>${esc(languages[code].cta)}</a>`;
const decisionCta = (code, eyebrow='Stake') => `<aside class="decision-cta"><div><p class="eyebrow">${esc(eyebrow)}</p><strong>${esc(languages[code].banner)}</strong></div>${registerLink(code,'button primary')}</aside>`;

function richParagraph(code, key, section, term, offset=0){
  const terms=termsFor(code,key,languages[code],deepUi[code]);
  const ordered=[term,...terms.filter(value=>value!==term)];
  return sectionCopy(code,section,ordered,offset);
}

function gameCards(items, code, key){
  const ui=deepUi[code];
  return `<div class="catalog-grid game-catalog">${items.map((row)=>{const a=Array.isArray(row)?row:[row,'Stake',''];const label=String(a[0]);const detail=detailHref(code,'games',label);const category=code==='en'?a[2]:a[1]==='Stake Originals'?termsFor(code,'originals',languages[code],ui)[0]:termsFor(code,a[2]?.startsWith('Live')||a[2]==='Game show'?'live':'casino',languages[code],ui)[1];return `<article class="catalog-card game-card"><a class="catalog-media" href="${detail}"><img src="/assets/games/${assetSlug(label)}.webp" width="480" height="640" loading="lazy" alt="${esc(label)} — ${esc(a[1]||'Stake')}"></a><div class="catalog-body"><h3><a href="${detail}">${esc(label)}</a></h3><p><b>${esc(a[1]||'Stake')}</b>${category?` · ${esc(category)}`:''}</p><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></div></article>`}).join('')}</div>`;
}

function providerCards(items, code){
  const ui=deepUi[code];
  return `<div class="logo-grid">${items.map(row=>{const label=String(Array.isArray(row)?row[0]:row);return `<article class="logo-card"><div class="logo-stage"><img src="/assets/providers/${assetSlug(label)}.webp" width="160" height="160" loading="lazy" alt="${esc(label)} logo"></div><h3>${esc(label)}</h3><a href="${hrefFor(code,'casino')}">${esc(ui[17])}</a></article>`}).join('')}</div>`;
}

const cryptoIcon = ticker => ticker==='POL'?'matic':ticker.toLowerCase();
function cryptoCards(items, code){
  const ui=deepUi[code];
  return `<div class="coin-catalog">${items.map(([name,ticker,network])=>`<article class="coin-card"><img src="/assets/crypto/${cryptoIcon(ticker)}.webp" width="128" height="128" loading="lazy" alt="${esc(name)} ${esc(ticker)} logo"><div><h3>${esc(name)}</h3><p><b>${esc(ticker)}</b> · ${esc(network)}</p><a href="${hrefFor(code,'crypto')}">${esc(ui[17])}</a></div></article>`).join('')}</div>`;
}

function vipCards(items, code){
  const ui=deepUi[code];
  const terms=termsFor(code,'vip',languages[code],ui);
  return `<div class="vip-grid">${items.map(([level,position,benefit],i)=>{const detail=detailHref(code,'vip',level);const displayPosition=code==='en'?position:terms[(i+1)%terms.length];const displayBenefit=code==='en'?benefit:terms[(i+4)%terms.length];return `<article class="vip-card vip-${assetSlug(level).replace(/-.*/, '')}"><div class="vip-medallion" aria-hidden="true"><span></span></div><h3><a href="${detail}">${esc(level)}</a></h3><p><b>${esc(displayPosition)}</b></p><p>${esc(displayBenefit)}</p><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></article>`}).join('')}</div>`;
}

function sportCards(items, code){
  const ui=deepUi[code];
  return `<div class="sports-catalog">${items.map(label=>{const detail=detailHref(code,'sports',label);return `<article class="sport-card"><span class="sport-mark" aria-hidden="true"></span><h3><a href="${detail}">${esc(label)}</a></h3><div class="card-actions"><a href="${detail}">${esc(ui[17])}</a>${registerLink(code,'mini-register')}</div></article>`}).join('')}</div>`;
}

function topicSection(code, key, heading, index){
  const ui=deepUi[code], terms=termsFor(code,key,languages[code],ui);
  return `<section class="section content-section" id="topic-${index}"><div class="section-head"><p class="eyebrow">Stake Casino</p><h2>${esc(heading)}</h2><p>${esc(richParagraph(code,key,heading,terms[0],index))}</p></div><div class="feature-grid">${terms.slice(0,3).map((term,j)=>`<article class="feature-card"><h3>${esc(term)}</h3><p>${esc(richParagraph(code,key,heading,term,index+j+1))}</p><ul>${terms.slice(j+2,j+5).map(item).join('')}</ul></article>`).join('')}</div><a class="text-link" href="${hrefFor(code,key)}">${esc(ui[17])}: ${esc(heading)}</a>${index%2===1?decisionCta(code,heading):''}</section>`;
}

function homeContent(code){
  const ui=deepUi[code];
  const topics=ui.slice(2,16).map((heading,i)=>[sectionKeyByIndex[i],heading]);
  const facts=contentFacts(code);
  const quickRows=[
    [ui[20],'Stake'],[ui[21],'stakebonus.co'],[ui[7],languages[code].banner],[ui[3],`${ui[4]}, ${ui[5]}, ${ui[10]}`],[ui[8],'BTC, ETH, USDT, SOL, DOGE'],[ui[12],languages[code].titles[8]]
  ];
  const homeTerms=termsFor(code,'home',languages[code],ui);
  const faq=Array.from({length:12},(_,i)=>({q:faqQuestion(code,homeTerms[i%homeTerms.length],i),a:richParagraph(code,sectionKeyByIndex[i%sectionKeyByIndex.length],ui[(i%14)+2],homeTerms[i%homeTerms.length],i)}));
  return `<nav class="toc" aria-label="Contents"><strong>${esc(ui[2])}</strong><ul>${topics.map(([k,h],i)=>`<li><a href="#topic-${i}">${esc(h)}</a></li>`).join('')}</ul></nav>
  <section class="section compact"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[2])}</h2><p>${esc(facts[0])} ${esc(languages[code].banner)}.</p></div>${table([ui[20],ui[21]],quickRows)}${decisionCta(code)}</section>
  ${topics.map(([k,h],i)=>topicSection(code,k,h,i)).join('')}
  <section class="section"><div class="section-head"><p class="eyebrow">Stake Casino</p><h2>${esc(ui[3])}</h2><p>${esc(richParagraph(code,'casino',ui[3],'Stake Casino',2))}</p></div>${gameCards(casinoGames,code,'casino')}${decisionCta(code,ui[3])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake Originals</p><h2>${esc(ui[4])}</h2><p>${esc(richParagraph(code,'originals',ui[4],homeTerms[3],3))}</p></div>${gameCards(originals,code,'originals')}${table(compactTableHeadings(ui,3),originals.map(([name],i)=>[name,termsFor(code,'originals',languages[code],ui)[(i+1)%9],ui[22]]))}${decisionCta(code,ui[4])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[6])}</h2><p>${esc(richParagraph(code,'casino',ui[6],homeTerms[4],4))}</p></div>${providerCards(providers,code)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Crypto</p><h2>${esc(ui[8])}</h2><p>${esc(richParagraph(code,'crypto',ui[8],homeTerms[5],5))}</p></div>${cryptoCards(cryptoAssets,code)}${table(compactTableHeadings(ui,3),cryptoAssets.map(([name,ticker,network])=>[name,ticker,network]))}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake VIP</p><h2>${esc(ui[11])}</h2><p>${esc(richParagraph(code,'vip',ui[11],homeTerms[7],7))}</p></div>${vipCards(vipLevels,code)}${table(compactTableHeadings(ui,3),vipLevels.map(([level],i)=>[level,termsFor(code,'vip',languages[code],ui)[(i+1)%9],ui[22]]))}${decisionCta(code,ui[11])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[10])}</h2><p>${esc(richParagraph(code,'sports',ui[10],homeTerms[6],6))}</p></div>${sportCards(sports,code)}${table(compactTableHeadings(ui,3),termsFor(code,'sports',languages[code],ui).slice(1).map((term,i)=>[term,homeTerms[(i+2)%homeTerms.length],ui[22]]))}${decisionCta(code,ui[10])}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}</h2></div>${faq.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
}

function intentContent(code,key,title){
  const ui=deepUi[code], bp=pageBlueprints[key], terms=termsFor(code,key,languages[code],ui);
  const sectionHeadings = sectionHeadingsFor(code,key,title,languages[code],ui);
  const data = key==='casino'||key==='live'?casinoGames.map(([name,provider])=>[name,provider]):key==='originals'?originals.map(([name],i)=>[name,terms[(i+1)%terms.length]]):key==='crypto'||key==='payments'?cryptoAssets.map(([name,ticker,network])=>[name,ticker,network]):key==='vip'?vipLevels.map(([level],i)=>[level,terms[(i+1)%terms.length]]):key==='sports'?terms.slice(1).map((term,i)=>[term,terms[(i+3)%terms.length]]):terms.slice(0,8).map((term,i)=>[term,terms[(i+2)%terms.length],ui[22]]);
  const faqs=Array.from({length:12},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:richParagraph(code,key,sectionHeadings[i%sectionHeadings.length],terms[i%terms.length],i)}));
  const liveGames=casinoGames.filter(([, , category])=>category.startsWith('Live')||category==='Game show');
  const related = key==='live' ? gameCards(liveGames,code,'live') : key==='casino'||key==='bonus' ? gameCards(casinoGames.slice(0,12),code,'casino') : key==='originals' ? gameCards(originals.slice(0,12),code,'originals') : key==='crypto'||key==='payments' ? cryptoCards(cryptoAssets.slice(0,12),code) : key==='sports' ? sportCards(sports.slice(0,12),code) : key==='vip' ? vipCards(vipLevels,code) : providerCards(providers.slice(0,12),code);
  return `<nav class="toc" aria-label="Contents"><strong>${esc(title)}</strong><ul>${sectionHeadings.map((s,i)=>`<li><a href="#section-${i}">${esc(s)}</a></li>`).join('')}</ul></nav>
  <section class="section intro-section"><div class="section-head"><p class="eyebrow">Stake · ${esc(terms[0])}</p><h2>${esc(title)}</h2><p>${esc(richParagraph(code,key,sectionHeadings[0],terms[0],0))}</p></div>${decisionCta(code,title)}</section>
  ${sectionHeadings.map((heading,i)=>`<section class="section content-section" id="section-${i}"><div class="section-head"><p class="eyebrow">${esc(terms[i%terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(richParagraph(code,key,heading,terms[i%terms.length],i))}</p></div><div class="feature-grid">${terms.slice(0,3).map((term,j)=>`<article class="feature-card"><h3>${esc(term)} — ${esc(heading)}</h3><p>${esc(richParagraph(code,key,heading,term,i+j+1))}</p><ul>${terms.slice(j+2,j+5).map(item).join('')}</ul></article>`).join('')}</div>${i%2===1?decisionCta(code,heading):''}</section>`).join('')}
  <section class="section"><div class="section-head"><p class="eyebrow">${esc(ui[19])}</p><h2>${esc(ui[18])}: ${esc(title)}</h2></div>${table(compactTableHeadings(ui,data[0]?.length||3),data)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[17])}</h2></div>${related}${decisionCta(code,title)}</section>
  <section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}</h2></div>${faqs.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>`;
}

function schema(code,key,title,desc,faqs){
  const url = `${site.domain}${hrefFor(code,key)}`;
  return JSON.stringify({ '@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':`${site.domain}/#publisher`,name:'stakebonus.co',url:site.domain,logo:{'@type':'ImageObject',url:`${site.domain}/assets/stake-logo.png`}},
    {'@type':'WebSite','@id':`${site.domain}/#website`,url:site.domain,name:'Stake Bonus',publisher:{'@id':`${site.domain}/#publisher`},inLanguage:Object.values(languages).map(l=>l.lang)},
    {'@type':'WebPage','@id':`${url}#webpage`,url,name:title,description:desc,inLanguage:languages[code].lang,isPartOf:{'@id':`${site.domain}/#website`}},
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Stake Bonus',item:`${site.domain}/${code}/`},{'@type':'ListItem',position:2,name:title,item:url}]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]});
}

function detailSchema(code,type,label,title,desc,faqs){
  const url=`${site.domain}${detailHref(code,type,label)}`;
  const sectionKey=type==='games'?'casino':type;
  return JSON.stringify({'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':`${site.domain}/#publisher`,name:'stakebonus.co',url:site.domain,logo:{'@type':'ImageObject',url:`${site.domain}/assets/stake-logo.png`}},
    {'@type':'WebSite','@id':`${site.domain}/#website`,url:site.domain,name:'Stake Bonus',publisher:{'@id':`${site.domain}/#publisher`}},
    {'@type':'Article','@id':`${url}#article`,headline:title,description:desc,inLanguage:languages[code].lang,mainEntityOfPage:url,publisher:{'@id':`${site.domain}/#publisher`}},
    {'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Stake Bonus',item:`${site.domain}/${code}/`},
      {'@type':'ListItem',position:2,name:languages[code].titles[pageMap[sectionKey].index],item:`${site.domain}${hrefFor(code,sectionKey)}`},
      {'@type':'ListItem',position:3,name:label,item:url}
    ]},
    {'@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))}
  ]});
}

function renderDetailPage(code,type,entity){
  const l=languages[code],ui=deepUi[code],frame=localizedFrames[code];
  const isGame=type==='games';
  const label=isGame?entity[0]:type==='vip'?entity[0]:entity;
  const key=isGame?(entity[1]==='Stake Originals'?'originals':'casino'):type;
  const categoryTitle=isGame?l.nav.games:type==='vip'?l.nav.vip:l.nav.sports;
  const title=`${label} — Stake ${categoryTitle}`;
  const baseTerms=termsFor(code,key,l,ui);
  const entityTerms=isGame?[label,entity[1],...baseTerms]:type==='vip'?[label,...baseTerms]:[label,...baseTerms];
  const terms=[...new Set(entityTerms.filter(Boolean))];
  const detailCopy=(section,index)=>code==='ru'?ruDetailParagraph(type,label,entity,index):sectionCopy(code,section,terms,index);
  const sectionHeadings=code==='ru'?(type==='games'?[
    `Как устроена ${label}`,
    `Главная механика ${label}`,
    `Бонусные функции и особенности`,
    `Ставка, темп и длина сессии`,
    `${label} на телефоне`,
    `Что проверить до запуска`
  ]:type==='sports'?[
    `Что влияет на рынок ${label}`,
    `Прематч: от события к исходу`,
    `Live: что меняется по ходу события`,
    `Как выбрать подходящий рынок`,
    `Проверка купона перед ставкой`,
    `Ошибки, которых можно избежать`
  ]:[
    `Что означает уровень ${label}`,
    `Место ${label} в VIP-программе`,
    `Прогресс и переход на следующую ступень`,
    `Какие награды проверять в аккаунте`,
    `Как выглядит уровень на телефоне`,
    `Что делать при вопросе по начислению`
  ]):[
    `${frame[0]} ${label}`,
    `${ui[18]}: ${terms[1]}`,
    `${ui[19]}: ${terms[2]}`,
    `${ui[20]}: ${terms[3]}`,
    `${ui[21]}: ${terms[4]}`,
    `${ui[23]}: ${terms[5]}`
  ];
  const ruCardHeadings=type==='games'?['Механика раунда','Бонус и специальные символы','Практичный контроль ставки']:type==='sports'?['Контекст события','Прематч и статистика','Live и проверка купона']:['Статус аккаунта','Прогресс уровня','Награды и условия'];
  const faqs=code==='ru'?ruDetailFaq(type,label,entity):Array.from({length:8},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:sectionCopy(code,label,[terms[i%terms.length],...terms],i)}));
  const description=(code==='ru'?`${title}. ${detailCopy(label,0)}`:`${title}: ${terms.slice(1,6).join(', ')}. ${sectionCopy(code,label,terms,2)}`).slice(0,190);
  const canonical=`${site.domain}${detailHref(code,type,label)}`;
  const parentKey=isGame?'casino':type;
  const nav=[['casino',l.nav.casino],['bonus',l.nav.bonus],['crypto',l.nav.crypto],['originals',l.nav.games],['vip',l.nav.vip],['sports',l.nav.sports]];
  const banner=`/assets/banners/${code}-hero.webp`,mobile=`/assets/banners/${code}-mobile.webp`,og=`${site.domain}/assets/banners/${code}-og.webp`;
  const facts=isGame?[
    [ui[20],label],[ui[6],entity[1]],[ui[21],terms[2]],[ui[22],terms[3]]
  ]:type==='vip'?[
    [ui[20],label],[ui[21],terms[1]],[ui[22],terms[2]],[ui[23],terms[4]]
  ]:[
    [ui[20],label],[ui[21],terms[1]],[ui[22],terms[2]],[ui[23],terms[3]]
  ];
  const visual=isGame?`<figure class="detail-cover"><img src="/assets/games/${assetSlug(label)}.webp" width="480" height="640" alt="${esc(label)} — ${esc(entity[1])}"></figure>`:'';
  const related=isGame?gameCards(allGames.filter(row=>row[0]!==label).slice(0,6),code,key):type==='vip'?vipCards(vipLevels.filter(row=>row[0]!==label).slice(0,4),code):sportCards(sports.filter(item=>item!==label).slice(0,6),code);
  return `<!doctype html>
<html lang="${l.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | stakebonus.co</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${site.domain}${detailHref('en',type,label)}">
${detailLangLinks(type,label)}
<meta property="og:type" content="article"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${og}">
<link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css">
<script type="application/ld+json">${detailSchema(code,type,label,title,description,faqs)}</script>
</head><body>
<header class="site-header"><a class="brand" href="/${code}/" aria-label="Stake Bonus"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">${esc(uiText[code].menu)}</button><nav id="nav">${nav.map(([k,t])=>`<a href="${hrefFor(code,k)}">${esc(t)}</a>`).join('')}</nav><a class="header-cta" href="${partnerHref(code)}" ${partnerAttrs}>${esc(l.cta)}</a><details class="language"><summary>${esc(l.name)}</summary><div>${detailLocaleLinks(code,type,label)}</div></details></header>
<main>
<section class="detail-hero"><div><p class="eyebrow">Stake ${esc(categoryTitle)}</p><h1>${esc(title)}</h1><p>${esc(detailCopy(label,0))}</p><div class="hero-actions">${registerLink(code)}<a class="button secondary" href="${hrefFor(code,parentKey)}">${esc(categoryTitle)}</a></div></div>${visual}</section>
${decisionCta(code,label)}
<section class="section compact"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(frame[0])} ${esc(label)}</h2><p>${esc(detailCopy(label,1))}</p></div>${table([ui[20],ui[21]],facts)}</section>
${sectionHeadings.map((heading,i)=>`<section class="section content-section" id="detail-${i}"><div class="section-head"><p class="eyebrow">${esc(code==='ru'?label:terms[i%terms.length])}</p><h2>${esc(heading)}</h2><p>${esc(detailCopy(heading,i+2))}</p></div><div class="feature-grid">${terms.slice(1,4).map((term,j)=>`<article class="feature-card"><h3>${esc(code==='ru'?ruCardHeadings[j]:term)}</h3><p>${esc(code==='ru'?ruDetailParagraph(type,label,entity,i+j+3):sectionCopy(code,term,[term,...terms],i+j+3))}</p><ul>${terms.slice(j+3,j+6).map(item).join('')}</ul></article>`).join('')}</div>${i%2===1?decisionCta(code,label):''}</section>`).join('')}
<section class="section"><div class="section-head"><p class="eyebrow">Stake</p><h2>${esc(ui[17])}: ${esc(categoryTitle)}</h2></div>${related}${decisionCta(code,label)}</section>
<section class="section"><div class="section-head"><p class="eyebrow">FAQ</p><h2>${esc(ui[15])}: ${esc(label)}</h2></div>${faqs.map((f,i)=>`<details ${i===0?'open':''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</section>
<section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(l.banner)}</h2>${registerLink(code,'button light')}</section>
</main><div class="mobile-register">${registerLink(code,'button primary')}</div>
<footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav">${site.pages.slice(1).map(([k])=>`<a href="${hrefFor(code,k)}">${esc(l.titles[pageMap[k].index])}</a>`).join('')}</div><div class="footer-langs">${detailLocaleLinks(code,type,label)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script>
</body></html>`;
}

function renderPage(code,key){
  const l = languages[code];
  const ui = uiText[code];
  const p = pageMap[key];
  const title = l.titles[p.index];
  const terms=termsFor(code,key,l,deepUi[code]);
  const description = `${title}: ${terms.slice(0,5).join(', ')}. ${l.lead}`.slice(0,190);
  const faqs = Array.from({length:12},(_,i)=>({q:faqQuestion(code,terms[i%terms.length],i),a:richParagraph(code,key,title,terms[i%terms.length],i)}));
  const canonical = `${site.domain}${hrefFor(code,key)}`;
  const home = key === 'home';
  const nav = [['casino',l.nav.casino],['bonus',l.nav.bonus],['crypto',l.nav.crypto],['originals',l.nav.games],['vip',l.nav.vip],['sports',l.nav.sports]];
  const banner = `/assets/banners/${code}-hero.webp`;
  const mobile = `/assets/banners/${code}-mobile.webp`;
  const og = `${site.domain}/assets/banners/${code}-og.webp`;
  return `<!doctype html>
<html lang="${l.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)} | stakebonus.co</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${site.domain}/en/">
${langLinks(key)}
<meta property="og:type" content="website"><meta property="og:site_name" content="Stake Bonus"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og}"><meta property="og:image:type" content="image/webp"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(l.banner)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${og}"><meta name="twitter:image:alt" content="${esc(l.banner)}">
<link rel="icon" type="image/png" href="/assets/stake-logo.png"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/intent.css"><link rel="stylesheet" href="/content.css"><link rel="stylesheet" href="/language.css">
<script type="application/ld+json">${schema(code,key,title,description,faqs)}</script>
</head><body>
<header class="site-header"><a class="brand" href="/${code}/" aria-label="Stake Bonus"><img src="/assets/stake-wordmark.png" width="122" height="48" alt="Stake"></a><button class="menu" aria-expanded="false" aria-controls="nav">${esc(ui.menu)}</button><nav id="nav">${nav.map(([k,t])=>`<a href="${hrefFor(code,k)}">${esc(t)}</a>`).join('')}</nav><a class="header-cta" href="${partnerHref(code)}" ${partnerAttrs}>${esc(l.cta)}</a><details class="language"><summary>${esc(l.name)}</summary><div>${localeLinks(key)}</div></details></header>
<main>
<section class="hero"><div class="hero-copy"><p class="eyebrow">Stake Casino</p><h1>${esc(title)}</h1><p>${esc(home ? l.lead : sectionCopy(code,title,terms,1))}</p><div class="hero-actions">${registerLink(code)}<a class="button secondary" href="${hrefFor(code,'crypto')}">${esc(l.nav.crypto)}</a></div><div class="trust-row"><span>BTC</span><span>ETH</span><span>USDT</span><span>SOL</span><span>DOGE</span></div></div><a class="hero-banner" href="${partnerHref(code)}" ${partnerAttrs} aria-label="${esc(l.banner)}"><picture><source media="(max-width:700px)" srcset="${mobile}"><img src="${banner}" width="1600" height="900" alt="${esc(l.banner)}" fetchpriority="high"></picture></a></section>
<section class="ticker" aria-label="Stake"><div>${ui.ticker.map(text=>`<span>${esc(text)}</span>`).join('')}</div></section>
${home ? homeContent(code) : intentContent(code,key,title)}
<section class="final-cta"><img src="/assets/stake-wordmark.png" alt="Stake" width="240"><h2>${esc(l.banner)}</h2>${registerLink(code,'button light')}</section>
</main>
<div class="mobile-register">${registerLink(code,'button primary')}</div>
<footer><div class="footer-brand"><img src="/assets/stake-wordmark.png" alt="Stake" width="140"><p>stakebonus.co</p></div><div class="footer-nav">${site.pages.slice(1).map(([k])=>`<a href="${hrefFor(code,k)}">${esc(l.titles[pageMap[k].index])}</a>`).join('')}</div><div class="footer-langs">${localeLinks(key)}</div><p class="copyright">© 2026 stakebonus.co</p></footer><script src="/app.js" defer></script>
</body></html>`;
}

async function write(rel, content){ const file=path.join(dist,rel); await fs.mkdir(path.dirname(file),{recursive:true}); await fs.writeFile(file,content); }
await fs.rm(dist,{recursive:true,force:true}); await fs.mkdir(dist,{recursive:true});
await fs.cp(publicDir,dist,{recursive:true});

for (const code of Object.keys(languages)) for (const [key,slug] of site.pages) await write(`${code}/${slug ? `${slug}/` : ''}index.html`,renderPage(code,key));
for (const code of Object.keys(languages)) {
  for (const game of allGames) await write(`${code}/games/${assetSlug(game[0])}/index.html`,renderDetailPage(code,'games',game));
  for (const level of vipLevels) await write(`${code}/vip/${assetSlug(level[0])}/index.html`,renderDetailPage(code,'vip',level));
  for (const sport of sports) await write(`${code}/sports/${assetSlug(sport)}/index.html`,renderDetailPage(code,'sports',sport));
}

const deviceLanguageRedirect = `(()=>{const supported=${JSON.stringify(Object.keys(languages))};const aliases={ro:'ro-md',mo:'ro-md'};const requested=navigator.languages?.length?navigator.languages:[navigator.language||'en'];let locale='en';for(const raw of requested){const code=String(raw).toLowerCase();const exact=supported.find(item=>code===item||code.startsWith(item+'-'));const base=code.split('-')[0];const match=exact||aliases[base]||supported.find(item=>item===base);if(match){locale=match;break}}location.replace('/'+locale+'/')})();`;
await write('index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stake Casino Bonus | stakebonus.co</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${site.domain}/en/"><link rel="alternate" hreflang="x-default" href="${site.domain}/en/">${langLinks('home')}<link rel="icon" href="/assets/stake-logo.png"><style>html,body{margin:0;min-height:100%;background:#061b23}body{display:grid;place-items:center}.redirect-logo{width:180px;height:auto;opacity:.9}</style><script>${deviceLanguageRedirect}</script><noscript><meta http-equiv="refresh" content="0;url=/en/"></noscript></head><body><img class="redirect-logo" src="/assets/stake-wordmark.png" width="180" height="69" alt="Stake"></body></html>`);

const urls = Object.keys(languages).flatMap(code=>[
  ...site.pages.map(([key])=>site.domain+hrefFor(code,key)),
  ...allGames.map(game=>site.domain+detailHref(code,'games',game[0])),
  ...vipLevels.map(level=>site.domain+detailHref(code,'vip',level[0])),
  ...sports.map(sport=>site.domain+detailHref(code,'sports',sport))
]);
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc><lastmod>2026-10-21</lastmod></url>`).join('')}</urlset>`);
await write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
console.log(`Built ${urls.length} indexable URLs across ${Object.keys(languages).length} locales`);


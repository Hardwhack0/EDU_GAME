/* Data hry Kyber-detektiv: kviz (vstupni/zaverecny test), pripady a zlata pravidla */
window.GAME_DATA = {
  quiz: [
    {
      id: "q1", topic: "Rozpoznání phishingu",
      q: "Co je nejtypičtější znak podvodné zprávy (phishingu)?",
      o: ["Naléhavost a výhrůžka („do 24 hodin, jinak…“)", "Zpráva je napsaná česky", "Obsahuje logo firmy", "Přišla ve všední den"],
      a: 0,
      why: "Podvodníci tlačí na čas, protože ve stresu přestaneme přemýšlet. Logo i jazyk se dají snadno okopírovat."
    },
    {
      id: "q2", topic: "Kontrola odkazů",
      q: "Která adresa opravdu patří České poště?",
      o: ["ceskaposta.cz.doplatek-info.com", "www.ceskaposta.cz", "ceska-posta.balik-info.top", "ceskaposta-online.shop"],
      a: 1,
      why: "Doménu čti od první lomítka (nebo konce adresy) směrem doleva: skutečný web je poslední dvojice „název.koncovka“. U ostatních možností je „ceskaposta.cz“ jen předpona cizí domény."
    },
    {
      id: "q3", topic: "Sociální inženýrství",
      q: "Volá vám „pracovník banky“ a chce po vás kód z právě doručené SMS, „aby ochránil váš účet“. Co uděláte?",
      o: ["Kód nadiktuji, banka přece ví, co dělá", "Zavěsím a zavolám sám na číslo z webu banky nebo ze zadní strany karty", "Řeknu jen první polovinu kódu", "Počkám, jestli zavolá znovu"],
      a: 1,
      why: "Banka po vás nikdy nebude chtít PIN, heslo ani kód z SMS. Zavěs a ověř to jiným kanálem, který si sám vybereš."
    },
    {
      id: "q4", topic: "Falešné e-shopy",
      q: "E-shop nabízí nový telefon za třetinu ceny, platit jde jen předem převodem a provozovatel není uveden. Co to nejspíš je?",
      o: ["Skvělá výprodejová akce", "Chyba v ceníku", "Podvodný e-shop", "Zboží z vyřazených skladů"],
      a: 2,
      why: "Cena „příliš dobrá, aby byla pravda“, nátlak na platbu předem a chybějící identita provozovatele jsou klasický vzorec podvodného obchodu."
    },
    {
      id: "q5", topic: "Sociální inženýrství",
      q: "Přijde vám zpráva: „Ahoj mami, rozbil jsem telefon, tohle je moje nové číslo. Pošli mi hned peníze.“ Co je správný první krok?",
      o: ["Pošlu peníze, je to přece moje dítě", "Odpovím a zeptám se na detaily", "Zavolám na jeho původní číslo nebo někomu z rodiny", "Zprávu přepošlu kamarádům"],
      a: 2,
      why: "Ověř si identitu jiným kanálem než tím, kterým přišla žádost. Pomáhá i dohodnuté rodinné „heslo“, které zná jen rodina."
    },
    {
      id: "q6", topic: "Ochrana účtů",
      q: "K čemu slouží dvoufázové ověření (2FA)?",
      o: ["Zrychluje přihlášení", "I při úniku hesla se útočník bez druhého faktoru nepřihlásí", "Chrání před viry v počítači", "Šifruje e-maily"],
      a: 1,
      why: "2FA přidává druhý důkaz totožnosti (aplikace, klíč, SMS). Samotné odcizené heslo pak útočníkovi nestačí."
    },
    {
      id: "q7", topic: "Ochrana účtů",
      q: "Které heslo je nejlepší?",
      o: ["Jarda1985!", "Heslo123", "Dlouhá, jedinečná fráze, nejlépe uložená ve správci hesel", "Stejné heslo všude, ať si ho pamatuju"],
      a: 2,
      why: "Délka a jedinečnost jsou důležitější než „složitost“. Stejné heslo všude znamená, že jeden únik odemkne všechno."
    },
    {
      id: "q8", topic: "Kontrola odkazů",
      q: "Jak zjistíš, kam odkaz opravdu vede, než na něj klikneš?",
      o: ["Podle barvy tlačítka", "Najedu myší (na mobilu odkaz podržím) a přečtu si doménu", "Podle toho, jak dlouhý je text odkazu", "Nedá se to zjistit"],
      a: 1,
      why: "Zobrazený text odkazu může být cokoli. Skutečný cíl vidíš po najetí myší nebo po dlouhém stisku na mobilu."
    }
  ],

  cases: [
    {
      id: "posta", no: 1, icon: "📦", scam: true,
      title: "Případ zadrženého balíku",
      brief: "Klientka dostala e-mail od „České pošty“. Prý jí zadrželi balík kvůli doplatku. Je to pravda? Označ všechno podezřelé a pak rozhodni.",
      technique: "Phishing e-mailem",
      html: `<div class="mail">
  <div class="mail-head">
    <div><b>Od:</b> <span class="hot" data-id="sender">Česká pošta &lt;info@ceskaposta-balik.top&gt;</span></div>
    <div><b>Komu:</b> <span class="hot" data-id="to">klientka@seznam.cz</span></div>
    <div><b>Předmět:</b> Váš balík čeká na doplatek</div>
  </div>
  <div class="mail-body">
    <p><span class="hot" data-id="greet">Vážený zákazníku,</span></p>
    <p>váš balík č. <span class="hot" data-id="track">CP 4821 9937 CZ</span> nelze doručit, protože chybí doplatek <span class="hot" data-id="amount">29 Kč</span> za celní poplatek.</p>
    <p><span class="hot" data-id="urgency">Pokud nezaplatíte do 24 hodin, balík bude vrácen odesílateli a zničen!</span></p>
    <p><span class="hot fakebtn" data-id="link">Zaplatit doplatek</span></p>
    <p><span class="hot" data-id="typo">Děkujeme za pochopení a omlouváme se za nepříjemnosti které vznikli.</span></p>
    <p class="sig"><span class="hot" data-id="sig">Česká pošta, s.p. · Politických vězňů 909/4, Praha 1</span></p>
  </div>
</div>`,
      clues: [
        { id: "sender", red: true, peek: "Zobrazené jméno říká „Česká pošta“, ale skutečná adresa je info@ceskaposta-balik.top. Oficiální pošta píše z domény ceskaposta.cz.", why: "Jméno odesílatele lze napsat jakékoli. Rozhoduje doména za zavináčem." },
        { id: "greet", red: true, peek: "Oslovení „Vážený zákazníku“: žádné jméno, žádná souvislost s tvojí objednávkou.", why: "Hromadná rozesílka bez konkrétního jména je varovný signál (samostatně slabý, ale v kombinaci s ostatními dává smysl)." },
        { id: "amount", red: true, peek: "Doplatek je jen 29 Kč. Kdo by kvůli tak malé částce váhal?", why: "Malá částka je past: nejde o 29 Kč, ale o údaje z tvé platební karty, které zadáš na falešné stránce." },
        { id: "urgency", red: true, peek: "Lhůta 24 hodin a výhrůžka zničením zásilky.", why: "Časový tlak je hlavní zbraň podvodníků. Chtějí, abys nestihl přemýšlet." },
        { id: "link", red: true, peek: "Po najetí myší se ukáže skutečný cíl: https://ceskaposta.cz.platba-doplatek.top/pay. Doména je platba-doplatek.top, „ceskaposta.cz“ je jen předpona.", why: "Doménu čti od konce: skutečný web je to, co je těsně před prvním lomítkem." },
        { id: "typo", red: true, peek: "„nepříjemnosti které vznikli“ – chybí čárka a špatná shoda (správně: „které vznikly“).", why: "Často strojový překlad nebo nepozornost. Oficiální komunikace velkých firem bývá jazykově čistá." },
        { id: "to", red: false, peek: "Zpráva přišla na klientčinu běžnou adresu.", why: "Tuhle adresu má spousta lidí a podvodníci ji mají v hromadných seznamech. Nic to nedokazuje." },
        { id: "track", red: false, peek: "Číslo zásilky vypadá věrohodně.", why: "Vymyslet číslo ve správném formátu zvládne každý. Nesvědčí ani pro, ani proti." },
        { id: "sig", red: false, peek: "Název firmy a adresa sídla jsou skutečné.", why: "Právě proto je podvodníci zkopírovali. Podpis a logo se dají okopírovat za vteřinu." }
      ],
      lesson: "Neklikej na odkaz z e-mailu. Otevři oficiální web sám (napsáním adresy nebo ze záložky) nebo aplikaci pošty a zásilku zkontroluj tam. Skutečné doplatky se vždy objeví i tam."
    },
    {
      id: "sms", no: 2, icon: "💳", scam: true,
      title: "Případ zablokované karty",
      brief: "Klientovi přišla SMS z „banky“. Karta prý byla zablokována. Zhodnoť důkaz.",
      technique: "Smishing (phishing přes SMS)",
      html: `<div class="phone">
  <div class="phone-top">Zprávy</div>
  <div class="sms-from"><span class="hot" data-id="sender">+420 777 120 483</span> <small>(jméno ve vlákně: „BANKA-INFO“)</small></div>
  <div class="bubble">
    <p><span class="hot" data-id="greet">Dobrý den,</span></p>
    <p><span class="hot" data-id="pretext">vaše platební karta byla z důvodu podezřelé transakce zablokována.</span></p>
    <p>Odblokujte ji zde: <span class="hot link" data-id="link">https://bit.ly/banka-odblok3</span></p>
    <p><span class="hot" data-id="urgency">Do 2 hodin, jinak bude účet trvale uzavřen.</span></p>
    <p><span class="hot" data-id="secret">Na stránce zadejte číslo karty, PIN a kód z SMS.</span></p>
  </div>
  <div class="stamp-time"><span class="hot" data-id="time">Dnes 14:07</span></div>
</div>`,
      clues: [
        { id: "sender", red: true, peek: "Běžné mobilní číslo. Žádný ověřený název odesílatele banky.", why: "Banky píší z firemních čísel či ověřených názvů a zprávy najdeš i v jejich aplikaci. Soukromé číslo je varování." },
        { id: "pretext", red: true, peek: "„Podezřelá transakce“. Žádné detaily: kdy, kde, kolik.", why: "Vymyšlený problém má vyvolat strach. Skutečná banka uvádí konkrétní údaje a odkazuje do aplikace." },
        { id: "link", red: true, peek: "Odkaz je zkrácený (bit.ly), cíl není vidět.", why: "Banka nepoužívá zkracovače odkazů. Zkrácená adresa schovává pravý cíl." },
        { id: "urgency", red: true, peek: "Lhůta 2 hodiny a hrozba uzavřením účtu.", why: "Stejný trik jako vždy: tlak na čas." },
        { id: "secret", red: true, peek: "Chtějí číslo karty, PIN i kód z SMS.", why: "Tohle po vás banka NIKDY nebude chtít. Kdo má PIN a SMS kód, vyčistí účet." },
        { id: "greet", red: false, peek: "Zdvořilé „Dobrý den“.", why: "Slušná formulace nic nedokazuje. Podvodníci umí být zdvořilí." },
        { id: "time", red: false, peek: "Zpráva přišla v běžný pracovní čas.", why: "Čas doručení o pravosti nevypovídá." }
      ],
      lesson: "Zprávu smaž nebo nahlas (v ČR lze přeposlat na číslo 7726). Do banky vstupuj jen přes aplikaci nebo ručně napsanou adresu. Kód z SMS nikdy nikomu nesděluj."
    },
    {
      id: "banka", no: 3, icon: "🏦", scam: false,
      title: "Případ nového přihlášení",
      brief: "Klientovi přišel e-mail z banky o přihlášení z nového zařízení. Nejistota je velká. Je to útok, nebo ne? Pozor: nic nepodezřívej bezdůvodně.",
      technique: "Rozpoznání pravé zprávy (nebuď paranoidní)",
      html: `<div class="mail">
  <div class="mail-head">
    <div><b>Od:</b> <span class="hot" data-id="sender">Banka Horizont &lt;no-reply@bankahorizont.cz&gt;</span></div>
    <div><b>Komu:</b> klient@seznam.cz</div>
    <div><b>Předmět:</b> Nové přihlášení do internetového bankovnictví</div>
  </div>
  <div class="mail-body">
    <p><span class="hot" data-id="greet">Dobrý den, pane Nováku,</span></p>
    <p><span class="hot" data-id="info">dne 7. 12. v 18:42 jsme zaznamenali přihlášení z nového zařízení (iPhone, Praha).</span></p>
    <p><span class="hot" data-id="calm">Pokud jste to byli vy, nemusíte nic dělat.</span></p>
    <p><span class="hot" data-id="verify">Pokud ne, otevřete svou bankovní aplikaci nebo zavolejte na linku uvedenou na zadní straně vaší karty.</span></p>
    <p><span class="hot" data-id="warn">Nikdy vás nebudeme žádat o PIN, heslo ani kód z SMS e-mailem či telefonem.</span></p>
    <p class="sig">Banka Horizont · Zákaznická podpora</p>
  </div>
</div>`,
      clues: [
        { id: "sender", red: false, peek: "Doména za zavináčem je bankahorizont.cz, tedy oficiální doména banky (žádné cizí přípony).", why: "Doména sedí. Nic podezřelého." },
        { id: "greet", red: false, peek: "Oslovení jménem.", why: "Osobní oslovení je pozitivní signál (i když samo o sobě nestačí, tady zapadá do celku)." },
        { id: "info", red: false, peek: "Konkrétní čas, zařízení i místo.", why: "Konkrétní informace, které si můžeš ověřit. Podvodné zprávy bývají mlhavé." },
        { id: "calm", red: false, peek: "Žádný tlak: „nemusíte nic dělat“.", why: "Chybí hrozba i lhůta, což je opak phishingu." },
        { id: "verify", red: false, peek: "Ověření jiným kanálem: aplikace nebo číslo na kartě. Žádný odkaz v e-mailu.", why: "Přesně takhle to má vypadat. Zpráva tě posílá na tebou zvolený kanál, ne na odkaz." },
        { id: "warn", red: false, peek: "Banka upozorňuje, že nikdy nechce PIN ani kód.", why: "Správné varování, které podvodníci nikdy nepíšou." }
      ],
      lesson: "Dobrý detektiv nepodezřívá všechno. Pravá zpráva: správná doména, konkrétní údaje, žádný tlak, žádný odkaz ani žádost o citlivé údaje a ověření vlastním kanálem. Cílem není nedůvěra ke všemu, ale umět rozlišit."
    },
    {
      id: "eshop", no: 4, icon: "🛒", scam: true,
      title: "Případ nejlevnějšího telefonu",
      brief: "Klient našel v reklamě telefon za třetinu ceny a chce platit hned. Než zaplatí, zavolal tobě. Prověř e-shop.",
      technique: "Falešný e-shop",
      html: `<div class="shop">
  <div class="shop-bar"><span class="hot" data-id="domain">https://levne-telefony-akce.shop</span></div>
  <div class="shop-body">
    <div class="prod-img">📱</div>
    <div>
      <h3>Telefon ProMax 256 GB</h3>
      <p class="price"><span class="hot" data-id="price">3 990 Kč</span> <s>29 990 Kč</s></p>
      <p><span class="hot" data-id="timer">⏱ Akce končí za 00:14:32 · Skladem poslední 1 kus!</span></p>
      <p><span class="hot" data-id="ship">🚚 Doprava zdarma</span></p>
      <p><span class="hot" data-id="spec">6,7" displej · 256 GB · 48 Mpx foťák</span></p>
      <p><span class="hot" data-id="pay">Platba: pouze předem převodem na účet. Kartou ani dobírkou nelze.</span></p>
      <p><span class="hot" data-id="reviews">★★★★★ 214 recenzí – všechny pětihvězdičkové</span></p>
    </div>
  </div>
  <div class="shop-foot"><span class="hot" data-id="ico">Provozovatel: neuveden · IČO: neuvedeno</span> · <span class="hot" data-id="return">Vrácení zboží do 14 dnů</span></div>
</div>`,
      clues: [
        { id: "domain", red: true, peek: "Doména „levne-telefony-akce.shop“ byla podle veřejného rejstříku zaregistrována před 3 dny.", why: "Seriózní obchod nevznikne ze dne na den. Stáří domény se dá zjistit ve WHOIS." },
        { id: "price", red: true, peek: "Cena 3 990 Kč místo 29 990 Kč (−87 %).", why: "Cena výrazně pod trhem je klasický lákadlo. Když to vypadá moc dobře, není to pravda." },
        { id: "timer", red: true, peek: "Odpočet 14 minut a „poslední kus“.", why: "Umělý časový tlak: stejný trik jako u phishingu." },
        { id: "pay", red: true, peek: "Jen platba předem převodem. Žádná karta, žádná dobírka.", why: "Bez možnosti reklamace přes kartu či dobírku jsou peníze pryč. Podvodníci žádají platby, které nejdou vrátit." },
        { id: "reviews", red: true, peek: "214 recenzí, všechny pět hvězd, všechny z jednoho dne.", why: "Falešné recenze. Hledej hodnocení i na nezávislých webech (Heureka, Google), ne jen na stránce obchodu." },
        { id: "ico", red: true, peek: "Žádný provozovatel, žádné IČO, žádná adresa.", why: "V ČR musí e-shop uvádět identitu provozovatele. IČO si ověříš v ARES." },
        { id: "ship", red: false, peek: "Doprava zdarma.", why: "Běžné i u pravých obchodů. Nic neříká." },
        { id: "spec", red: false, peek: "Popis parametrů telefonu.", why: "Parametry si podvodník opíše od konkurence. Neříkají nic o důvěryhodnosti." },
        { id: "return", red: false, peek: "Vrácení do 14 dnů.", why: "Takovou větu má i podvodný web, ale bez provozovatele ji nelze uplatnit. Nesvědčí ani pro, ani proti." }
      ],
      lesson: "Před nákupem: stáří domény (WHOIS), IČO v ARES, recenze mimo web obchodu a možnost platit kartou nebo dobírkou. Cena „příliš dobrá“ je poplach, ne výhoda."
    },
    {
      id: "mama", no: 5, icon: "💬", scam: true,
      title: "Případ „Ahoj mami“",
      brief: "Paní Dvořákové napsal „syn“ z neznámého čísla. Zhodnoť konverzaci dřív, než pošle peníze.",
      technique: "Sociální inženýrství („Ahoj mami“)",
      html: `<div class="chat">
  <div class="chat-top"><span class="hot" data-id="num">Neznámé číslo +420 608 555 019</span></div>
  <div class="msg in"><span class="hot" data-id="hi">Ahoj mami! 😊</span></div>
  <div class="msg in"><span class="hot" data-id="newnum">Rozbil jsem si telefon, tohle je moje nové číslo, to staré už nepoužívej.</span></div>
  <div class="msg in"><span class="hot" data-id="money">Můžeš mi teď hned poslat 12 400 Kč na účet kamaráda? Musím zaplatit fakturu a nemám přístup do banky.</span></div>
  <div class="msg in"><span class="hot" data-id="nocall">Nevolej mi, nemůžu mluvit, píšu z práce.</span></div>
  <div class="msg in"><span class="hot" data-id="secret">Neříkej to tátovi, udělá z toho vědu 🙈</span></div>
  <div class="chat-time"><span class="hot" data-id="time">Dnes 21:03</span></div>
</div>`,
      clues: [
        { id: "num", red: true, peek: "Číslo není uložené v kontaktech a nic nenasvědčuje tomu, že patří synovi.", why: "Žádost o důvěru z neznámého čísla je základ tohoto podvodu." },
        { id: "newnum", red: true, peek: "„Tohle je moje nové číslo, to staré už nepoužívej.“", why: "Podvodník tě odřezává od původního čísla, kde by sis identitu ověřila." },
        { id: "money", red: true, peek: "Peníze na účet „kamaráda“, ne na jeho vlastní.", why: "Platba na cizí účet a spěch jsou varovné. Skutečný syn by měl i jiné možnosti." },
        { id: "nocall", red: true, peek: "„Nevolej mi, nemůžu mluvit.“", why: "Podvodníci se vyhýbají hlasu, protože by se prozradili." },
        { id: "secret", red: true, peek: "„Neříkej to tátovi.“", why: "Utajení má izolovat oběť od lidí, kteří by ji zastavili." },
        { id: "hi", red: false, peek: "Familiární oslovení a smajlík.", why: "Tón dokážou napodobit. Neznamená, že píše skutečný syn." },
        { id: "time", red: false, peek: "Večerní čas.", why: "Čas zprávy nic nedokazuje." }
      ],
      lesson: "Zavolej na původní číslo syna nebo někomu z rodiny. Dohodněte se na rodinném „hesle“, které zná jen rodina. Žádné peníze, dokud si identitu neověříš jiným kanálem."
    }
  ],

  rules: [
    "Zastav se. Naléhavost a výhrůžky jsou zbraň podvodníka.",
    "Čti doménu od konce, těsně před prvním lomítkem. Zobrazené jméno odesílatele nic neznamená.",
    "PIN, heslo ani kód z SMS nesděluj nikdy a nikomu. Banka je nechce.",
    "Ověřuj jiným kanálem: zavolej na číslo z oficiálního webu nebo z karty, ne na to ze zprávy.",
    "Příliš dobré, aby to byla pravda? Není to pravda.",
    "Zapni dvoufázové ověření a používej správce hesel s dlouhými unikátními hesly."
  ]
};

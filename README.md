# 🔍 Kyber-detektiv

Detektivní vzdělávací hra o **rozpoznávání online podvodů** (phishing, falešné SMS od banky, falešné e-shopy, podvod „Ahoj mami“).
Čisté **HTML + CSS + JavaScript**, žádné knihovny, žádný server. Stačí otevřít `index.html`.

**▶ Hrát:** `https://<uživatel>.github.io/<repozitář>/` _(odkaz doplním po nasazení na GitHub Pages)_

---

## 1. Záměr: proč právě tohle téma

Online podvody jsou dnes jedním z nejběžnějších typů kriminality a oběťmi se stávají i chytří lidé. Podvodníci totiž neútočí na techniku, ale na **emoce a spěch**. Přitom jde o dovednost, kterou se dá naučit: stačí znát pár opakujících se vzorců (falešná doména, tlak na čas, žádost o PIN, příliš dobrá cena).

Tradiční školení („přečti si seznam rad“) se rychle zapomene. Proto je hra postavená jako **detektivka**: hráč nedostane poučku, ale *důkaz* (e-mail, SMS, e-shop, chat), který musí sám vyšetřit.

## 2. Jak hra funguje

| Fáze | Co hráč dělá | K čemu slouží |
|---|---|---|
| **Vstupní test** | 8 otázek, bez zpětné vazby | změří, co hráč umí předem |
| **5 spisů** | Klikáním označuje podezřelé části důkazu a rozhodne: *podvod / v pořádku* | učení praxí, zpětná vazba ke každé stopě |
| **Závěrečný výslech** | Stejných 8 otázek (jiné pořadí odpovědí) se zpětnou vazbou | změří pokrok |
| **Závěrečná zpráva** | Hodnost, přesnost, porovnání před/po | motivace a vyhodnocení |

### Spisy

1. 📦 **Zadržený balík**: phishingový e-mail „od pošty“ (falešná doména, malá částka, tlak na čas)
2. 💳 **Zablokovaná karta**: SMS „od banky“ (zkrácený odkaz, žádost o PIN a kód z SMS)
3. 🏦 **Nové přihlášení**: *pravá* zpráva od banky. Hráč se učí **nebýt paranoidní**
4. 🛒 **Nejlevnější telefon**: falešný e-shop (nová doména, platba jen předem, falešné recenze, chybí IČO)
5. 💬 **„Ahoj mami“**: sociální inženýrství přes chat

## 3. Zábavnost (herní prvky)

- **Detektivní příběh a styl**: kancelář, složky se spisy, razítka, lupa, hodnosti od „Stážisty“ po „Komisaře“.
- **Aktivní vyšetřování**: hráč sám klepe na části důkazu. Lupa mu u každé části ukáže detail (skutečný odkaz, stáří domény…). Důkazy jsou věrné maketám reálných zpráv.
- **Past na paranoiky**: spis č. 3 je pravá zpráva a za zbytečné obviňování se body ztrácejí. Hra učí rozlišovat, ne jen všechno odmítat.
- **Hra se ztrátou i ziskem**: body za správné stopy, srážka za falešné poplachy, volitelná nápověda s cenou.
- **Krátké kolo**: celé se dá dohrát za 10–15 minut, spisy jdou v libovolném pořadí i opakovat.

## 4. Měřitelnost pokroku poznání

Hra měří učení třemi nezávislými způsoby:

1. **Test před a po (pre/post test).** Hráč odpovídá na stejných 8 otázek před hrou a po ní. Výsledkem je **přímé číslo posunu** (např. 3/8 → 7/8, „+4“). Otázky jsou rozdělené do témat (rozpoznání phishingu, kontrola odkazů, sociální inženýrství, falešné e-shopy, ochrana účtů), takže je vidět, **ve kterém tématu** se hráč zlepšil.
   - V testu před hrou hráč **nedostává správné odpovědi**, aby je neznal předem. V závěrečném výslechu je vidí s vysvětlením.
2. **Přesnost vyšetřování v praxi.** U každého spisu se počítá, kolik ze skutečných stop (*red flags*) hráč našel, kolik měl falešných poplachů a zda správně rozhodl. Z toho vzniká skóre spisu a celková **přesnost v procentech**. Hráč tak prokazuje dovednost, ne jen znalost.
3. **Zpětná vazba u každé stopy.** Po každém spisu se ukáže, co hráč našel, přehlédl, nebo označil zbytečně, vždy s vysvětlením *proč*. Spis lze opakovat a hra si ponechá nejlepší výsledek.

Výsledek se zobrazí v závěrečné zprávě (včetně tlačítka „Zkopírovat výsledek“). Postup se ukládá lokálně v prohlížeči (`localStorage`), nic se nikam neodesílá.

> Upřímné omezení: jde o krátký 8otázkový test a stejné otázky před/po (nelze vyloučit krátkodobé zapamatování). Pro seriózní výzkum by bylo vhodné mít dvě různé sady otázek a odstup mezi testy.

## 5. Hlavní poučení (obsah „Zlatých pravidel“)

1. Zastav se. Naléhavost a výhrůžky jsou zbraň podvodníka.
2. Čti doménu od konce, těsně před prvním lomítkem.
3. PIN, heslo ani kód z SMS nesděluj nikdy a nikomu.
4. Ověřuj jiným kanálem, než kterým zpráva přišla.
5. Příliš dobré, aby to byla pravda? Není to pravda.
6. Zapni dvoufázové ověření a používej správce hesel.

## 6. Technické řešení

```
index.html   – kostra stránky
style.css    – vzhled (noir/detektivní, responzivní, funguje i na mobilu)
data.js      – obsah: kvízové otázky, spisy (důkazy + stopy + vysvětlení), pravidla
game.js      – herní logika: kvíz, hra, bodování, ukládání, závěrečná zpráva
```

- Bez frameworku a bez závislostí, žádné externí fonty ani požadavky na síť.
- **Obsah je oddělený od kódu** (`data.js`). Nový spis se přidá tím, že se do `cases` připíše objekt s HTML důkazem, v němž jsou klikací části `<span class="hot" data-id="…">`, a seznam `clues` (zda je stopa podvodná, co ukáže lupa a vysvětlení).
- Přístupnost: klikací části jdou ovládat i klávesnicí (Tab, Enter/Mezerník).
- Všechny firmy, adresy, čísla a zprávy ve hře jsou **vymyšlené** a slouží jen k výuce.

## 7. Spuštění a nasazení

Lokálně: otevřít `index.html` v prohlížeči.

GitHub Pages: *Settings → Pages → Deploy from a branch → `main` / `(root)`*. Po chvíli bude hra na `https://<uživatel>.github.io/<repozitář>/`.

## 8. Možná rozšíření

- Další spisy (vishing – telefonní podvody, falešné investice, podvodné příznivé zprávy na sociálních sítích).
- Druhá, odlišná sada testových otázek pro čistší měření.
- Úrovně obtížnosti (např. dokonalejší padělky bez překlepů).

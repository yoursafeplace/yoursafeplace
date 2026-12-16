# (Y)our safe place – weboldal

Ez a mappa a (Y)our safe place teljes weboldala. A Netlify építi fel és teszi közzé, a tartalmat pedig a beépített szerkesztőfelületen (`/admin`) tudod módosítani, kódolás nélkül.

## Első beállítás (egyszer kell megcsinálni)

1. **Netlify összekötése a GitHubbal**
   Netlify → *Add new project* → *Import an existing project* → *GitHub* → engedélyezd a hozzáférést → válaszd a `yoursafeplace` tárolót → *Deploy*.
   A build-beállításokat a Netlify magától kiolvassa a `netlify.toml` fájlból, nem kell módosítanod.

2. **Bejelentkezés bekapcsolása a szerkesztőhöz**
   Az oldal beállításaiban: *Identity* → *Enable Identity*.
   - *Registration* → állítsd *Invite only*-ra (így csak az léphet be, akit meghívsz).
   - *Services* → *Git Gateway* → *Enable*.

3. **Hívd meg magad**
   *Identity* → *Invite users* → írd be a saját e-mail-címed. A levélben lévő linkre kattintva állíts be jelszót.

4. **Űrlapértesítések**
   *Forms* → itt látod a beérkező feliratkozásokat, kvízeredményeket és névtelen kérdéseket. A *Form notifications* résznél beállíthatod, hogy e-mailt kapj minden új kérdésről.

5. **Saját domain** (amikor megvan)
   *Domain management* → *Add a domain* → kövesd a lépéseket.

## Mindennapi használat: `https://a-te-oldalad/admin`

- **⚙️ Beállítások → Oldalak be- és kikapcsolása**: pipáld ki vagy be az oldalakat. A kikapcsolt oldal eltűnik a menüből, és a címe sem lesz elérhető. Itt adhatod meg a Cal.com foglaló linkjét is.
- **⚙️ Beállítások → Visszajelzések**: új visszajelzés felvétele a főoldalra és a beszélgetés oldalra.
- **📅 Események**: *Új esemény* → töltsd ki és mentsd (*Publish*). A dátum alapján magától a közelgő vagy a korábbi események közé kerül. Lezajlott eseménynél tölts fel fotót és írj rövid beszámolót.
- **✍️ Blog**: új bejegyzés írása, borítóképpel. A *Kiemelt* pipával kerül a blog tetejére.
- **💬 Kérdezz tőlem – válaszok**: a Netlify *Forms* alatt beérkezett kérdést másold ide (név és felismerhető részletek nélkül), írd meg a válaszod, és mentsd.

Mentés után kb. 1–2 perc, mire a változás megjelenik az élő oldalon.

> Ha egy esemény dátuma elmúlt, a „Közelgő” listából magától eltűnik. A „Korábbi események” közé a következő mentéskor kerül át – vagy a Netlify *Deploys* oldalán a *Trigger deploy* gombbal azonnal.

## A mintatartalmak

A `[MINTA]` jelölésű esemény, blogbejegyzés és kérdés csak példa – az adminban írd át vagy töröld őket.

## Publikálás előtt

- Töltsd ki az **Adatkezelési tájékoztató** rózsaszínnel kiemelt részeit, és az **ÁSZF** szövegét (érdemes szakemberrel átnézetni).
- A Rólam oldalon írd meg a saját történeted (a `src/oldalak/rolam.njk` fájlban, vagy kérj hozzá segítséget).

## Fejlesztőknek

Eleventy (11ty) + Decap CMS. Helyi futtatás: `npm install`, majd `npm start`.

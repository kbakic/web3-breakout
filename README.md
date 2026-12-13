# Breakout

Jednostavna Breakout igra napravljena u HTML5 Canvasu, bez vanjskih biblioteka.

## Git repozitorij

https://github.com/kbakic/web3-breakout

## Web adresa igre

https://web3-breakout.onrender.com/

## Implementirane funkcionalnosti

- Canvas fiksne veličine 960 x 600 (ne mijenja se s veličinom prozora), crna pozadina i bijeli rub od 5 px.
- Početni ekran: "BREAKOUT" (bijelo, bold, 36px Verdana) na sredini canvasa, a 10 px ispod njega "Press SPACE to begin" (bijelo, bold italic, 18px).
- Igra počinje pritiskom na SPACE.
- 50 cigli u 5 redova po 10. Razmak između cigli je 30 px vodoravno i 15 px okomito. Boje redova su redom (153,51,0), (255,0,0), (255,153,204), (0,255,0) i (255,255,153).
- Palica (100 x 14, svijetlosiva) pri dnu canvasa. Miče se strelicama lijevo i desno (ili A i D) i ne može izaći iz canvasa.
- Loptica je mali svijetli kvadrat (12 x 12). Kreće sa sredine palice, nasumično gore lijevo ili gore desno pod kutom od 45°.
- Cigle, palica i loptica imaju 3D sjenčanje rubova (svjetliji rub gore i lijevo, tamniji dolje i desno). Sve se crta na canvasu, bez slika.
- Loptica se odbija od lijevog, desnog i gornjeg ruba, od palice i od cigli. Pogođena cigla nestaje.
- Brzina loptice je ista sve do prvog udara u kut cigle. Udarac u kut je ubrzava za 10 % (najviše do 600 px/s).
- Broj cigli (BRICK_COUNT) i početna brzina loptice (INITIAL_BALL_SPEED) su konstante u js/constants.js.
- Svaka razbijena cigla je 1 bod.
- Bodovi se ispisuju 20 px od lijevog i 20 px od gornjeg ruba (poravnato lijevo). Rekord se ispisuje 100 px od desnog i 20 px od gornjeg ruba (poravnato desno).
- Rekord se sprema u localStorage i ostaje nakon zatvaranja preglednika.
- Kad loptica ispadne kroz dno, na sredini piše "GAME OVER" (žuto, bold, 40px).
- Kad su sve cigle razbijene, na sredini piše "YOU WIN!" (isti stil).
- Kretanje ovisi o proteklom vremenu, pa igra ide jednako brzo na monitorima od 60 Hz i 144 Hz.
- Dodatno: kratki zvukovi (Web Audio API) za palicu, zid, cigle, udar u kut, početak, pobjedu i kraj igre.
- Kod je podijeljen u više datoteka: index.html, style.css i js/ (constants, draw, sound, bricks, paddle, ball, game). Deklaracije i pozivi su komentirani.

## Neimplementirane obavezne funkcionalnosti

Nema, sve obavezne funkcionalnosti su implementirane.

## Napomene

- Sve je uspješno implementirano.
- Zadatak ne kaže koliko se brzina mijenja kod udara u kut cigle. Odabrano je +10 % po udaru, uz najveću brzinu od 600 px/s da igra ostane igriva. Kod ostalih udara mijenja se samo smjer, a brzina ostaje ista.
- Udar u kut prepoznaje se tako da je loptica ušla u ciglu otprilike jednako po x i po y (razlika manja od 2 px).
- U jednom frameu loptica može razbiti najviše jednu ciglu.
- Nakon GAME OVER ili YOU WIN! za novu igru treba ponovno učitati stranicu (F5).

## Pokretanje i testiranje

Pokretanje:

- Otvoriti web adresu igre iznad, ili
- preuzeti repozitorij i dvaput kliknuti na index.html (nije potreban server).

Kontrole:

- SPACE: početak igre
- strelica lijevo / A: palica lijevo
- strelica desno / D: palica desno

Testiranje:

- Početni ekran: nakon učitavanja vidi se naslov i uputa. SPACE pokreće igru.
- Loptica: nekoliko puta osvježiti stranicu i pokrenuti igru. Loptica nasumično ide lijevo ili desno pod 45°.
- Odbijanje: loptica se odbija od zidova, palice i cigli, a pogođena cigla nestane i doda se 1 bod.
- GAME OVER: pustiti lopticu da padne pored palice.
- Rekord: odigrati igru, osvježiti stranicu i ponovno pokrenuti igru. Rekord ostaje. Može se vidjeti i u DevTools, Application, Local Storage (ključ breakoutHighScore).
- YOU WIN!: za brže testiranje, nakon pokretanja igre u konzolu (F12) upisati:

  ```js
  bricks.forEach((b, i) => { if (i > 0) b.alive = false; }); score = 49;
  ```

  Ostaje samo jedna cigla, a kad je loptica pogodi, ispisuje se YOU WIN!.

# II. dio: HTTP/2 na nginxu

## Datoteke

Sve je u mapi `nginx/`:

- `nginx.conf` - konfiguracija nginx poslužitelja (HTTPS na portu 443, HTTP/2 uključen)
- `http2.har` i `http2.jpg` - učitavanje igre s uključenim HTTP/2
- `no_http2.har` i `no_http2.jpg` - učitavanje igre bez HTTP/2 (samo HTTP/1.1)

## Napomene

- Sve je uspješno implementirano.
- Korišten je nginx 1.30.9 za Windows. Igra je kopirana u `html/lab3` i otvarana na `https://localhost/lab3/`.
- Certifikat je samopotpisan, napravljen OpenSSL-om:

  ```
  openssl req -x509 -newkey rsa:2048 -nodes -keyout localhost.key -out localhost.crt -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost"
  ```

  Datoteke certifikata su u `conf/ssl/`. Privatni ključ nije stavljen u repozitorij.
- HTTP/2 se uključuje naredbom `http2 on;` u HTTPS server bloku (u novijim verzijama nginxa umjesto `listen 443 ssl http2`). Za mjerenje bez HTTP/2 korišteno je `http2 off;`. Oba mjerenja su preko HTTPS-a, da se razlikuje samo verzija HTTP-a.
- Da je HTTP/2 uključen, potvrđeno je u Chromeu (DevTools, Network, stupac Protocol pokazuje `h2`) i s OpenSSL-om (`openssl s_client -connect localhost:443 -alpn h2,http/1.1` ispisuje `ALPN protocol: h2`).
- Nakon svake promjene konfiguracije korišten je novi incognito prozor, jer Chrome inače nastavi koristiti staru vezu i staru verziju protokola.
- Mjereno je s uključenom opcijom "Disable cache", pet učitavanja za svaki slučaj.

## Izmjerena vremena (ms)

HTTP/2:

| # | Finish | DOMContentLoaded | Load |
|---|---|---|---|
| 1 | 113 | 125 | 127 |
| 2 | 61 | 80 | 82 |
| 3 | 75 | 84 | 87 |
| 4 | 63 | 77 | 90 |
| 5 | 67 | 71 | 77 |
| prosjek | 76 | 87 | 93 |

HTTP/1.1:

| # | Finish | DOMContentLoaded | Load |
|---|---|---|---|
| 1 | 58 | 75 | 77 |
| 2 | 56 | 74 | 75 |
| 3 | 60 | 79 | 81 |
| 4 | 71 | 93 | 96 |
| 5 | 56 | 72 | 74 |
| prosjek | 60 | 79 | 81 |

Slike i HAR datoteke su iz zasebnog učitavanja (slika i HAR za isti slučaj su iz istog učitavanja):

- `http2.jpg` / `http2.har`: Finish 59, DOMContentLoaded 69, Load 77
- `no_http2.jpg` / `no_http2.har`: Finish 77, DOMContentLoaded 106, Load 111

Preneseno: 17.7 kB s HTTP/2 i 18.7 kB s HTTP/1.1 (sami fileovi su u oba slučaja 16.5 kB).

Stupac Connection ID: s HTTP/2 svih 9 zahtjeva ide jednom vezom, a s HTTP/1.1 preglednik je otvorio 5 ili 6 veza (na slici `no_http2.jpg` vidi se 6).

## Odgovori na pitanja

**Koja je druga ključna prednost HTTP/2 protokola nad HTTP/1.x i kako se može eksperimentalno demonstrirati?**

Druga ključna prednost je multipleksiranje. Kod HTTP/1.1 jedna veza može slati samo jedan zahtjev u isto vrijeme, sljedeći čeka dok prethodni odgovor ne stigne. Zato preglednik otvara do 6 veza prema istom serveru, a ostali zahtjevi čekaju u redu. Kod HTTP/2 svi zahtjevi i odgovori idu istovremeno preko jedne veze, podijeljeni u male binarne okvire (frameove) koji se miješaju.

Može se pokazati stranicom koja ima puno malih datoteka, npr. 100 malih slika, na serveru s uključenim i isključenim HTTP/2. Najbolje je u DevTools uključiti throttling (npr. Slow 4G) da se dobije kašnjenje kao na pravoj mreži. U kartici Network se onda kod HTTP/1.1 u Waterfallu vidi "stepenica": zahtjevi idu u grupama po 6, a ostali dugo stoje sivi (Queueing / Stalled). Kod HTTP/2 svi zahtjevi krenu skoro odjednom, a Load je puno kraći. Stupac Connection ID pokazuje jednu vezu kod HTTP/2 i do 6 veza kod HTTP/1.1. To se vidi i na našoj igri: 1 veza s HTTP/2 i 5 do 6 veza s HTTP/1.1.

Server push se danas ne može pokazati jer ga je Chrome izbacio (od verzije 106), a i nginx ga više ne podržava (od verzije 1.25.1).

**Zašto ste dobili ovakve rezultate? Komentirajte rezultate.**

Vremena su skoro ista, a HTTP/2 je u prosjeku čak malo sporiji (Load 93 ms naprema 81 ms). Razlozi:

- Stranica je jako mala: 9 datoteka i ukupno 16.5 kB. HTTP/2 najviše pomaže kad ima puno datoteka.
- Server je na istom računalu (localhost), pa skoro nema kašnjenja mreže. Otvaranje dodatnih veza kod HTTP/1.1 traje djelić milisekunde, pa HTTP/1.1 s 5 paralelnih veza ne gubi ništa. Na pravoj mreži svaka nova veza traži TCP i TLS dogovor, što traje desetke milisekundi.
- Razlike od nekoliko milisekundi su unutar normalnog odstupanja. Ista mjerenja međusobno se razlikuju i do 35 ms (npr. Load s HTTP/1.1 bio je od 74 do 111 ms). Zato je u jednom učitavanju brži HTTP/2, a u drugom HTTP/1.1.
- Prvo HTTP/2 mjerenje (127 ms) je sporije jer je to bilo prvo otvaranje u novom prozoru, pa je trebalo uspostaviti vezu i obaviti TLS dogovor. Bez njega HTTP/2 prosjek za Load je 84 ms, što je skoro isto kao HTTP/1.1.

Ono što se ipak vidi je da HTTP/2 prenosi manje podataka: 17.7 kB naprema 18.7 kB, iako su datoteke iste. Svaka datoteka je oko 0.1 kB manja jer HTTP/2 komprimira zaglavlja (HPACK) i šalje ih binarno, a zaglavlja koja se ponavljaju ne šalje ponovo. Na stranici s puno zahtjeva ta ušteda bila bi veća.

Vidi se i razlika u vezama: HTTP/2 je sve poslao jednom vezom, a HTTP/1.1 je trebao 5 do 6 veza za istih 9 datoteka.

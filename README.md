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

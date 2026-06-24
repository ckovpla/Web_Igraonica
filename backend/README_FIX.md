# GameZone - Finalni fix (backend + frontend)

## Šta je bio problem

Backend koji si poslao na pregled bio je **STARA verzija** — pre nego što sam
uskladio modele sa tvojim frontendom i pre Stripe integracije. Konkretno:

1. `userController.js` NIJE vraćao `token` u JSON odgovoru na login/register.
   Tvoj frontend čuva `userInfo.token` u localStorage i šalje ga kao
   `Authorization: Bearer <token>` na SVAKI zahtev (recenzije, rezervacije,
   sve). Bez tog tokena, login je "radio" (jer login ne zahteva token), ali
   SVE ostalo je vraćalo 401 Unauthorized — zato recenzije i rezervacije
   nisu radile.

2. `Computer`/`Booking` modeli su koristili mala slova (`'standard'`,
   `'premium'`) umesto velikih (`'Standard'`, `'Premium'`) koje frontend
   šalje i čita — zato je `PC_META[c.type]` vraćao `undefined` i sajt je
   pucao sa "Cannot read properties of undefined (reading 'color')".

3. `Review` model nije imao `type`/`target`/`userName` polja koja
   `ReviewsScreen.jsx` zahteva.

4. `Booking` model je koristio stara polja (`duration`, `startTime`,
   `endTime`) umesto onih koje frontend šalje (`date`, `time`, `hours`).

5. `stripe` paket nije bio u `package.json` dependencies, i nije postojao
   `config/stripe.js` - Stripe integracija nikad nije ni instalirana.

6. Frontend `BookingScreen.jsx` i `bookingsApiSlice.js` su i sami bili stara
   verzija - lažna forma za karticu (`cardNum`/`cardExp`/`cardCvc`), bez
   ikakve Stripe integracije.

## Šta sam uradio

Kompletno sam ponovo napravio i uskladio:
- **Backend**: svi modeli/kontroleri/rute, token u JSON-u, Stripe payment
  intent + verifikacija, `package.json` sa `stripe` paketom.
- **Frontend**: `BookingScreen.jsx` (Stripe Elements UI, `getPcMeta()`
  zaštita protiv crash-a), `bookingsApiSlice.js` (dodat
  `createPaymentIntent`), nove komponente `StripeCheckoutForm.jsx` i
  `stripeConfig.js`.

## KORACI ZA PRIMENU

### 1. Backend - zameni CEO folder (osim .env)

Iz `gamezone-backend-FINAL.zip`:
- Zameni **sve** fajlove u svom `backend` folderu sa ovim (osim `.env` -
  njega ne diraj, on je tvoj i već ima ispravne ključeve)
- Pošto je `package.json` promenjen (dodat `stripe` paket), pokreni:
  ```powershell
  cd backend
  npm install
  ```
- **OBAVEZNO ponovo pokreni seed** (jer su modeli promenjeni - stari podaci
  u bazi imaju pogrešnu shemu):
  ```powershell
  npm run seed
  npm run dev
  ```

### 2. Frontend - instaliraj Stripe pakete (ako još nisi)

```powershell
cd frontend
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 3. Frontend - zameni/dodaj fajlove

Iz `gamezone-frontend-FINAL.zip`, kopiraj u svoj `frontend/src`:
- `src/screens/BookingScreen.jsx` → **zameni** postojeći
- `src/slices/bookingsApiSlice.js` → **zameni** postojeći
- `src/components/StripeCheckoutForm.jsx` → **novi** fajl
- `src/stripeConfig.js` → **novi** fajl

### 4. Provera proxy-ja

U `frontend/package.json` mora postojati:
```json
"proxy": "http://localhost:5000"
```

### 5. Pokreni i testiraj

```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm start
```

Testiraj:
1. Login: `marko@gmail.com` / `marko123`
2. Recenzije → dodaj recenziju (treba da radi)
3. Rezervacija → izaberi računar → termin → uplata sa test karticom
   `4242 4242 4242 4242`, datum `12/30`, CVC `123`

## Ako i dalje ne radi

Otvori Developer Tools (F12) → Console i Network tab, probaj akciju koja
ne radi, i pošalji tačnu grešku (status kod + response tekst). To je najbrži
put do rešenja - generički "ne radi" ne govori dovoljno.

# GameZone Backend

Backend za web aplikaciju igraonice (MERN stack) — Node.js + Express + MongoDB.

## Struktura

```
backend/
├── config/db.js              → konekcija na MongoDB
├── models/                   → User, Product, Review, Computer, Booking
├── controllers/              → logika za svaku rutu
├── routes/                   → REST API rute
├── middleware/               → auth (JWT), error handling
├── data/                     → seed podaci + seeder.js
├── utils/generateToken.js
└── server.js                 → ulazna tačka
```

## Instalacija

### 1. MongoDB Atlas (besplatno, bez instalacije)

1. Idi na https://mongodb.com/atlas → registruj se
2. Build a Database → M0 Free → Create
3. Database Access → dodaj korisnika i lozinku
4. Network Access → Add IP Address → `0.0.0.0/0` (dozvoli sve, lakše za razvoj)
5. Connect → Drivers → Node.js → kopiraj connection string

### 2. Podesi `.env`

Kopiraj `.env.example` u `.env` i popuni:

```
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/gamezone?retryWrites=true&w=majority
JWT_SECRET=neki_tajni_string_promeni_ovo
```

### 3. Instaliraj i pokreni

```bash
cd backend
npm install
npm run seed     # puni bazu sa početnim podacima (korisnici, proizvodi, računari)
npm run dev      # pokreće server sa nodemon (auto-restart na izmene)
```

Server radi na `http://localhost:5000`.

## Demo nalozi (kreirani kroz seed)

| Uloga  | Email               | Lozinka  |
|--------|----------------------|----------|
| Admin  | admin@gamezone.rs    | admin123 |
| Korisnik | marko@gmail.com    | marko123 |
| Korisnik | ana@gmail.com      | ana123   |

## API rute

### Users
- `POST /api/users` — registracija
- `POST /api/users/auth` — login
- `POST /api/users/logout` — logout
- `GET /api/users/profile` — moj profil (private)
- `PUT /api/users/profile` — izmena profila (private)
- `DELETE /api/users/profile` — brisanje sopstvenog naloga (private)
- `GET /api/users` — svi korisnici (admin)
- `GET/PUT/DELETE /api/users/:id` — admin upravljanje korisnikom

### Products
- `GET /api/products` — lista (query: `?keyword=`, `?category=`, `?sort=price_asc|price_desc`)
- `GET /api/products/:id` — jedan proizvod
- `POST /api/products` — dodavanje (private, registrovani korisnik)
- `PUT /api/products/:id` — izmena (private)
- `DELETE /api/products/:id` — brisanje (admin)
- `POST /api/products/:id/reviews` — recenzija proizvoda (private)

### Reviews (igraonica)
- `GET /api/reviews` — sve recenzije igraonice
- `POST /api/reviews` — nova recenzija (private)
- `DELETE /api/reviews/:id` — brisanje (autor ili admin)

### Computers
- `GET /api/computers` — lista svih računara sa statusom
- `GET /api/computers/:id`
- `POST /api/computers` — admin
- `PUT /api/computers/:id` — admin (npr. status → servis)
- `DELETE /api/computers/:id` — admin

### Bookings (rezervacije)
- `POST /api/bookings` — nova rezervacija `{ computerId, duration }` (private)
- `PUT /api/bookings/:id/pay` — uplata rezervacije (private)
- `GET /api/bookings/mine` — moja istorija rezervacija (private)
- `GET /api/bookings/mine/active` — moja aktivna rezervacija + preostalo vreme u sekundama (private)
- `PUT /api/bookings/:id/cancel` — otkazivanje (private)
- `GET /api/bookings` — sve rezervacije (admin)

## Napomena o autentifikaciji

JWT token se šalje kao `httpOnly` cookie (`jwt`) prilikom login/register-a.
Frontend mora slati zahteve sa `credentials: 'include'` (već podešeno u
`apiSlice.js` ako koristiš RTK Query `fetchBaseQuery({ baseUrl: '', credentials: 'include' })`).

Alternativno, middleware prihvata i `Authorization: Bearer <token>` header,
ako želiš da token čuvaš u localStorage umesto u cookie-ju.

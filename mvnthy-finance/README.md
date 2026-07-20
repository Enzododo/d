# Mvnthy Finance — split project structure

Same app, same behavior — just organized like a normal real-world project instead
of one HTML file and one server file.

```
mvnthy-finance/
├── backend/
│   ├── config/
│   │   └── db.js                  # MySQL pool + table creation (was inline in server.js)
│   ├── controllers/
│   │   ├── authController.js      # register/login logic
│   │   └── transactionController.js  # CRUD + sync logic
│   ├── routes/
│   │   ├── authRoutes.js          # mounted at /api/auth
│   │   └── transactionRoutes.js   # mounted at /api/transactions
│   ├── server.js                  # thin entry point: app setup + route mounting
│   └── package.json
│
└── frontend/
    ├── index.html                 # markup only, no inline <style> or <script>
    ├── css/
    │   ├── index.css              # unchanged, your original stylesheet
    │   └── landing.css            # was the inline <style> block in index.html
    └── js/
        ├── config.js              # API_BASE_URL — change this in ONE place now
        ├── state.js               # shared DOM refs + app state (currentUserEmail, isGuestMode, guestTransactions)
        ├── navigation.js          # page switching, guest mode, enter/exit app
        ├── dashboard.js           # totals calculation, table rendering, data fetching
        ├── transactions.js        # add-transaction form + delete handler
        └── auth.js                # login/register form handlers
```

## Why this split

- **Backend**: routes → controllers → config is the standard Express layering.
  `server.js` now only wires things together, so you can find any endpoint's
  logic by its name instead of scrolling one 190-line file.
- **Frontend**: no bundler is used, so the JS files are loaded as plain
  `<script src="...">` tags **in a specific order** (see the bottom of
  `index.html`). Classic scripts on the same page share one global scope, so
  `state.js`'s `let`/`const` variables and every `function` declared in the
  other files remain visible to each other and to the inline `onclick="..."`
  handlers in the HTML — exactly like before, just easier to navigate.

## Nothing in the logic changed

- Every route path, SQL query, function name, DOM id, and localStorage key is
  identical to the original.
- The one intentional tidy-up: the hardcoded `http://localhost:5000` strings
  scattered across the frontend now come from a single `API_BASE_URL` constant
  in `frontend/js/config.js`, so you only edit one line if you ever deploy the
  backend somewhere else.

## Running it

**Backend**
```bash
cd backend
npm install
npm start
```
Requires a local MySQL/XAMPP instance reachable with the credentials in
`backend/config/db.js` (same as before — empty password, `my_app_db`).

**Frontend**
Just open `frontend/index.html` in a browser, or serve the `frontend/`
folder with any static file server.

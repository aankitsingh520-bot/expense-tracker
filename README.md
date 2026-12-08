# expense-tracker
Full-stack Expense Tracker with AI-powered financial insights

# 💰 Expense Tracker

A responsive web app to track income and expenses, see where your money goes, and stay within your budget. It works on mobile, tablet and desktop.

> 🚧 **Project status: Under development.** This project is being built step by step. Features listed below are being added gradually, so some parts may be incomplete or change often.

---

## 📌 About the Project

Most people don't know where their money goes each month. This app makes it simple to record every transaction, group it by category, and view clear charts and summaries.

**Goals**
- Easy to use on a phone (mobile-first design)
- Fast to add an expense (a few taps)
- Clear insight through charts and monthly summaries
- Simple to extend later with a backend and login

---

## ✨ Features

### MVP (Phase 1)
- [ ] Add, edit and delete expenses
- [ ] Add income entries and view balance
- [ ] Categories (Food, Travel, Rent, Bills, etc.) with custom categories
- [ ] Dashboard with total income, total expense and balance
- [ ] Search and filter by date, category or amount
- [ ] Charts: spending by category and monthly trend
- [ ] Data saved in the browser (localStorage)

### Phase 2
- [ ] Monthly budgets with progress bars and alerts
- [ ] Recurring expenses
- [ ] Export to CSV / PDF
- [ ] Dark mode
- [ ] Multi-currency support (default: ₹ INR)

### Phase 3 (Backend)
- [ ] User signup and login (JWT)
- [ ] Node.js + Express API
- [ ] MongoDB / PostgreSQL database
- [ ] Sync data across devices

### Future Ideas
- [ ] Receipt photo upload
- [ ] Installable PWA with offline support
- [ ] Shared / group expenses

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Routing | React Router |
| Icons | Lucide React |
| Storage (now) | localStorage |
| Backend (planned) | Node.js, Express |
| Database (planned) | MongoDB or PostgreSQL |
| Hosting (planned) | Vercel / Netlify (frontend), Render (backend) |

---

## 📁 Project Structure

```
expense-tracker/
├── public/
├── src/
│   ├── components/   # Reusable UI parts (Navbar, SummaryCard, Charts...)
│   ├── pages/        # Dashboard, Transactions, Budgets, Settings
│   ├── hooks/        # Custom hooks (useLocalStorage, useTransactions)
│   ├── context/      # Global app state
│   ├── utils/        # Helpers (formatCurrency, date helpers, export)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) (LTS version)
- [Git](https://git-scm.com)
- A code editor such as VS Code

### Installation

```bash
# 1. Clone the repository
git clone <your-repository-url>

# 2. Go into the project folder
cd expense-tracker

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |

---

## 🗺️ Development Progress

| Step | Task | Status |
|---|---|---|
| 0 | Project setup (Vite, React, Tailwind, Git) | ✅ Done / in progress |
| 1 | App layout and responsive navigation | ⏳ Next |
| 2 | Global state and localStorage | ⬜ Planned |
| 3 | Add / edit / delete transactions | ⬜ Planned |
| 4 | Transaction list with search and filters | ⬜ Planned |
| 5 | Dashboard summary and charts | ⬜ Planned |
| 6 | Categories and budgets | ⬜ Planned |
| 7 | Polish: dark mode, empty states, accessibility | ⬜ Planned |
| 8 | Testing | ⬜ Planned |
| 9 | Backend, authentication, database | ⬜ Planned |
| 10 | Deployment | ⬜ Planned |

---

## 📱 Responsive Design

- Mobile-first layout (designed from 360px width upward)
- Bottom tab bar on mobile, sidebar on desktop
- Touch-friendly buttons and numeric keypad for amount input
- Charts resize automatically with the screen

---

## 🔒 Security Notes (for the backend phase)

- Passwords will be hashed with bcrypt
- Inputs validated on both client and server
- Secrets stored in `.env` files and never committed to Git
- HTTPS and restricted CORS in production

---

## 🤝 Contributing

The project is still in early development. Suggestions and ideas are welcome. To contribute:

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch and open a Pull Request

---

## 📄 License

This project is for learning and personal use. A license will be added later.

---

## 📬 Contact

Add your NAME :-ASHISH SRIVASTAVA
EMAIL:-anshsri7056@gmail.com
GitHub profile here .

---

*Last updated: December 2026*# expense-tracker

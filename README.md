# NexBank – Automated Banking Platform

## ✨ Overview
NexBank is a **modern, fully‑featured banking web application** built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**. It showcases a premium UI/UX with dynamic animations, glass‑morphism, and a rich design system. The platform includes:
- Real‑time transaction processing with status tracking
- AI‑driven investment suggestions
- Credit‑score simulation
- Bill‑splitting (UPI‑style)
- **Digital Wallet & Card Integration** (virtual debit cards, wallet top‑up, QR‑code payments)
- Comprehensive analytics via an AI‑Insights dashboard

> **Goal:** Provide a sleek, production‑grade demo of a banking suite that feels like a real financial app while remaining fully client‑side for rapid iteration.

---

## 🚀 Features
| Feature | Description |
|---|---|
| **Real‑time Transactions** | Simulated pending → success flow, unique IDs, PDF/CSV export |
| **Investment Suggestions** | AI‑styled "Smart Picks" with instant add‑to‑portfolio |
| **Credit Score Simulator** | Interactive toggles affecting a live credit gauge |
| **Bill Splitting** | Tabbed UI for sending money or splitting expenses among contacts |
| **Digital Wallet** | Top‑up, virtual debit cards, QR‑code pay/receive UI |
| **AI Insights** | Spending analysis, budget suggestions, basic fraud detection |
| **Premium UI** | Glass‑morphism cards, micro‑animations, dark mode, custom icons |
| **Responsive Layout** | Mobile‑first design with Tailwind utilities |

---

## 🛠️ Tech Stack
- **Framework:** Next.js (latest, with custom Next.js agent rules)
- **Language:** TypeScript & TSX
- **Styling:** Tailwind CSS (custom design tokens, dark mode)
- **Animations:** Framer Motion
- **Icons:** Lucide‑react
- **PDF Generation:** jspdf & jspdf‑autotable
- **State Management:** React Context (`lib/data.tsx`)
- **Build Tool:** Vite (via `npm run dev` for local dev)

---

## 📦 Installation & Setup
```bash
# Clone the repo
git clone https://github.com/omshree59/Automated-Banking-.git
cd auto-bank

# Install dependencies
npm install

# Run the development server
npm run dev
```
Open your browser at `http://localhost:3000` to explore the dashboard.

---

## 📚 Usage Guide
1. **Dashboard** – View total balance, savings, income, expenses in real‑time.
2. **Transfer** – Send money instantly or split a bill among contacts.
3. **Transactions** – See live status (Pending/Success/Failed) and export statements.
4. **Investments** – Browse AI‑generated investment picks and add them to your portfolio.
5. **Credit Score** – Toggle scenarios to see how they affect your score.
6. **Wallet** – Top‑up your balance, view virtual cards, and use QR‑code payments.
7. **AI Insights** – Get spending breakdowns, budget tips, and fraud alerts.

---

## 📂 Project Structure
```
auto-bank/
├─ app/                     # Next.js app routes
│   ├─ dashboard/          # All dashboard pages (accounts, insights, …)
│   └─ layout.tsx          # Global layout with Footer & Sidebar
├─ components/             # Reusable UI components (Sidebar, Header, Footer)
├─ lib/                     # Context, auth, utils
├─ public/                 # Static assets (avatars, icons)
├─ tailwind.config.ts      # Tailwind configuration
├─ postcss.config.mjs      # PostCSS config
└─ package.json            # Scripts & dependencies
```

---

## 🧪 Testing & Verification
- **Manual:** Navigate through each page, perform a transfer, split a bill, top‑up the wallet, and export a PDF/CSV statement.
- **Automated:** (Future) Add Jest + React Testing Library tests for critical flows.

---

## 🤝 Contributing
Contributions are welcome! Please fork the repo, create a feature branch, and submit a pull request. Follow the existing code style (Prettier + ESLint) and ensure UI consistency with the design system.

---

## 📄 License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

## 🎨 Design Credits
- UI inspired by modern fintech dashboards (glass‑morphism, vibrant gradients)
- Icons from **lucide‑react**
- Fonts: **Inter** (via Google Fonts)

---

## 🙏 Acknowledgements
Special thanks to the DeepMind Antigravity team for the AI‑driven insights engine and to the open‑source community for the amazing libraries that make this project possible.

---

*Happy coding!*

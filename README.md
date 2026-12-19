# 💰 Income & Expense Tracker

A responsive, browser-based income and expense tracker built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. Record money coming in and going out, and see your balance update instantly. No frameworks, no backend.

> **GUVI x HCL — Milestone Project 1**

🔗 **Live Demo:** [https://gleeful-licorice-f6f5c4.netlify.app](https://gleeful-licorice-f6f5c4.netlify.app/)
📂 **Repository:** [github.com/Ankitakumari13/Income-Expense-Tracker](https://github.com/Ankitakumari13/Income-Expense-Tracker)

---

## 📸 Screenshots

| Dark Mode | Light Mode |
| --- | --- |
| ![Dark mode](screenshots/dark-mode.png) | ![Light mode](screenshots/light-mode.png) |

| Mobile View |
| --- |
| ![Mobile view](screenshots/mobile.png) |

> Put your screenshots in a `screenshots/` folder and update the file names above.

---

## ✨ Features

### Core
- ➕ **Add a transaction** with description, amount, type (Income / Expense), category and date
- 📊 **Summary cards** showing Total Income, Total Expenses and Balance, updated instantly
- 📋 **Transaction list** with income (green) and expenses (red) visually distinct
- 🗑️ **Delete a transaction**, and the summary recalculates automatically
- ✅ **Form validation** with clear error messages (no empty fields, amount must be a positive number)
- 🙂 **Empty state** with a friendly message when there are no transactions
- 💾 **localStorage persistence** so your data stays after refreshing or closing the browser

- 🔎 **Filter transactions** by All, Income or Expenses
- 🏷️ **Categories:** Salary, Food, Shopping, Education, Travel, Bills, Other

### Bonus
- 🌙 **Dark / Light mode toggle**
- 📤 **Export transactions as CSV**
- 📱 **Fully responsive** layout for mobile, tablet and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
| --- | --- |
| HTML5 | Semantic structure, accessible labelled forms |
| CSS3 | Flexbox/Grid layout, media queries, theming |
| JavaScript (ES6+) | DOM manipulation, events, validation, localStorage |
| Git & GitHub | Version control and hosting |

---

## 📁 Project Structure

```
Income-Expense-Tracker/
├── index.html      # Page structure (header, main, section, form, footer)
├── style.css       # Styling, responsive design, dark/light themes
├── script.js       # App logic: add, delete, calculate, validate, persist
├── screenshots/    # Screenshots used in this README
└── README.md
```

---

## 🚀 Getting Started

No installation or build step needed.

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ankitakumari13/Income-Expense-Tracker.git
   ```
2. **Open the project folder**
   ```bash
   cd Income-Expense-Tracker
   ```
3. **Open `index.html`** in your browser (double-click it, or use the VS Code *Live Server* extension).

---

## 🧭 How to Use

1. Enter a **description** (e.g. "Salary", "Groceries").
2. Enter the **amount** in ₹.
3. Choose the **transaction type**: Income or Expense.
4. Pick a **category** and a **date**.
5. Click **Add Transaction**. The summary cards and list update right away.
6. Use the delete button next to any entry to remove it.
7. Use the **Filter** dropdown to view All, Income or Expenses.
8. Click **Export CSV** to download your transactions.
9. Use the **Light/Dark Mode** button in the header to switch themes.

---

## 📱 Responsive Design

The layout adapts across three breakpoints using Flexbox/Grid and media queries:

- **Mobile:** single-column layout
- **Tablet:** adjusted card and form grid
- **Desktop:** three summary cards side by side with a two-column form

---

## ♿ Accessibility

- Semantic tags: `header`, `main`, `section`, `form`, `footer`
- A `<label>` for every form input
- Proper heading order and a meaningful page title
- Visible hover and focus states on interactive elements

---

## 🤖 AI Usage Disclosure

As required by the project rules, AI tools were used for **ideas, debugging help and explanations**. I reviewed and understood all the code I submitted.

> ✏️ **Edit this section to be specific and honest.** Example: *"Claude helped me debug the localStorage loading logic and explained how `reduce()` can be used to calculate totals."*

---

## 🔮 Future Improvements

- Edit an existing transaction
- Filter by category or date range
- Category-wise summary or chart built with CSS / plain JS
- Show the balance in a second currency using a free exchange-rate API (`fetch` + `async/await`)

---

## 👩‍💻 Author

**Ankita Kumari**
B.Tech CSE (Data Science), ABES Engineering College

- GitHub: [@Ankitakumari13](https://github.com/Ankitakumari13)

---

⭐ If you found this project helpful, consider giving it a star!

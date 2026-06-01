# Customer Rewards Dashboard

## Project Overview
The **Customer Rewards Dashboard** is a React.js application built with **Vite** as the build tool.  
It calculates and displays reward points earned by customers from their transaction history.

### Key Functionalities
- Paginated customer rewards summary table.
- Monthly rewards breakdown for every customer.
- Error handling and loading status for API calls.
- Developed with **Material UI** components.
- Reusable and modular code design.

---

## Features

### Reward Points Calculation Logic
- **2 points** for every dollar spent over $100 per transaction.  
- **1 point** for every dollar spent between $50 and $100 per transaction.  
- Calculates reward points:
  - Per transaction
  - Per month
  - Per customer

### Dashboard UI
- Summary of reward points earned by all customers.
- Built using **MUI Grid**, **MUI Table** with pagination, and **MUI Card**.
- Balanced layout and spacing with Material UI.

### Mock API
- Simulated API call to fetch transaction details.
- Handles error and loading states gracefully.

### Material UI
- Components used: `Grid`, `Table`, `Paper`, `Chip`, `Card`, `Typography`, `Link`, etc.

---

## Folder Structure

```
src/
├── common/
│   └── mockTransactions.js
├── components/
│   ├── CustomersDashboard.jsx
│   ├── MonthlyBreakdown.jsx
│   └── TransactionDetails.jsx
├── hooks/
│   └── useTransactions.js
├── services/
│   └── transactionService.js
├── styles/
│   └── global.css
├── test/
│   ├── CustomersDashboard.test.jsx
│   ├── MonthlyBreakdown.test.jsx
│   ├── TransactionDetails.test.jsx
│   └── setup.js
├── utils/
│   ├── aggregateTransactionHelper.js
│   ├── logger.js
│   └── rewardPointsCalculator.js
├── App.jsx
├── index.css
├── main.jsx
└── index.html
```
---

## Screenshots

### Unit test result and coverage
![Unit test result and coverage](./images/image-4.png)

### Customer Rewards Dashboard
![Customer Rewards Dashboard](./images/image-1.png)

### Monthly Transaction Breakdown of the Customer
![Monthly Transaction Breakdown of the Customer](./images/image-2.png)

### Transaction Details for a customer on respective month
![Transaction Details for a customer on respective month](./images/image-3.png)

---

## Tech Stack
- **React.js**
- **React Router**
- **useMemo**
- **Custom Hooks**
- **JavaScript**
- **Material UI**
- **CSS**
- **HTML**

---

## Runtime Dependencies
| Package | Purpose |
|---------|---------|
| **[@emotion/react](ca://s?q=Emotion_React)** | CSS‑in‑JS styling library used by Material UI |
| **[@emotion/styled](ca://s?q=Emotion_Styled)** | Styled component API for Emotion |
| **[@mui/material](ca://s?q=Material_UI)** | Core Material UI components |
| **[@mui/icons-material](ca://s?q=Material_UI_Icons)** | Material Design icon set |
| **[react](ca://s?q=React_library)** | Core React library |
| **[react-dom](ca://s?q=React_DOM)** | DOM rendering for React |
| **[react-router-dom](ca://s?q=React_Router_DOM)** | Routing and navigation |

---

## Development Dependencies
| Package | Purpose |
|---------|---------|
| **[@vitejs/plugin-react](ca://s?q=Vite_plugin_React)** | React fast refresh + JSX support |
| **[vite](ca://s?q=Vite_build_tool)** | Build tool and dev server |
| **[vitest](ca://s?q=Vitest_test_runner)** | Unit testing framework |
| **[@vitest/ui](ca://s?q=Vitest_UI)** | Browser‑based test UI |
| **[@vitest/coverage-v8](ca://s?q=Vitest_coverage_v8)** | Coverage reporting |
| **[@testing-library/react](ca://s?q=React_Testing_Library)** | React component testing utilities |
| **[@testing-library/jest-dom](ca://s?q=Jest_DOM)** | Custom DOM matchers |
| **[@testing-library/user-event](ca://s?q=Testing_Library_user_event)** | Simulates user interactions |
| **[jsdom](ca://s?q=jsdom)** | Browser environment simulation |
| **[eslint](ca://s?q=ESLint)** | Linter for code quality |
| **[@eslint/js](ca://s?q=ESLint_JS_config)** | ESLint JS config |
| **[eslint-plugin-react-hooks](ca://s?q=ESLint_plugin_React_hooks)** | React hooks linting |
| **[eslint-plugin-react-refresh](ca://s?q=ESLint_plugin_React_refresh)** | Fast refresh linting |
| **[globals](ca://s?q=Globals_package)** | Global variable definitions |
| **[@types/react](ca://s?q=TypeScript_types_for_React)** | React type definitions |
| **[@types/react-dom](ca://s?q=TypeScript_types_for_React_DOM)** | React DOM type definitions |

---

## Installation & Setup
```bash
# Clone the repository
git clone https://github.com/immanuala07/Rewards-App.git

# Navigate into the project
cd rewards-app

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Jewellery Shop Management System — Frontend

[Getting started](#getting-started) · [Modules](#modules) · [Project structure](#project-structure) · [Team workflow](#team-and-contributions) · [Backend](https://github.com/satyamsingh1401/jewellery-shop-management-system)

## Overview

JMS Frontend is the shared workspace for the screens used by jewellery shop staff and administrators. The team will build one React application covering the sale of a jewellery item from product lookup and stock checks through billing and payment.

**Current stage** · The common React starter runs locally. All ten module folders are ready for development. Business screens are still to be built.

## Technology stack

| Technology | Purpose |
| --- | --- |
| HTML | Page structure, forms and accessible controls |
| CSS | Layout, responsive screens and shared styles |
| JavaScript | User interactions, validation and API requests using Fetch |
| React | Reusable components and page composition using JSX |

Node.js 24 and npm run the local tools. Vite and its React plugin handle JSX, development updates and builds. No additional UI framework is required.

## Architecture

Each module keeps its screens, components, API calls and styles together. The shared folder holds elements used across modules, such as common buttons and form styles.

A typical sale connects several modules. Staff find a customer, confirm an order, generate its invoice and record a payment. If the customer pays in instalments, the Payments screen should show the remaining balance returned by the backend.

## Modules

| Module | Folder | Main screens and actions |
| --- | --- | --- |
| Product management | [products](src/modules/products/) | Search the catalogue, view details and edit products |
| Gold and silver rates | [metal-rates](src/modules/metal-rates/) | View current rates, purity and rate history |
| Inventory | [inventory](src/modules/inventory/) | Check stock, movements and low-stock items |
| Customers | [customers](src/modules/customers/) | Find customers by mobile number and view purchase history |
| Orders | [orders](src/modules/orders/) | Create, confirm, track and cancel orders |
| Billing | [billing](src/modules/billing/) | Generate invoices, review totals and print bills |
| Payments | [payments](src/modules/payments/) | Collect payments, check balances and view receipts |
| Notifications | [notifications](src/modules/notifications/) | View order updates and stock alerts |
| Sales reports | [reports](src/modules/reports/) | Review sales and inventory summaries by date |
| Authentication and authorization | [auth](src/modules/auth/) | Sign in, sign out and display role-specific controls |

## Project structure

```text
JMS-frontend/
├── .gitignore                 Local files excluded from Git
├── README.md
├── index.html                 Browser entry
├── package.json               Dependencies and commands
├── package-lock.json          Shared dependency versions
├── vite.config.js             React plugin and local API proxy
└── src/
    ├── main.jsx                Mounts React
    ├── App.jsx                 Shared entry and local page preview
    ├── shared/                 Common components and styles
    └── modules/
        ├── auth/
        ├── billing/
        ├── customers/
        ├── inventory/
        ├── metal-rates/
        ├── notifications/
        ├── orders/
        ├── payments/           Example of the layout used by every module
        │   ├── components/     Reusable parts of a payment screen
        │   ├── pages/          Complete screens
        │   ├── services/       Spring Boot API requests
        │   └── styles/         Payment-specific CSS
        ├── products/
        └── reports/
```

### Naming examples

| Item | Convention | Example |
| --- | --- | --- |
| Module folder | Lowercase with hyphens | `metal-rates/` |
| React component or page | PascalCase with JSX | `PaymentForm.jsx`, `PaymentsPage.jsx` |
| API service | camelCase ending in Api | `paymentsApi.js` |
| Function | camelCase | `getPaymentHistory()` |
| Stylesheet and CSS class | Lowercase, module prefix for classes | `payments.css`, `.payments-summary` |

These examples show the intended file names. Empty directories contain a `.gitkeep` file so Git includes them when cloning.

## Getting started

Install Git and Node.js 24 with npm. Clone once and run these commands from your terminal.

```sh
git clone https://github.com/Rajan-roy/JMS-frontend.git
cd JMS-frontend
npm ci
npm run dev
```

Open [the local starter](http://127.0.0.1:5173/). You should see **React is running.** Stop the server with Ctrl+C. The starter works without Spring Boot.

Run `npm run build` to create `dist/` and `npm run preview` to inspect the build. Do not commit `dist/` or `node_modules/`. Commit the lockfile with dependency changes.

### Preview your module locally

Create a page such as `src/modules/payments/pages/PaymentsPage.jsx` with a default React component export. Use a name ending in `Page.jsx`. Open `http://127.0.0.1:5173/?page=payments/PaymentsPage` after creating that file. Replace the module and page names for your task. The preview works only in development. It does not provide production routing or authentication. There is no need to edit App.jsx for individual previews.

For an existing checkout, save any work first. Update your local main branch, then create a short-lived branch for your task. For example, a developer working on customer search would run

```sh
git switch main
git pull --ff-only origin main
npm ci
git switch -c feature/customers-search
```

Use `feature/<module>-<task>` for a feature or `fix/<module>-<issue>` for a fix. Keep the module folder name unchanged.

## Backend integration

The [Java and Spring Boot application](https://github.com/satyamsingh1401/jewellery-shop-management-system) provides the REST APIs. When running it locally on the default port, open [Swagger UI](http://localhost:8080/swagger-ui.html) to check request fields, response formats and permissions.

During development Vite forwards relative `/api` requests to `http://127.0.0.1:8080`. Production hosting needs its own API configuration.

Keep requests in the module's services folder. Use the server's confirmed totals, payment status and permission checks. Keep passwords, private keys and customer data out of the repository.

## Team and contributions

Each backend module owner develops the corresponding frontend screens. Rajan Roy coordinates shared frontend changes.

1. Find your existing module in the [module list](#modules). Put screens in `pages/`, reusable UI in `components/`, requests in `services/` and CSS in `styles/`.
2. Keep changes inside your module. Discuss shared components and styles with the frontend lead before changing `src/shared/`.
3. Run `npm run build`. Review your diff and commit only the files for your task. Push your branch and open a pull request targeting `main`. Direct pushes to this repository require write access.
4. Describe the change, affected APIs and checks performed. Include screenshots for visual changes and note any untested behavior. Use test data only.
5. Ask another developer to review the pull request before merging. Coordinate testing with QA when the screen connects to other modules.

### Example submission

For the customer search example, run these commands from the repository root after making your changes.

```sh
git status
git add src/modules/customers/
git diff --cached
git commit -m "Add customer search by mobile number"
git push -u origin feature/customers-search
```

[Open a pull request](https://github.com/Rajan-roy/JMS-frontend/compare) and select your branch.

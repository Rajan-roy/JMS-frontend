# Jewellery Shop Management System — Frontend

[Module directory](#modules) · [Project structure](#project-structure) · [Team guide (PDF)](JMS-Frontend-Team-Guide.pdf) · [Spring Boot backend](https://github.com/satyamsingh1401/jewellery-shop-management-system)

## Overview

JMS Frontend is the shared workspace for the screens used by jewellery shop staff and administrators. The team will build one React application covering the sale of a jewellery item from product lookup and stock checks through billing and payment.

**Project status** · The repository contains the agreed folder pattern for ten modules and a team guide. The React entry point, runnable setup and screens are still to be developed. There is no installation or start command yet.

## Technology stack

| Technology | Purpose |
| --- | --- |
| HTML | Page structure, forms and accessible controls |
| CSS | Layout, responsive screens and shared styles |
| JavaScript | User interactions, validation and API requests using Fetch |
| React | Reusable components and page composition using JSX |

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
├── README.md
├── JMS-Frontend-Team-Guide.pdf
└── src/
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

To inspect the project, use Git and a code editor. Clone once and open the folder for your module.

```sh
git clone https://github.com/Rajan-roy/JMS-frontend.git
cd JMS-frontend
```

For an existing checkout, update a clean local main branch before starting a task.

```sh
git switch main
git pull --ff-only origin main
```

## Backend integration

The [Java and Spring Boot application](https://github.com/satyamsingh1401/jewellery-shop-management-system) provides the REST APIs. When running it locally on the default port, open [Swagger UI](http://localhost:8080/swagger-ui.html) to check request fields, response formats and permissions.

Keep requests in the module's services folder. Use the server's confirmed totals, payment status and permission checks. Keep passwords, private keys and customer data out of the repository.

## Team and contributions

Each backend module owner develops the corresponding frontend screens. Rajan Roy coordinates shared frontend changes. The [team guide](JMS-Frontend-Team-Guide.pdf) lists proposed responsibilities, the common folder layout, review steps and QA handoff.

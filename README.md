# JMS Frontend

Jewellery Shop Management System · Frontend lead Rajan Roy

Read the [two-page team guide](JMS-Frontend-Team-Guide.pdf) for the module assignments and naming examples.

Use HTML, CSS, JavaScript and React. This repository contains the shared folder structure only. Each backend owner builds the screens for the same module. Use JavaScript fetch to call the existing Spring Boot APIs.

## Start work

1. Clone this repository once. Before each task, update your clean local main with `git pull --ff-only origin main`.
2. Open your folder under `src/modules/`. Use the same layout in every module.
3. Use `components/` for reusable parts like PaymentForm.jsx, `pages/` for screens like PaymentsPage.jsx, `services/` for requests like paymentsApi.js and `styles/` for files like payments.css. Remove the empty .gitkeep when adding your first file in each folder.
4. Use lowercase folder names with hyphens, PascalCase React components, camelCase functions and module-prefixed CSS classes such as .payments-summary.
5. Coordinate edits to `src/shared/` with the frontend lead. Test on desktop and mobile and share screenshots and test steps for review. Never commit passwords, tokens or customer data.

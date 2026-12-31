# Jewellery Shop Management System — Frontend

One shared React starter for the JMS team. Each developer copies the [module template](src/modules/_template/) into their own folder on a feature branch. The starter leaves the choice of screens and API calls to the module owner.

## Technology

HTML for structure, CSS for styling, JavaScript for logic and React for components. Vite runs the local development server and builds the application.

## Project structure

```text
JMS-frontend/
├── .gitignore
├── .nvmrc
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── main.jsx             React entry point
    ├── App.jsx              Shared application shell
    ├── shared/              Reusable code across modules
    └── modules/
        └── _template/       Copy this folder for each new module
            ├── components/  Reusable UI within this module
            ├── pages/       Full screens
            ├── services/    Backend API requests
            └── styles/      Module CSS
```

## Run locally

Install Git and Node.js 24 with npm. Clone once.

```sh
git clone https://github.com/Rajan-roy/JMS-frontend.git
cd JMS-frontend
npm ci
npm run dev
```

Open [the local starter](http://127.0.0.1:5173/). The starter works without Spring Boot. Stop the server with Ctrl+C.

## Start your module

1. Save your work, update main and create a branch. Replace `your-module` everywhere with your assigned module name.
2. Copy the template once. Keep the original template unchanged. If your module already exists, skip the copy and use its folder.

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/your-module
cp -R src/modules/_template src/modules/your-module
```

On Windows you can also copy and rename the folder in your editor. The empty `.gitkeep` files make folders appear after cloning. Remove each placeholder when adding real files to that folder.

3. Create a page in your copy. Export the React component as the default export. For example, `src/modules/your-module/pages/OverviewPage.jsx` opens at `http://127.0.0.1:5173/?page=your-module/OverviewPage` during development. This preview lets you work without editing the shared entry files.
4. Use JavaScript Fetch in services. The development server forwards `/api` requests to the [Spring Boot backend](https://github.com/satyamsingh1401/jewellery-shop-management-system) at `http://127.0.0.1:8080`.

## Naming conventions

| Item | Rule | Example |
| --- | --- | --- |
| Module folder | Lowercase words with hyphens | `your-module/` |
| React component or page | PascalCase, pages end in Page.jsx | `SearchForm.jsx`, `OverviewPage.jsx` |
| API file | camelCase ending in Api.js | `recordsApi.js` |
| Function | camelCase | `getRecordById()` |
| Stylesheet and CSS class | Lowercase with a module prefix | `your-module.css`, `.your-module-list` |

## Review and merge

Test your page in the browser and run `npm run build` locally. Review your changes and push to your **feature branch**. Coordinate changes to shared files with the team lead first.

```sh
git add src/modules/your-module
git diff --cached
git commit -m "Add your-module screens"
git push -u origin feature/your-module
```

Open a [pull request](https://github.com/Rajan-roy/JMS-frontend/compare) (PR) from your branch into `main`. Include a short summary, screenshots of UI changes and steps to test them.

### Automatic build checks

GitHub Actions runs **JMS frontend build** when you open or update a PR targeting `main` and after changes land on `main`. The [workflow](.github/workflows/frontend.yml) uses Node.js 24, installs dependencies from the lockfile with `npm ci` and runs `npm run build`. A passing build confirms the app compiles. Test the screens and API calls yourself.

| What you see on the PR | What to do |
| --- | --- |
| Build pending | Wait for **JMS frontend build** to finish in the **Checks** tab. |
| Build failed | Open the failed step in **Checks** or [Actions](https://github.com/Rajan-roy/JMS-frontend/actions). Fix the error, test locally and push to the same branch. The check runs again automatically. |
| Branch behind `main` | Update your feature branch with the latest `main`, resolve any conflicts and wait for the new build. |
| Checks passed, review required | Request review from `@Rajan-roy` and address any feedback on the same PR. |

### Branch protection rules

- **Everyone uses a PR.** Direct pushes, force pushes and deletion are blocked on `main`.
- **Keep the branch up to date.** The latest changes must pass **JMS frontend build** before anyone can merge, including the repository owner.
- **Get approval.** Team PRs require approval from [the code owner](.github/CODEOWNERS), `@Rajan-roy`. New commits that change the diff dismiss the previous approval. Request another review after your final push.
- **Resolve review conversations** after addressing feedback. Leave the merge to the team lead.
- **Owner exception.** Only `@Rajan-roy` can bypass the approval rule on a PR. Use this for the owner's own PRs. The build and branch protections still apply.

After merge, update your local `main` before starting the next branch.

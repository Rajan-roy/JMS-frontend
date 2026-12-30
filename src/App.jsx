import { lazy, Suspense } from 'react'

// Preview a module page locally without editing this shared file.
const pages = import.meta.glob('./modules/*/pages/*Page.jsx')
const name = new URLSearchParams(window.location.search).get('page')
const loadPage = pages[`./modules/${name?.replace('/', '/pages/')}.jsx`]
const Preview = import.meta.env.DEV && loadPage ? lazy(loadPage) : null

export default function App() {
  if (Preview) {
    return <Suspense fallback={<p>Loading…</p>}><Preview /></Suspense>
  }

  return (
    <main>
      <h1>JMS Frontend</h1>
      <p>React is running.</p>
      {import.meta.env.DEV && name && <p>Page not found. Check the module and file name.</p>}
    </main>
  )
}

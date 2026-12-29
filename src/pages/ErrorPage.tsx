// Shown when a page crashes while rendering (≈ resources/views/errors/500.blade.php).
export function ErrorPage() {
  return (
    <>
      <title>Something went wrong · Task Manager</title>
      <h1>Something went wrong</h1>
      <p>This page crashed. Reloading may fix it.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload the page
      </button>
    </>
  )
}

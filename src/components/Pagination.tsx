import { Link } from 'react-router'

type PaginationProps = {
  page: number
  totalPages: number
  // The search part of the URL for a page, e.g. "status=todo&page=2"
  searchFor: (page: number) => string
}

// ≈ {{ $tasks->links() }}. Real links: they can be opened in a new tab.
export function Pagination({ page, totalPages, searchFor }: PaginationProps) {
  if (totalPages <= 1 && page === 1) return null

  // After a delete, the current page may no longer exist.
  const previous = Math.min(page - 1, Math.max(totalPages, 1))

  return (
    <nav className="pagination" aria-label="Pages">
      {page > 1 ? (
        <Link className="button" to={{ search: searchFor(previous) }}>
          Previous
        </Link>
      ) : (
        <span />
      )}
      <span className="muted">
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link className="button" to={{ search: searchFor(page + 1) }}>
          Next
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

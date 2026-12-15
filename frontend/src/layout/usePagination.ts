import { useState } from 'react'

export function usePagination<T>(items: readonly T[], pageSize: number) {
  const [selectedPage, setPage] = useState(1)
  const safePageSize = Number.isFinite(pageSize) && pageSize >= 1 ? Math.floor(pageSize) : 1
  const pageCount = Math.max(Math.ceil(items.length / safePageSize), 1)
  const page = Math.max(1, Math.min(selectedPage, pageCount))
  const start = (page - 1) * safePageSize

  return {
    items: items.slice(start, start + safePageSize),
    page,
    pageCount,
    setPage,
  }
}

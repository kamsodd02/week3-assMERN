import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

const PAGE_SIZE = 10

const ApiData = () => {
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', { signal: controller.signal })
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()
        setItems(data)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
    return () => controller.abort()
  }, [])

  const filtered = items.filter(i => i.title.includes(query) || i.body.includes(query))
  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-center gap-3">
          <input value={query} onChange={e=>{setQuery(e.target.value); setPage(1)}} placeholder="Search posts..." className="flex-grow px-3 py-2 border rounded"/>
          <Button onClick={()=>{setQuery('')}} variant="secondary">Clear</Button>
        </div>
      </Card>

      <div>
        {loading && <Card><p>Loading...</p></Card>}
        {error && <Card><p className="text-red-500">Error: {error}</p></Card>}
        {!loading && !error && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              {paginated.map(item => (
                <Card key={item.id}>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{item.body}</p>
                </Card>
              ))}
            </div>

            <div className="flex items-center justify-between mt-4">
              <div>Showing {(page-1)*PAGE_SIZE+1} - {Math.min(page*PAGE_SIZE, total)} of {total}</div>
              <div className="flex items-center gap-2">
                <Button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</Button>
                <span>Page {page} / {pages}</span>
                <Button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages}>Next</Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ApiData

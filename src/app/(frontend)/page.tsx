"use client"

import { Input } from "@/app/(frontend)/components/ui/input"
import { Card, CardContent } from "@/app/(frontend)/components/ui/card"
import { Badge } from "@/app/(frontend)/components/ui/badge"
import { useState, useEffect } from 'react'



/* Cały Projekt wykonany przez Oskar Janik */  


export default function Page() {

  const [sets, setSets] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrev, setHasPrev] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSets(1)
  }, [])

  const fetchSets = (page: number) => {
    setLoading(true)
    fetch(`http://localhost:3000/my-route?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setSets(data.results || [])
        setCurrentPage(page)
        setHasNext(!!data.next)
        setHasPrev(!!data.previous)
      })
      .finally(() => setLoading(false))
  }

  const filteredSets = sets.filter((set: any) => {
  const searchLower = searchQuery.toLowerCase()
  return (
    set.name.toLowerCase().includes(searchLower) ||
    set.set_num.toLowerCase().includes(searchLower)
  )
})

  const handleNextPage = () => {
    if (hasNext) {
      fetchSets(currentPage + 1)
    }
  }

  const handlePrevPage = () => {
    if (hasPrev) {
      fetchSets(currentPage - 1)
    }
  }
  
  return (
    <div className="container mx-auto py-8 px-4">
        <Input
          type="text"
          placeholder="Szukaj po nazwie, numeru zestawu..."
          className="mb-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
    
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredSets.map((set: any) => (
          <Card key={set.set_num} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={set.set_img_url}
                alt={set.name}
                className="w-full aspect-square object-cover rounded-t-lg"
              />
              <Badge className="absolute top-2 left-2 bg-blue-500 hover:bg-blue-600">
                {set.set_num}
              </Badge>
            </div>
            <CardContent className="p-4 pt-2">
              <h3 className="font-bold text-lg mb-2 text-center">{set.name}</h3>
              <p className="text-sm text-gray-600">Rok Produkcji: {set.year}</p>
              <p className="text-sm text-gray-600">Ilość Klocków: {set.num_parts}</p>
            </CardContent>
          </Card>
          ))}
        </div>
      )}

      {/* Przyciski paginacji */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={handlePrevPage}
          disabled={!hasPrev}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            hasPrev
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          ← Poprzednia
        </button>
        
        <span className="text-lg font-medium">
          Strona {currentPage}
        </span>
        
        <button
          onClick={handleNextPage}
          disabled={!hasNext}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            hasNext
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Następna →
        </button>
      </div>
    </div>
  )
}
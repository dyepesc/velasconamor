import FilterSidebar from '../FilterSidebar'
import { useState } from 'react'

export default function FilterSidebarExample() {
  const [categories, setCategories] = useState<string[]>(['candle'])
  const [seasons, setSeasons] = useState<string[]>(['christmas'])
  const [bedSizes, setBedSizes] = useState<string[]>([])

  const toggleCategory = (cat: string) => {
    setCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])
  }

  const toggleSeason = (season: string) => {
    setSeasons(prev => prev.includes(season) ? prev.filter(s => s !== season) : [...prev, season])
  }

  const toggleBedSize = (size: string) => {
    setBedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size])
  }

  return (
    <div className="max-w-sm p-4">
      <FilterSidebar 
        selectedCategories={categories}
        selectedSeasons={seasons}
        selectedBedSizes={bedSizes}
        onCategoryChange={toggleCategory}
        onSeasonChange={toggleSeason}
        onBedSizeChange={toggleBedSize}
        onClearFilters={() => {
          setCategories([])
          setSeasons([])
          setBedSizes([])
        }}
      />
    </div>
  )
}

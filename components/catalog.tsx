'use client'

import { useMemo, useState } from 'react'
import { SlidersHorizontal, PackageSearch } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import {
  categories,
  products,
  type CategoryId,
  type Product,
} from '@/lib/data'

type SortKey = 'populer' | 'termurah' | 'termahal' | 'rating'

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'populer', label: 'Terpopuler' },
  { key: 'termurah', label: 'Harga Terendah' },
  { key: 'termahal', label: 'Harga Tertinggi' },
  { key: 'rating', label: 'Rating Tertinggi' },
]

export function Catalog({
  query,
  onChat,
}: {
  query: string
  onChat: (product: Product) => void
}) {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'semua'>(
    'semua',
  )
  const [sort, setSort] = useState<SortKey>('populer')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = products.filter((p) => {
      const matchCategory =
        activeCategory === 'semua' || p.category === activeCategory
      const matchQuery =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchCategory && matchQuery
    })

    const sorted = [...result]
    switch (sort) {
      case 'termurah':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'termahal':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        sorted.sort((a, b) => b.sold - a.sold)
    }
    return sorted
  }, [query, activeCategory, sort])

  return (
    <section id="katalog" className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
              Jelajahi Produk
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filtered.length} produk tersedia dari peternak seluruh Indonesia
            </p>
          </div>

          <label className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm">
            <SlidersHorizontal className="size-4 text-muted-foreground" />
            <span className="sr-only">Urutkan</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent pr-1 text-sm font-medium text-foreground outline-none"
            >
              {sortOptions.map((o) => (
                <option key={o.key} value={o.key} className="bg-card">
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <CategoryPill
            active={activeCategory === 'semua'}
            label="Semua"
            onClick={() => setActiveCategory('semua')}
          />
          {categories.map((c) => (
            <CategoryPill
              key={c.id}
              active={activeCategory === c.id}
              label={c.label}
              onClick={() => setActiveCategory(c.id)}
            />
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center justify-center gap-3 text-center">
          <PackageSearch className="size-10 text-muted-foreground" />
          <p className="font-medium text-foreground">Produk tidak ditemukan</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            Coba kata kunci lain atau pilih kategori berbeda untuk menemukan
            produk lele yang Anda cari.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onChat={onChat} />
          ))}
        </div>
      )}
    </section>
  )
}

function CategoryPill({
  active,
  label,
  onClick,
}: {
  active: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
      }`}
    >
      {label}
    </button>
  )
}

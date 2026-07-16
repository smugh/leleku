'use client'

import { Fish, Search, ShoppingCart, Store, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'

export type View = 'belanja' | 'dashboard'

export function SiteHeader({
  query,
  onQueryChange,
  view,
  onViewChange,
}: {
  query: string
  onQueryChange: (value: string) => void
  view: View
  onViewChange: (view: View) => void
}) {
  const { totalItems, openCart } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-4 lg:px-8">
        <button
          type="button"
          onClick={() => onViewChange('belanja')}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Fish className="size-5" />
          </span>
          <span className="hidden font-heading text-lg font-extrabold tracking-tight text-foreground sm:block">
            Lapak<span className="text-primary">Lele</span>
          </span>
        </button>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => onViewChange('belanja')}
            placeholder="Cari lele konsumsi, benih, pakan..."
            className="h-10 w-full rounded-full border border-border bg-card pl-9 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/30"
            aria-label="Cari produk"
          />
        </div>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            variant={view === 'dashboard' ? 'secondary' : 'ghost'}
            className="hidden h-10 px-3 sm:inline-flex"
            onClick={() => onViewChange('dashboard')}
          >
            <Store className="size-4" />
            Dashboard Peternak
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-10 sm:hidden"
            onClick={() => onViewChange('dashboard')}
            aria-label="Dashboard Peternak"
          >
            <LayoutGrid className="size-5" />
          </Button>

          <Button
            variant="outline"
            className="relative size-10 px-0 sm:h-10 sm:w-auto sm:px-3"
            onClick={openCart}
            aria-label={`Keranjang, ${totalItems} item`}
          >
            <ShoppingCart className="size-5 sm:size-4" />
            <span className="hidden sm:inline">Keranjang</span>
            {totalItems > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground sm:static sm:ml-1 sm:size-5">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            ) : null}
          </Button>
        </nav>
      </div>
    </header>
  )
}

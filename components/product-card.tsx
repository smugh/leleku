'use client'

import Image from 'next/image'
import { MapPin, Star, Plus, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { formatRupiah, type Product } from '@/lib/data'

export function ProductCard({
  product,
  onChat,
}: {
  product: Product
  onChat: (product: Product) => void
}) {
  const { addItem } = useCart()

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground shadow-sm">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-card-foreground">
          {product.name}
        </h3>

        <div className="mt-auto">
          <p className="font-heading text-lg font-bold text-primary">
            {formatRupiah(product.price)}
            <span className="text-sm font-medium text-muted-foreground">
              {' '}
              / {product.unit}
            </span>
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Star className="size-3.5 fill-accent text-accent" />
              <span className="font-medium text-card-foreground">
                {product.rating.toFixed(1)}
              </span>
            </span>
            <span>{product.sold.toLocaleString('id-ID')} terjual</span>
          </div>

          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate text-[10px]">{product.location}</span>
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            Min. order {product.minOrder.toLocaleString('id-ID')} {product.unit}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <Button
            className="h-9 flex-1"
            onClick={() => addItem(product)}
            aria-label={`Tambah ${product.name} ke keranjang`}
          >
            <Plus className="size-4" />
            Keranjang
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-9"
            onClick={() => onChat(product)}
            aria-label={`Chat penjual ${product.name}`}
          >
            <MessageCircle className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

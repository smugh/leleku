'use client'

import Image from 'next/image'
import { ShieldCheck, Truck, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero({ onBrowse }: { onBrowse: () => void }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-kolam-lele.png"
          alt="Kolam budidaya lele di pedesaan Indonesia"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-20 lg:px-8 lg:py-28">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <BadgeCheck className="size-4" />
            Marketplace Ternak Lele #1 di Indonesia
          </span>
          <h1 className="mt-4 text-balance font-heading text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
            Jual beli lele langsung dari peternak terpercaya
          </h1>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Dari benih, indukan unggul, lele konsumsi siap panen, hingga pakan
            dan perlengkapan kolam. Harga peternak, kualitas terjamin,
            pengiriman aman ke seluruh nusantara.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="h-11 px-5 text-sm" onClick={onBrowse}>
              Mulai Belanja
            </Button>
            <Button
              variant="outline"
              className="h-11 px-5 text-sm"
              onClick={onBrowse}
            >
              Lihat Kategori
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <ShieldCheck className="size-5 text-primary" />
              Peternak terverifikasi
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <Truck className="size-5 text-primary" />
              Pengiriman beroksigen
            </span>
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <BadgeCheck className="size-5 text-primary" />
              Garansi ikan hidup
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'
import {
  Wallet,
  Package,
  ShoppingBag,
  Star,
  TrendingUp,
  Plus,
  Pencil,
  ArrowLeft,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { products, sellers, formatRupiah } from '@/lib/data'

const seller = sellers.s1
const myProducts = products.filter((p) => p.sellerId === seller.id)

const stats = [
  {
    label: 'Pendapatan Bulan Ini',
    value: formatRupiah(18450000),
    icon: Wallet,
    trend: '+12,4%',
  },
  {
    label: 'Pesanan Baru',
    value: '37',
    icon: ShoppingBag,
    trend: '+8 hari ini',
  },
  {
    label: 'Produk Aktif',
    value: String(myProducts.length),
    icon: Package,
    trend: 'Semua tersedia',
  },
  {
    label: 'Rating Toko',
    value: seller.rating.toFixed(1),
    icon: Star,
    trend: `${seller.totalSold.toLocaleString('id-ID')} terjual`,
  },
]

const recentOrders = [
  {
    id: 'INV-2401',
    buyer: 'Warung Pecel Lele Mas Bro',
    item: 'Lele Sangkuriang Konsumsi',
    qty: '50 kg',
    total: 1100000,
    status: 'Perlu Dikirim',
  },
  {
    id: 'INV-2402',
    buyer: 'Katering Bu Tini',
    item: 'Lele Organik Premium',
    qty: '20 kg',
    total: 520000,
    status: 'Diproses',
  },
  {
    id: 'INV-2403',
    buyer: 'Pak Anton',
    item: 'Benih Lele Mutiara 3-4 cm',
    qty: '3.000 ekor',
    total: 480000,
    status: 'Selesai',
  },
  {
    id: 'INV-2404',
    buyer: 'Kolam Berkah Jaya',
    item: 'Benih Lele Mutiara 3-4 cm',
    qty: '5.000 ekor',
    total: 800000,
    status: 'Selesai',
  },
]

const statusStyles: Record<string, string> = {
  'Perlu Dikirim': 'bg-accent/20 text-accent-foreground',
  Diproses: 'bg-primary/15 text-primary',
  Selesai: 'bg-muted text-muted-foreground',
}

export function SellerDashboard({ onBack }: { onBack: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Button
        variant="ghost"
        className="mb-4 h-9 px-2"
        onClick={onBack}
      >
        <ArrowLeft className="size-4" />
        Kembali ke marketplace
      </Button>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
            {seller.initials}
          </span>
          <div>
            <h1 className="font-heading text-xl font-bold text-foreground">
              {seller.name}
            </h1>
            <p className="text-sm text-muted-foreground">
              {seller.location} · Bergabung {seller.since}
            </p>
          </div>
        </div>
        <Button className="h-10 px-4">
          <Plus className="size-4" />
          Tambah Produk
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                <TrendingUp className="size-3.5" />
                {s.trend}
              </span>
            </div>
            <p className="mt-3 font-heading text-2xl font-bold text-foreground">
              {s.value}
            </p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-heading text-base font-bold text-foreground">
                Pesanan Terbaru
              </h2>
              <Button variant="link" className="h-auto p-0 text-sm">
                Lihat semua
              </Button>
            </div>
            <ul className="divide-y divide-border">
              {recentOrders.map((o) => (
                <li
                  key={o.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-card-foreground">
                      {o.buyer}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {o.id} · {o.item} · {o.qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-foreground">
                      {formatRupiah(o.total)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[o.status]}`}
                    >
                      {o.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-heading text-base font-bold text-foreground">
                Produk Saya
              </h2>
            </div>
            <ul className="divide-y divide-border">
              {myProducts.map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={p.image || '/placeholder.svg'}
                      alt={p.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium text-card-foreground">
                      {p.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatRupiah(p.price)} / {p.unit} · stok{' '}
                      {p.stock.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    aria-label={`Edit ${p.name}`}
                  >
                    <Pencil className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

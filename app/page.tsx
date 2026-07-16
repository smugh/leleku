'use client'

import { useState } from 'react'
import { Fish } from 'lucide-react'
import { CartProvider } from '@/lib/cart-context'
import { SiteHeader, type View } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Catalog } from '@/components/catalog'
import { CartSheet } from '@/components/cart-sheet'
import { SellerDashboard } from '@/components/seller-dashboard'
import { ChatWidget } from '@/components/chat-widget'
import type { Product } from '@/lib/data'

export default function Page() {
  const [view, setView] = useState<View>('belanja')
  const [query, setQuery] = useState('')
  const [chatProduct, setChatProduct] = useState<Product | null>(null)

  function goToCatalog() {
    setView('belanja')
    document
      .getElementById('katalog')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader
          query={query}
          onQueryChange={setQuery}
          view={view}
          onViewChange={setView}
        />

        <main className="flex-1">
          {view === 'belanja' ? (
            <>
              {query.trim() === '' ? <Hero onBrowse={goToCatalog} /> : null}
              <Catalog query={query} onChat={setChatProduct} />
            </>
          ) : (
            <SellerDashboard onBack={() => setView('belanja')} />
          )}
        </main>

        <SiteFooter />
        <CartSheet />
        <ChatWidget
          product={chatProduct}
          onClose={() => setChatProduct(null)}
        />
      </div>
    </CartProvider>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Fish className="size-4" />
              </span>
              <span className="font-heading text-base font-extrabold text-foreground">
                Lapak<span className="text-primary">Lele</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Marketplace khusus ternak lele yang menghubungkan peternak dengan
              pembeli di seluruh Indonesia. Harga peternak, kualitas terjamin.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <FooterCol
              title="Marketplace"
              links={['Lele Konsumsi', 'Benih & Bibit', 'Indukan', 'Pakan']}
            />
            <FooterCol
              title="Peternak"
              links={['Mulai Berjualan', 'Pusat Bantuan', 'Panduan Kirim']}
            />
            <FooterCol
              title="Perusahaan"
              links={['Tentang Kami', 'Kontak', 'Kebijakan Privasi']}
            />
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} LapakLele. Demo marketplace ternak lele.
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { X, Send, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { sellers, formatRupiah, type Product } from '@/lib/data'

type Message = {
  id: number
  from: 'buyer' | 'seller'
  text: string
}

const cannedReplies = [
  'Halo kak, terima kasih sudah menghubungi. Stok masih tersedia dan siap kirim hari ini.',
  'Untuk pengiriman kami pakai mobil tangki beroksigen ya kak, ikan dijamin sampai dalam kondisi hidup.',
  'Bisa kak, untuk pembelian jumlah besar ada harga khusus. Boleh info perkiraan kebutuhannya berapa?',
  'Siap kak, silakan langsung checkout saja. Nanti kami konfirmasi jadwal pengirimannya.',
]

export function ChatWidget({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  const seller = product ? sellers[product.sellerId] : null
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const replyIndex = useRef(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (product && seller) {
      replyIndex.current = 0
      setMessages([
        {
          id: Date.now(),
          from: 'seller',
          text: `Halo! Selamat datang di ${seller.name}. Ada yang bisa kami bantu soal "${product.name}"?`,
        },
      ])
    }
  }, [product, seller])

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages])

  if (!product || !seller) return null

  function send() {
    const text = draft.trim()
    if (!text) return
    const buyerMsg: Message = { id: Date.now(), from: 'buyer', text }
    setMessages((prev) => [...prev, buyerMsg])
    setDraft('')

    const reply = cannedReplies[replyIndex.current % cannedReplies.length]
    replyIndex.current += 1
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'seller', text: reply },
      ])
    }, 800)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (
      e.key === 'Enter' &&
      !e.nativeEvent.isComposing &&
      e.keyCode !== 229
    ) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:bottom-6 sm:right-6">
      <div className="flex items-center gap-3 border-b border-border bg-primary px-4 py-3 text-primary-foreground">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20 text-sm font-bold">
          {seller.initials}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 truncate text-sm font-semibold">
            {seller.name}
            {seller.verified ? <BadgeCheck className="size-4 shrink-0" /> : null}
          </p>
          <p className="truncate text-xs opacity-80">
            Biasanya balas dalam beberapa menit
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={onClose}
          aria-label="Tutup chat"
        >
          <X className="size-5" />
        </Button>
      </div>

      <div className="flex items-center gap-3 border-b border-border bg-muted/50 px-4 py-2.5">
        <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image || '/placeholder.svg'}
            alt={product.name}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="line-clamp-1 text-xs font-medium text-card-foreground">
            {product.name}
          </p>
          <p className="text-sm font-bold text-primary">
            {formatRupiah(product.price)}{' '}
            <span className="text-xs font-normal text-muted-foreground">
              / {product.unit}
            </span>
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex h-72 flex-col gap-2 overflow-y-auto bg-background px-4 py-3"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
              m.from === 'buyer'
                ? 'self-end rounded-br-sm bg-primary text-primary-foreground'
                : 'self-start rounded-bl-sm bg-muted text-foreground'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-border p-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tulis pesan..."
          className="h-10 flex-1 rounded-full border border-border bg-background px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/30"
          aria-label="Tulis pesan"
        />
        <Button
          size="icon"
          className="size-10 shrink-0 rounded-full"
          onClick={send}
          aria-label="Kirim pesan"
        >
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  )
}

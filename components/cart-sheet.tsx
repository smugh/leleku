'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { formatRupiah } from '@/lib/data'

const ONGKIR = 25000

export function CartSheet() {
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal, clear } =
    useCart()
  const [checkout, setCheckout] = useState(false)
  const [done, setDone] = useState(false)

  if (!isOpen) return null

  const total = subtotal + (items.length > 0 ? ONGKIR : 0)

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    setDone(true)
    clear()
  }

  function handleClose() {
    closeCart()
    // reset after close animation-less
    setTimeout(() => {
      setCheckout(false)
      setDone(false)
    }, 200)
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Tutup keranjang"
        onClick={handleClose}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
      />
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-heading text-lg font-bold text-foreground">
            {done
              ? 'Pesanan Berhasil'
              : checkout
                ? 'Checkout'
                : 'Keranjang Belanja'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            className="size-9"
            onClick={handleClose}
            aria-label="Tutup"
          >
            <X className="size-5" />
          </Button>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <CheckCircle2 className="size-16 text-primary" />
            <div>
              <p className="font-heading text-xl font-bold text-foreground">
                Terima kasih!
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Pesanan Anda sudah diteruskan ke peternak. Penjual akan
                mengonfirmasi ketersediaan dan jadwal pengiriman melalui chat.
              </p>
            </div>
            <Button className="mt-2 h-10 px-6" onClick={handleClose}>
              Lanjut Belanja
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingCart className="size-12 text-muted-foreground" />
            <p className="font-medium text-foreground">
              Keranjang masih kosong
            </p>
            <p className="text-sm text-muted-foreground">
              Yuk tambahkan lele, benih, atau pakan favorit Anda.
            </p>
            <Button className="mt-2 h-10 px-6" onClick={handleClose}>
              Mulai Belanja
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {checkout ? (
                <CheckoutForm onSubmit={handlePlaceOrder} formId="checkout" />
              ) : (
                <ul className="flex flex-col gap-3">
                  {items.map(({ product, qty }) => (
                    <li
                      key={product.id}
                      className="flex gap-3 rounded-xl border border-border bg-card p-3"
                    >
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={product.image || '/placeholder.svg'}
                          alt={product.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="line-clamp-2 text-sm font-medium text-card-foreground">
                          {product.name}
                        </p>
                        <p className="text-sm font-semibold text-primary">
                          {formatRupiah(product.price)}
                          <span className="text-xs font-normal text-muted-foreground">
                            {' '}
                            / {product.unit}
                          </span>
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1 rounded-lg border border-border">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(product.id, qty - product.minOrder)
                              }
                              className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                              aria-label="Kurangi jumlah"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="min-w-[2.5rem] text-center text-sm font-medium text-foreground">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(product.id, qty + product.minOrder)
                              }
                              className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                              aria-label="Tambah jumlah"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            aria-label="Hapus item"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-border px-5 py-4">
              <dl className="flex flex-col gap-1.5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="font-medium text-foreground">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Ongkos kirim</dt>
                  <dd className="font-medium text-foreground">
                    {formatRupiah(ONGKIR)}
                  </dd>
                </div>
                <div className="mt-1 flex items-center justify-between border-t border-border pt-2">
                  <dt className="font-semibold text-foreground">Total</dt>
                  <dd className="font-heading text-lg font-bold text-primary">
                    {formatRupiah(total)}
                  </dd>
                </div>
              </dl>

              {checkout ? (
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="outline"
                    className="h-11 flex-1"
                    onClick={() => setCheckout(false)}
                  >
                    Kembali
                  </Button>
                  <Button type="submit" form="checkout" className="h-11 flex-1">
                    Buat Pesanan
                  </Button>
                </div>
              ) : (
                <Button
                  className="mt-4 h-11 w-full"
                  onClick={() => setCheckout(true)}
                >
                  Lanjut ke Checkout
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function CheckoutForm({
  onSubmit,
  formId,
}: {
  onSubmit: (e: React.FormEvent) => void
  formId: string
}) {
  return (
    <form id={formId} onSubmit={onSubmit} className="flex flex-col gap-4">
      <Field label="Nama Lengkap" htmlFor="nama">
        <input id="nama" required className={inputClass} placeholder="Budi Santoso" />
      </Field>
      <Field label="Nomor WhatsApp" htmlFor="wa">
        <input
          id="wa"
          required
          type="tel"
          className={inputClass}
          placeholder="0812xxxxxxxx"
        />
      </Field>
      <Field label="Alamat Pengiriman" htmlFor="alamat">
        <textarea
          id="alamat"
          required
          rows={3}
          className={`${inputClass} h-auto py-2 resize-none`}
          placeholder="Jalan, desa/kelurahan, kecamatan, kota, kode pos"
        />
      </Field>
      <Field label="Metode Pembayaran" htmlFor="bayar">
        <select id="bayar" className={inputClass} defaultValue="transfer">
          <option value="transfer">Transfer Bank</option>
          <option value="cod">COD (Bayar di Tempat)</option>
          <option value="ewallet">E-Wallet</option>
        </select>
      </Field>
      <p className="text-xs text-muted-foreground">
        Ini adalah demo. Tidak ada pembayaran sungguhan yang diproses.
      </p>
    </form>
  )
}

const inputClass =
  'h-11 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/30'

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}

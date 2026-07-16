export type CategoryId =
  | 'konsumsi'
  | 'benih'
  | 'indukan'
  | 'pakan'
  | 'perlengkapan'

export type Category = {
  id: CategoryId
  label: string
  description: string
}

export const categories: Category[] = [
  {
    id: 'konsumsi',
    label: 'Lele Konsumsi',
    description: 'Siap panen, dijual per kilogram',
  },
  {
    id: 'benih',
    label: 'Benih / Bibit',
    description: 'Benih sehat berbagai ukuran',
  },
  {
    id: 'indukan',
    label: 'Indukan',
    description: 'Indukan unggul untuk pembenihan',
  },
  {
    id: 'pakan',
    label: 'Pakan',
    description: 'Pelet & probiotik berkualitas',
  },
  {
    id: 'perlengkapan',
    label: 'Perlengkapan',
    description: 'Terpal, kolam, & peralatan',
  },
]

export type Seller = {
  id: string
  name: string
  location: string
  rating: number
  totalSold: number
  responseRate: number
  since: number
  verified: boolean
  initials: string
}

export const sellers: Record<string, Seller> = {
  s1: {
    id: 's1',
    name: 'Tani Lele Boyolali',
    location: 'Boyolali, Jawa Tengah',
    rating: 4.9,
    totalSold: 3120,
    responseRate: 98,
    since: 2018,
    verified: true,
    initials: 'TL',
  },
  s2: {
    id: 's2',
    name: 'Mina Jaya Sejahtera',
    location: 'Tulungagung, Jawa Timur',
    rating: 4.8,
    totalSold: 2450,
    responseRate: 95,
    since: 2016,
    verified: true,
    initials: 'MJ',
  },
  s3: {
    id: 's3',
    name: 'Benih Lele Sukamaju',
    location: 'Bogor, Jawa Barat',
    rating: 4.7,
    totalSold: 1890,
    responseRate: 92,
    since: 2020,
    verified: true,
    initials: 'BS',
  },
  s4: {
    id: 's4',
    name: 'Toko Akuakultur Nusantara',
    location: 'Sidoarjo, Jawa Timur',
    rating: 4.9,
    totalSold: 5210,
    responseRate: 99,
    since: 2015,
    verified: true,
    initials: 'AN',
  },
}

export type Product = {
  id: string
  name: string
  category: CategoryId
  price: number
  unit: string
  image: string
  sellerId: string
  location: string
  rating: number
  sold: number
  stock: number
  minOrder: number
  badge?: string
  description: string
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Lele Sangkuriang Konsumsi Ukuran 7-9 ekor/kg',
    category: 'konsumsi',
    price: 22000,
    unit: 'kg',
    image: '/images/lele-konsumsi.png',
    sellerId: 's1',
    location: 'Boyolali, Jawa Tengah',
    rating: 4.9,
    sold: 1240,
    stock: 850,
    minOrder: 10,
    badge: 'Terlaris',
    description:
      'Lele Sangkuriang segar siap panen, ukuran seragam 7-9 ekor per kg. Dipanen di hari pengiriman, cocok untuk warung pecel lele, restoran, dan katering.',
  },
  {
    id: 'p2',
    name: 'Lele Mutiara Sortir Grosir 8-10 ekor/kg',
    category: 'konsumsi',
    price: 20500,
    unit: 'kg',
    image: '/images/lele-sortir.png',
    sellerId: 's2',
    location: 'Tulungagung, Jawa Timur',
    rating: 4.8,
    sold: 980,
    stock: 1200,
    minOrder: 25,
    badge: 'Grosir',
    description:
      'Lele Mutiara hasil sortir rapi untuk kebutuhan grosir. Harga khusus pembelian dalam jumlah besar, pengiriman menggunakan mobil tangki beroksigen.',
  },
  {
    id: 'p3',
    name: 'Benih Lele Sangkuriang Ukuran 5-7 cm',
    category: 'benih',
    price: 250,
    unit: 'ekor',
    image: '/images/benih-lele.png',
    sellerId: 's3',
    location: 'Bogor, Jawa Barat',
    rating: 4.7,
    sold: 3200,
    stock: 50000,
    minOrder: 1000,
    badge: 'Bebas Sortir',
    description:
      'Benih lele Sangkuriang sehat dan lincah, ukuran 5-7 cm. Sudah melewati proses grading, tingkat kelulusan hidup tinggi. Bonus benih untuk pembelian di atas 5.000 ekor.',
  },
  {
    id: 'p4',
    name: 'Benih Lele Mutiara Ukuran 3-4 cm',
    category: 'benih',
    price: 160,
    unit: 'ekor',
    image: '/images/benih-lele.png',
    sellerId: 's1',
    location: 'Boyolali, Jawa Tengah',
    rating: 4.9,
    sold: 4100,
    stock: 80000,
    minOrder: 2000,
    description:
      'Benih lele Mutiara ukuran 3-4 cm, cocok untuk pembesaran dengan modal terjangkau. Dikemas dengan kantong plastik beroksigen dan siap kirim ke seluruh Jawa.',
  },
  {
    id: 'p5',
    name: 'Indukan Lele Sangkuriang Betina Siap Pijah',
    category: 'indukan',
    price: 145000,
    unit: 'ekor',
    image: '/images/indukan-lele.png',
    sellerId: 's3',
    location: 'Bogor, Jawa Barat',
    rating: 4.8,
    sold: 320,
    stock: 60,
    minOrder: 2,
    badge: 'Unggul',
    description:
      'Indukan lele Sangkuriang betina bobot 800g-1,2kg, sudah matang gonad dan siap pijah. Keturunan unggul dengan produktivitas telur tinggi.',
  },
  {
    id: 'p6',
    name: 'Indukan Lele Mutiara Jantan Bersertifikat',
    category: 'indukan',
    price: 165000,
    unit: 'ekor',
    image: '/images/indukan-lele.png',
    sellerId: 's2',
    location: 'Tulungagung, Jawa Timur',
    rating: 4.9,
    sold: 210,
    stock: 45,
    minOrder: 2,
    description:
      'Indukan lele Mutiara jantan bersertifikat dari balai benih, genetik murni. Ideal untuk memperbaiki kualitas keturunan pada usaha pembenihan.',
  },
  {
    id: 'p7',
    name: 'Pelet Apung Protein 31% Karung 30 kg',
    category: 'pakan',
    price: 285000,
    unit: 'karung',
    image: '/images/pakan-pelet.png',
    sellerId: 's4',
    location: 'Sidoarjo, Jawa Timur',
    rating: 4.9,
    sold: 2600,
    stock: 500,
    minOrder: 1,
    badge: 'Terlaris',
    description:
      'Pelet apung berprotein 31% untuk pertumbuhan optimal lele. Kemasan karung 30 kg, tidak mudah hancur di air, konversi pakan efisien.',
  },
  {
    id: 'p8',
    name: 'Probiotik Kolam Lele 1 Liter',
    category: 'pakan',
    price: 55000,
    unit: 'botol',
    image: '/images/probiotik.png',
    sellerId: 's4',
    location: 'Sidoarjo, Jawa Timur',
    rating: 4.7,
    sold: 1450,
    stock: 320,
    minOrder: 1,
    description:
      'Probiotik untuk menjaga kualitas air kolam, mengurai amonia, dan mempercepat pertumbuhan lele. Cukup untuk perawatan kolam hingga 2 bulan.',
  },
  {
    id: 'p9',
    name: 'Terpal Kolam Bundar Diameter 2m + Rangka',
    category: 'perlengkapan',
    price: 320000,
    unit: 'set',
    image: '/images/terpal-kolam.png',
    sellerId: 's4',
    location: 'Sidoarjo, Jawa Timur',
    rating: 4.8,
    sold: 760,
    stock: 140,
    minOrder: 1,
    badge: 'Paket Hemat',
    description:
      'Paket kolam terpal bundar diameter 2 meter lengkap dengan rangka besi galvanis. Bahan terpal tebal anti bocor, mudah dipasang tanpa alat khusus.',
  },
  {
    id: 'p10',
    name: 'Lele Konsumsi Organik Premium 6-8 ekor/kg',
    category: 'konsumsi',
    price: 26000,
    unit: 'kg',
    image: '/images/lele-konsumsi.png',
    sellerId: 's1',
    location: 'Boyolali, Jawa Tengah',
    rating: 5.0,
    sold: 540,
    stock: 400,
    minOrder: 5,
    badge: 'Premium',
    description:
      'Lele konsumsi dibesarkan dengan pakan organik dan probiotik alami, daging lebih padat dan tidak berbau lumpur. Cocok untuk restoran premium.',
  },
  {
    id: 'p11',
    name: 'Benih Lele Phyton Ukuran 7-9 cm',
    category: 'benih',
    price: 320,
    unit: 'ekor',
    image: '/images/benih-lele.png',
    sellerId: 's2',
    location: 'Tulungagung, Jawa Timur',
    rating: 4.8,
    sold: 1800,
    stock: 30000,
    minOrder: 1000,
    description:
      'Benih lele Phyton ukuran besar 7-9 cm, lebih tahan penyakit dan cepat panen. Sangat direkomendasikan untuk pemula agar risiko kematian rendah.',
  },
  {
    id: 'p12',
    name: 'Serokan & Ember Panen Lele Set Lengkap',
    category: 'perlengkapan',
    price: 95000,
    unit: 'set',
    image: '/images/terpal-kolam.png',
    sellerId: 's4',
    location: 'Sidoarjo, Jawa Timur',
    rating: 4.6,
    sold: 430,
    stock: 210,
    minOrder: 1,
    description:
      'Set peralatan panen berisi serokan jaring halus dan ember sortir bergradasi. Mempermudah proses sortir dan panen tanpa melukai ikan.',
  },
]

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

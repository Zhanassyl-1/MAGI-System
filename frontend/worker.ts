interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  GOOGLE_SHEETS_CSV_URL?: string
}

interface Product {
  id: string
  name: string
  price: string
  composition: string
  image_url: string
  in_stock: boolean
  category: string
}

declare const caches: { default: Cache }

const fallbackProducts: Product[] = [
  { id: 'product-01', name: 'Фрикадельки', price: '2 135 ₸', composition: 'Фарш из говядины, лук, рис, соль, перец', image_url: '/products/01-frikadelki.jpeg', in_stock: true, category: 'Полуфабрикаты' },
  { id: 'product-02', name: 'Котлеты', price: '3 405 ₸', composition: 'Фарш из говядины, лук, соль, перец', image_url: '/products/02-kotlety.jpeg', in_stock: true, category: 'Полуфабрикаты' },
  { id: 'product-03', name: 'Пельмени', price: '1 225 ₸', composition: 'Фарш из говядины, лук, соль, перец, тесто', image_url: '/products/03-tushpara.jpeg', in_stock: true, category: 'Полуфабрикаты' },
  { id: 'product-04', name: 'Тефтели', price: '4 210 ₸', composition: 'Фарш из говядины, лук, соль, перец', image_url: '/products/04-tefteli.jpeg', in_stock: true, category: 'Полуфабрикаты' },
  { id: 'product-05', name: 'Голубцы', price: '2 000 ₸', composition: 'Фарш из говядины, капуста, лук, соль, перец', image_url: '/products/05-golubtsy.jpeg', in_stock: true, category: 'Полуфабрикаты' },
  { id: 'product-06', name: 'Колбаса «Чесночная»', price: '≈ 4 500 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, белковый стабилизатор, соль, питьевая вода, натуральные специи, лавровый лист, перец, чеснок', image_url: '/products/06-chesnochnaya.jpeg', in_stock: true, category: 'Колбасные изделия' },
  { id: 'product-07', name: 'Колбаса «Дастархан»', price: '≈ 4 700 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', image_url: '/products/07-dastarkhan.jpeg', in_stock: true, category: 'Колбасные изделия' },
  { id: 'product-08', name: 'Колбаса «Асадал»', price: '≈ 5 000 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', image_url: '/products/08-asadal.jpeg', in_stock: true, category: 'Колбасные изделия' },
]

function parseCsv(csv: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  const input = csv.replace(/^\uFEFF/, '')

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i]
    if (char === '"' && quoted && input[i + 1] === '"') {
      field += '"'
      i += 1
    } else if (char === '"') {
      quoted = !quoted
    } else if (char === ',' && !quoted) {
      row.push(field.trim())
      field = ''
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && input[i + 1] === '\n') i += 1
      row.push(field.trim())
      if (row.some((value) => value.length > 0)) rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim())
    if (row.some((value) => value.length > 0)) rows.push(row)
  }
  return rows
}

function parseStock(value: string): boolean {
  return /^(true|1|yes|да|в наличии|есть)$/i.test(value.trim())
}

function parseProducts(csv: string): Product[] {
  const [headerRow, ...rows] = parseCsv(csv)
  if (!headerRow || rows.length === 0) return []
  const normalize = (value: string) => value.toLocaleLowerCase('ru').replace(/[^а-яёa-z0-9]/gi, '')
  const headers = headerRow.map(normalize)
  const columns = {
    id: ['id', 'код'], name: ['name', 'название', 'названиерус', 'названиеру'],
    price: ['price', 'цена'], composition: ['composition', 'состав', 'составрус', 'составру', 'ingredients'],
    image_url: ['imageurl', 'фото', 'ссылканафото', 'фотопубличнаяссылка'],
    in_stock: ['instock', 'наличие', 'вналичии', 'есть'], category: ['category', 'категория', 'категориярус', 'категорияру'],
  }
  const index = Object.fromEntries(Object.entries(columns).map(([key, aliases]) => [key, headers.findIndex((header) => aliases.includes(header))])) as Record<keyof Product, number>
  const at = (cells: string[], key: keyof Product) => index[key] < 0 ? '' : cells[index[key]]?.trim() ?? ''

  return rows.map((cells, position) => ({
    id: at(cells, 'id') || `product-${String(position + 1).padStart(2, '0')}`,
    name: at(cells, 'name'),
    price: at(cells, 'price'),
    composition: at(cells, 'composition'),
    image_url: at(cells, 'image_url'),
    in_stock: parseStock(at(cells, 'in_stock')),
    category: at(cells, 'category') || 'Другое',
  })).filter((product) => product.name.length > 0)
}

function jsonResponse(products: Product[]): Response {
  return new Response(JSON.stringify(products), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  })
}

async function getProducts(request: Request, env: Env): Promise<Response> {
  const cacheKey = new Request(new URL('/api/products', request.url).toString(), { method: 'GET' })
  const cached = await caches.default.match(cacheKey)
  if (cached) return cached

  let products = fallbackProducts
  if (env.GOOGLE_SHEETS_CSV_URL) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8_000)
    try {
      const upstream = await fetch(env.GOOGLE_SHEETS_CSV_URL, { headers: { Accept: 'text/csv' }, signal: controller.signal })
      if (upstream.ok) {
        const parsed = parseProducts(await upstream.text())
        if (parsed.length > 0) products = parsed
      }
    } catch {
      // Serve the built-in catalog when Google Sheets is unavailable.
    } finally {
      clearTimeout(timeout)
    }
  }

  const response = jsonResponse(products)
  await caches.default.put(cacheKey, response.clone())
  return response
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/products') {
      if (request.method !== 'GET') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET' } })
      return getProducts(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  GOOGLE_SHEETS_CSV_URL?: string
}

interface Product {
  id: string
  name: string
  name_kk: string
  price: string
  weight_or_unit: string
  weight_or_unit_kk: string
  composition: string
  composition_kk: string
  image_url: string
  in_stock: boolean
  category: string
  category_kk: string
  description: string
  description_kk: string
  short_description: string
  short_description_kk: string
}

declare const caches: { default: Cache }

const fallbackProducts: Product[] = [
  { id: 'product-01', name: 'Фрикадельки', name_kk: 'Ет түйіршіктері', category: 'Полуфабрикаты', category_kk: 'Жартылай фабрикаттар', weight_or_unit: '500 г', weight_or_unit_kk: '500 г', price: '2 135 ₸', composition: 'Фарш из говядины, лук, рис, соль, перец', composition_kk: 'Тартылған сиыр еті, пияз, күріш, тұз, бұрыш', image_url: '/products/01-frikadelki.jpeg', in_stock: true, description: 'Из говядины, 500 г.', description_kk: 'Сиыр етінен, 500 г.', short_description: 'Из говядины · 500 г', short_description_kk: 'Сиыр етінен · 500 г' },
  { id: 'product-02', name: 'Котлеты', name_kk: 'Котлеттер', category: 'Полуфабрикаты', category_kk: 'Жартылай фабрикаттар', weight_or_unit: '800 г', weight_or_unit_kk: '800 г', price: '3 405 ₸', composition: 'Фарш из говядины, лук, соль, перец', composition_kk: 'Тартылған сиыр еті, пияз, тұз, бұрыш', image_url: '/products/02-kotlety.jpeg', in_stock: true, description: 'Из говядины, 800 г.', description_kk: 'Сиыр етінен, 800 г.', short_description: 'Из говядины · 800 г', short_description_kk: 'Сиыр етінен · 800 г' },
  { id: 'product-03', name: 'Пельмени', name_kk: 'Тұшпара', category: 'Полуфабрикаты', category_kk: 'Жартылай фабрикаттар', weight_or_unit: '350 г', weight_or_unit_kk: '350 г', price: '1 225 ₸', composition: 'Фарш из говядины, лук, соль, перец, тесто', composition_kk: 'Тартылған сиырдың еті, пияз, тұз, бұрыш, қамыр', image_url: '/products/03-tushpara.jpeg', in_stock: true, description: 'Из говядины, 350 г.', description_kk: 'Сиыр етінен, 350 г.', short_description: 'Из говядины · 350 г', short_description_kk: 'Сиыр етінен · 350 г' },
  { id: 'product-04', name: 'Тефтели', name_kk: 'Ет домалақтары', category: 'Полуфабрикаты', category_kk: 'Жартылай фабрикаттар', weight_or_unit: 'кг', weight_or_unit_kk: 'кг', price: '4 210 ₸', composition: 'Фарш из говядины, лук, соль, перец', composition_kk: 'Тартылған сиыр еті, пияз, тұз, бұрыш', image_url: '/products/04-tefteli.jpeg', in_stock: true, description: 'Из говядины; цена указана за килограмм.', description_kk: 'Сиыр етінен; бағасы килограмына.', short_description: 'Из говядины · цена за килограмм', short_description_kk: 'Сиыр етінен · килограмының бағасы' },
  { id: 'product-05', name: 'Голубцы', name_kk: 'Орамжапырақ орамасы', category: 'Полуфабрикаты', category_kk: 'Жартылай фабрикаттар', weight_or_unit: '800 г', weight_or_unit_kk: '800 г', price: '2 000 ₸', composition: 'Фарш из говядины, капуста, лук, соль, перец', composition_kk: 'Тартылған сиыр еті, орамжапырақ, пияз, тұз, бұрыш', image_url: '/products/05-golubtsy.jpeg', in_stock: true, description: 'Из говядины, 800 г.', description_kk: 'Сиыр етінен, 800 г.', short_description: 'Из говядины · 800 г', short_description_kk: 'Сиыр етінен · 800 г' },
  { id: 'product-06', name: 'Колбаса «Чесночная»', name_kk: '«Сарымсақты» шұжығы', category: 'Колбасные изделия', category_kk: 'Шұжық өнімдері', weight_or_unit: 'кг', weight_or_unit_kk: 'кг', price: '≈ 4 500 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, белковый стабилизатор, соль, питьевая вода, натуральные специи, лавровый лист, перец, чеснок', composition_kk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ақуыз тұрақтандырғышы, ас тұзы, ауыз су, табиғи дәмдеуіштер, лавр жапырағы, бұрыш, сарымсақ', image_url: '/products/06-chesnochnaya.jpeg', in_stock: true, description: 'Ориентировочная цена до подтверждения владельцем.', description_kk: 'Иесі растағанға дейінгі болжамды баға.', short_description: 'Ориентировочная цена · за килограмм', short_description_kk: 'Болжамды баға · килограмына' },
  { id: 'product-07', name: 'Колбаса «Дастархан»', name_kk: '«Дастархан» шұжығы', category: 'Колбасные изделия', category_kk: 'Шұжық өнімдері', weight_or_unit: 'кг', weight_or_unit_kk: 'кг', price: '≈ 4 700 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', composition_kk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ас тұзы, ақуыз тұрақтандырғышы, табиғи дәмдеуіштер, сарымсақ, лавр жапырағы, бұрыш', image_url: '/products/07-dastarkhan.jpeg', in_stock: true, description: 'Ориентировочная цена до подтверждения владельцем.', description_kk: 'Иесі растағанға дейінгі болжамды баға.', short_description: 'Ориентировочная цена · за килограмм', short_description_kk: 'Болжамды баға · килограмына' },
  { id: 'product-08', name: 'Колбаса «Асадал»', name_kk: '«Асадал» шұжығы', category: 'Колбасные изделия', category_kk: 'Шұжық өнімдері', weight_or_unit: 'кг', weight_or_unit_kk: 'кг', price: '≈ 5 000 ₸/кг', composition: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', composition_kk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ас тұзы, ақуыз тұрақтандырғышы, табиғи дәмдеуіштер, сарымсақ, лавр жапырағы, бұрыш', image_url: '/products/08-asadal.jpeg', in_stock: true, description: 'Ориентировочная цена до подтверждения владельцем.', description_kk: 'Иесі растағанға дейінгі болжамды баға.', short_description: 'Ориентировочная цена · за килограмм', short_description_kk: 'Болжамды баға · килограмына' },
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
    id: ['id', 'код'], name: ['name', 'название', 'названиерус', 'названиеру'], name_kk: ['namekk', 'названиеказ', 'названиекк'],
    price: ['price', 'цена'], weight_or_unit: ['weightorunit', 'вес', 'весилиединица'], weight_or_unit_kk: ['weightorunitkk', 'весилиединицакк'],
    composition: ['composition', 'состав', 'составрус', 'составру', 'ingredients'], composition_kk: ['compositionkk', 'составказ', 'составкк'],
    image_url: ['imageurl', 'фото', 'ссылканафото', 'фотопубличнаяссылка'],
    in_stock: ['instock', 'наличие', 'вналичии', 'есть'], category: ['category', 'категория', 'категориярус', 'категорияру'],
    category_kk: ['categorykk', 'категорияказ', 'категориякк'], description: ['description', 'описание', 'описаниерус'],
    description_kk: ['descriptionkk', 'описаниеказ', 'описаниекк'], short_description: ['shortdescription', 'короткоеописание', 'короткоеописаниерус'],
    short_description_kk: ['shortdescriptionkk', 'короткоеописаниеказ', 'короткоеописаниекк'],
  }
  const index = Object.fromEntries(Object.entries(columns).map(([key, aliases]) => [key, headers.findIndex((header) => aliases.includes(header))])) as Record<keyof Product, number>
  const at = (cells: string[], key: keyof Product) => index[key] < 0 ? '' : cells[index[key]]?.trim() ?? ''

  return rows.map((cells, position) => ({
    id: at(cells, 'id') || `product-${String(position + 1).padStart(2, '0')}`,
    name: at(cells, 'name'),
    name_kk: at(cells, 'name_kk'),
    price: at(cells, 'price'),
    weight_or_unit: at(cells, 'weight_or_unit'),
    weight_or_unit_kk: at(cells, 'weight_or_unit_kk'),
    composition: at(cells, 'composition'),
    composition_kk: at(cells, 'composition_kk'),
    image_url: at(cells, 'image_url'),
    in_stock: parseStock(at(cells, 'in_stock')),
    category: at(cells, 'category') || 'Другое',
    category_kk: at(cells, 'category_kk'),
    description: at(cells, 'description'),
    description_kk: at(cells, 'description_kk'),
    short_description: at(cells, 'short_description'),
    short_description_kk: at(cells, 'short_description_kk'),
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

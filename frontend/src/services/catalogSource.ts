/**
 * Единый источник каталога. Сейчас данные локальные; компонентам не важно,
 * откуда они пришли. Для Google Sheets достаточно добавить адаптер,
 * преобразующий строки опубликованной таблицы в CatalogProduct.
 */
export interface CatalogProduct {
  id: string
  number: string
  name: string
  category: string
  price: string | null
  ingredients: string | null
  shortDescription: string
  description: string
  imageUrl: string | null
  art: string
  nameKk?: string
  categoryKk?: string
  descriptionKk?: string
  ingredientsKk?: string | null
  shortDescriptionKk?: string
}

export interface CatalogSource {
  getProducts(): Promise<CatalogProduct[]>
  getCategories(): Promise<string[]>
}

export const catalogCategories = ['Вся продукция', 'Колбасные изделия', 'Полуфабрикаты']

// Демонстрационные карточки. Значения неизвестных полей остаются пустыми.
export const demoProducts: CatalogProduct[] = [
  { id: 'product-01', number: '01', name: 'Фрикадельки', nameKk: 'Ет түйіршіктері', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '2 135 ₸', ingredients: null, shortDescription: 'Из говядины · 500 г', shortDescriptionKk: 'Сиыр етінен · 500 г', description: 'На карточке указано: из говядины, 500 г. Полный состав на изображении не читается.', descriptionKk: 'Карточкада сиыр етінен жасалғаны және 500 г екені көрсетілген. Толық құрамы анық оқылмайды.', imageUrl: '/products/01-frikadelki.jpeg', art: 'art-warm' },
  { id: 'product-02', number: '02', name: 'Котлеты', nameKk: 'Котлеттер', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '3 405 ₸', ingredients: null, shortDescription: 'Из говядины · 800 г', shortDescriptionKk: 'Сиыр етінен · 800 г', description: 'На карточке указано: из говядины, 800 г. Полный состав на изображении не читается.', descriptionKk: 'Карточкада сиыр етінен жасалғаны және 800 г екені көрсетілген. Толық құрамы анық оқылмайды.', imageUrl: '/products/02-kotlety.jpeg', art: 'art-ruby' },
  { id: 'product-03', number: '03', name: 'Пельмени', nameKk: 'Тұшпара', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '1 225 ₸', ingredients: null, shortDescription: 'Из говядины · 350 г', shortDescriptionKk: 'Сиыр етінен · 350 г', description: 'На карточке указано: из говядины, 350 г. Полный состав на изображении не читается.', descriptionKk: 'Карточкада сиыр етінен жасалғаны және 350 г екені көрсетілген. Толық құрамы анық оқылмайды.', imageUrl: '/products/03-tushpara.jpeg', art: 'art-cream' },
  { id: 'product-04', number: '04', name: 'Тефтели', nameKk: 'Ет домалақтары', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '4 210 ₸', ingredients: null, shortDescription: 'Из говядины · цена за килограмм', shortDescriptionKk: 'Сиыр етінен · килограмының бағасы', description: 'На карточке указано: из говядины; цена указана за килограмм. Полный состав не читается.', descriptionKk: 'Карточкада сиыр етінен жасалғаны және бағасы килограмына екені көрсетілген. Толық құрамы анық оқылмайды.', imageUrl: '/products/04-tefteli.jpeg', art: 'art-dark' },
  { id: 'product-05', number: '05', name: 'Голубцы', nameKk: 'Орамжапырақ орамасы', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '2 000 ₸', ingredients: null, shortDescription: 'Из говядины · 800 г', shortDescriptionKk: 'Сиыр етінен · 800 г', description: 'На карточке указано: из говядины, 800 г. Полный состав на изображении не читается.', descriptionKk: 'Карточкада сиыр етінен жасалғаны және 800 г екені көрсетілген. Толық құрамы анық оқылмайды.', imageUrl: '/products/05-golubtsy.jpeg', art: 'art-olive' },
  { id: 'product-06', number: '06', name: 'Колбаса «Чесночная»', nameKk: '«Сарымсақты» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: null, ingredients: null, shortDescription: 'Цена и состав уточняются.', description: 'Название прочитано с этикетки. Состав и цена на фото неразборчивы.', descriptionKk: 'Атауы жапсырмадан оқылды. Құрамы мен бағасы суреттен анық көрінбейді.', imageUrl: '/products/06-chesnochnaya.jpeg', art: 'art-clay' },
  { id: 'product-07', number: '07', name: 'Колбаса «Дастархан»', nameKk: '«Дастархан» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: null, ingredients: null, shortDescription: 'Цена уточняется.', description: 'На этикетке указано название «Дастархан». Состав слишком мелкий на фото и требует уточнения.', descriptionKk: 'Жапсырмада «Дастархан» атауы көрсетілген. Құрамы суретте тым ұсақ.', imageUrl: '/products/07-dastarkhan.jpeg', art: 'art-ruby' },
  { id: 'product-08', number: '08', name: 'Колбаса «Асала Премиум»', nameKk: '«Асала Премиум» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: null, ingredients: null, shortDescription: 'Цена уточняется.', description: 'Название прочитано с этикетки. Состав слишком мелкий на фото и требует уточнения.', descriptionKk: 'Атауы жапсырмадан оқылды. Құрамы суретте тым ұсақ.', imageUrl: '/products/08-asala-premium.jpeg', art: 'art-olive' },
]

/** Локальный адаптер для демонстрационной версии. */
export const localCatalogSource: CatalogSource = {
  async getProducts() { return demoProducts },
  async getCategories() { return catalogCategories },
}

/** Публичная таблица читается напрямую по опубликованному адресу CSV. */
export async function loadCatalog(): Promise<CatalogProduct[]> {
  const csvUrl = import.meta.env.VITE_CATALOG_CSV_URL
  if (!csvUrl) return localCatalogSource.getProducts()
  try {
    const response = await fetch(csvUrl)
    if (!response.ok) throw new Error('Не удалось загрузить каталог')
    return parseCatalogCsv(await response.text())
  } catch {
    return localCatalogSource.getProducts()
  }
}

/**
 * Задел для таблицы: заголовки листа должны соответствовать ключам
 * CatalogProduct (id, number, name, category, price, ingredients,
 * shortDescription, description, imageUrl, art). URL листа можно передать
 * через VITE_CATALOG_CSV_URL после публикации таблицы для чтения.
 */
export function parseCatalogCsv(csv: string): CatalogProduct[] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index]
    if (char === '"' && quoted && csv[index + 1] === '"') { cell += '"'; index += 1 }
    else if (char === '"') quoted = !quoted
    else if (char === ',' && !quoted) { row.push(cell.trim()); cell = '' }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && csv[index + 1] === '\n') index += 1
      row.push(cell.trim()); cell = ''
      if (row.some((value) => value.length > 0)) rows.push(row)
      row = []
    } else cell += char
  }
  if (cell.length > 0 || row.length > 0) { row.push(cell.trim()); rows.push(row) }
  if (rows.length < 2) return []
  const [headers, ...values] = rows
  const normalize = (value: string) => value.toLocaleLowerCase('ru').replace(/[^а-яёa-z0-9]/gi, '')
  const aliases: Record<string, string[]> = {
    id: ['код', 'id'], name: ['названиерус', 'названиеру', 'название', 'name'], nameKk: ['названиказ', 'названиекз', 'namekk'],
    category: ['категориярус', 'категорияру', 'категория', 'category'], categoryKk: ['категорияказ', 'категориякз', 'categorykk'],
    price: ['цена', 'price'], ingredients: ['составрус', 'составру', 'состав', 'ingredients'], ingredientsKk: ['составказ', 'составкз', 'ingredientskk'],
    description: ['описаниерус', 'описаниеру', 'описание', 'description'], descriptionKk: ['описаниеказ', 'описаниекз', 'descriptionkk'],
    shortDescription: ['короткорус', 'короткору', 'краткорус', 'shortdescription'], shortDescriptionKk: ['короткоказ', 'короткокз', 'краткоказ', 'shortdescriptionkk'],
    imageUrl: ['фотопубличнаяссылка', 'ссылканафото', 'фото', 'imageurl'],
  }
  const fields = Object.fromEntries(Object.entries(aliases).map(([field, names]) => [field, headers.findIndex((header) => names.includes(normalize(header)))]))
  const localImages: Record<string, string> = { 'product-01': '/products/01-frikadelki.jpeg', 'product-02': '/products/02-kotlety.jpeg', 'product-03': '/products/03-tushpara.jpeg', 'product-04': '/products/04-tefteli.jpeg', 'product-05': '/products/05-golubtsy.jpeg', 'product-06': '/products/06-chesnochnaya.jpeg', 'product-07': '/products/07-dastarkhan.jpeg', 'product-08': '/products/08-asala-premium.jpeg' }
  const valueAt = (cells: string[], field: string) => {
    const column = fields[field]
    return typeof column === 'number' && column >= 0 ? (cells[column] ?? '').trim() : ''
  }
  return values.map((cells, index) => {
    const id = valueAt(cells, 'id') || `product-${String(index + 1).padStart(2, '0')}`
    return {
      id, number: String(index + 1).padStart(2, '0'),
      name: valueAt(cells, 'name') || 'Название уточняется', nameKk: valueAt(cells, 'nameKk') || undefined,
      category: valueAt(cells, 'category') || 'Другое', categoryKk: valueAt(cells, 'categoryKk') || undefined,
      price: valueAt(cells, 'price') || null, ingredients: valueAt(cells, 'ingredients') || null, ingredientsKk: valueAt(cells, 'ingredientsKk') || null,
      shortDescription: valueAt(cells, 'shortDescription') || 'Описание уточняется.', shortDescriptionKk: valueAt(cells, 'shortDescriptionKk') || undefined,
      description: valueAt(cells, 'description') || 'Описание уточняется.', descriptionKk: valueAt(cells, 'descriptionKk') || undefined,
      imageUrl: valueAt(cells, 'imageUrl') || localImages[id] || null, art: demoProducts[index]?.art ?? 'art-warm',
    }
  })
}

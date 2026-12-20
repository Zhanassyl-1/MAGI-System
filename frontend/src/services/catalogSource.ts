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
  const rows = csv.trim().split(/\r?\n/).map((row) => row.split(',').map((cell) => cell.trim().replace(/^"|"$/g, '')))
  if (rows.length < 2) return []
  const [headers, ...values] = rows
  return values.map((cells, index) => {
    const record = Object.fromEntries(headers.map((header, column) => [header, cells[column] ?? '']))
    return {
      id: record.id || `product-${index + 1}`,
      number: record.number || String(index + 1).padStart(2, '0'),
      name: record.name || 'Название уточняется',
      category: record.category || 'Другое',
      price: record.price || null,
      ingredients: record.ingredients || null,
      shortDescription: record.shortDescription || 'Описание уточняется.',
      description: record.description || 'Описание уточняется.',
      imageUrl: record.imageUrl || null,
      art: record.art || 'art-warm',
    }
  })
}

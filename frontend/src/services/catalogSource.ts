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
}

export interface CatalogSource {
  getProducts(): Promise<CatalogProduct[]>
  getCategories(): Promise<string[]>
}

export const catalogCategories = ['Вся продукция', 'Варёные', 'Полукопчёные', 'Сырокопчёные', 'Деликатесы']

// Демонстрационные карточки. Значения неизвестных полей остаются пустыми.
export const demoProducts: CatalogProduct[] = [
  { id: 'product-01', number: '01', name: 'Колбаса варёная', category: 'Варёные', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-warm' },
  { id: 'product-02', number: '02', name: 'Колбаса полукопчёная', category: 'Полукопчёные', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-ruby' },
  { id: 'product-03', number: '03', name: 'Колбаса сырокопчёная', category: 'Сырокопчёные', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-dark' },
  { id: 'product-04', number: '04', name: 'Сосиски', category: 'Варёные', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-cream' },
  { id: 'product-05', number: '05', name: 'Мясной деликатес', category: 'Деликатесы', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-olive' },
  { id: 'product-06', number: '06', name: 'Колбаса полукопчёная', category: 'Полукопчёные', price: null, ingredients: null, shortDescription: 'Подробное описание продукта готовится.', description: 'Карточка продукции готовится к публикации. Точный состав, описание и цена будут добавлены после подтверждения данных.', imageUrl: null, art: 'art-clay' },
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

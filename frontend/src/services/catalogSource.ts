/**
 * Единый формат каталога для интерфейса. Основной источник — Google Sheets
 * через Worker; локальные карточки нужны только как запасной вариант API.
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
  weightOrUnit?: string | null
  weightOrUnitKk?: string | null
  inStock?: boolean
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
  { id: 'product-01', number: '01', name: 'Фрикадельки', nameKk: 'Ет түйіршіктері', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '2 135 ₸', ingredients: 'Фарш из говядины, лук, рис, соль, перец', ingredientsKk: 'Тартылған сиыр еті, пияз, күріш, тұз, бұрыш', shortDescription: 'Из говядины · 500 г', shortDescriptionKk: 'Сиыр етінен · 500 г', description: 'Из говядины, 500 г.', descriptionKk: 'Сиыр етінен, 500 г.', imageUrl: '/products/01-frikadelki.jpeg', art: 'art-warm' },
  { id: 'product-02', number: '02', name: 'Котлеты', nameKk: 'Котлеттер', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '3 405 ₸', ingredients: 'Фарш из говядины, лук, соль, перец', ingredientsKk: 'Тартылған сиыр еті, пияз, тұз, бұрыш', shortDescription: 'Из говядины · 800 г', shortDescriptionKk: 'Сиыр етінен · 800 г', description: 'Из говядины, 800 г.', descriptionKk: 'Сиыр етінен, 800 г.', imageUrl: '/products/02-kotlety.jpeg', art: 'art-ruby' },
  { id: 'product-03', number: '03', name: 'Пельмени', nameKk: 'Тұшпара', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '1 225 ₸', ingredients: 'Фарш из говядины, лук, соль, перец, тесто', ingredientsKk: 'Тартылған сиырдың еті, пияз, тұз, бұрыш, қамыр', shortDescription: 'Из говядины · 350 г', shortDescriptionKk: 'Сиыр етінен · 350 г', description: 'Из говядины, 350 г.', descriptionKk: 'Сиыр етінен, 350 г.', imageUrl: '/products/03-tushpara.jpeg', art: 'art-cream' },
  { id: 'product-04', number: '04', name: 'Тефтели', nameKk: 'Ет домалақтары', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '4 210 ₸', ingredients: 'Фарш из говядины, лук, соль, перец', ingredientsKk: 'Тартылған сиыр еті, пияз, тұз, бұрыш', shortDescription: 'Из говядины · цена за килограмм', shortDescriptionKk: 'Сиыр етінен · килограмының бағасы', description: 'Из говядины; цена указана за килограмм.', descriptionKk: 'Сиыр етінен; бағасы килограмына.', imageUrl: '/products/04-tefteli.jpeg', art: 'art-dark' },
  { id: 'product-05', number: '05', name: 'Голубцы', nameKk: 'Орамжапырақ орамасы', category: 'Полуфабрикаты', categoryKk: 'Жартылай фабрикаттар', price: '2 000 ₸', ingredients: 'Фарш из говядины, капуста, лук, соль, перец', ingredientsKk: 'Тартылған сиыр еті, орамжапырақ, пияз, тұз, бұрыш', shortDescription: 'Из говядины · 800 г', shortDescriptionKk: 'Сиыр етінен · 800 г', description: 'Из говядины, 800 г.', descriptionKk: 'Сиыр етінен, 800 г.', imageUrl: '/products/05-golubtsy.jpeg', art: 'art-olive' },
  { id: 'product-06', number: '06', name: 'Колбаса «Чесночная»', nameKk: '«Сарымсақты» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: '≈ 4 500 ₸/кг', ingredients: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, белковый стабилизатор, соль, питьевая вода, натуральные специи, лавровый лист, перец, чеснок', ingredientsKk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ақуыз тұрақтандырғышы, ас тұзы, ауыз су, табиғи дәмдеуіштер, лавр жапырағы, бұрыш, сарымсақ', shortDescription: 'Ориентировочная цена · за килограмм', shortDescriptionKk: 'Болжамды баға · килограмына', description: 'Ориентировочная цена до подтверждения владельцем.', descriptionKk: 'Иесі растағанға дейінгі болжамды баға.', imageUrl: '/products/06-chesnochnaya.jpeg', art: 'art-clay' },
  { id: 'product-07', number: '07', name: 'Колбаса «Дастархан»', nameKk: '«Дастархан» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: '≈ 4 700 ₸/кг', ingredients: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', ingredientsKk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ас тұзы, ақуыз тұрақтандырғышы, табиғи дәмдеуіштер, сарымсақ, лавр жапырағы, бұрыш', shortDescription: 'Ориентировочная цена · за килограмм', shortDescriptionKk: 'Болжамды баға · килограмына', description: 'Ориентировочная цена до подтверждения владельцем.', descriptionKk: 'Иесі растағанға дейінгі болжамды баға.', imageUrl: '/products/07-dastarkhan.jpeg', art: 'art-ruby' },
  { id: 'product-08', number: '08', name: 'Колбаса «Асадал»', nameKk: '«Асадал» шұжығы', category: 'Колбасные изделия', categoryKk: 'Шұжық өнімдері', price: '≈ 5 000 ₸/кг', ingredients: 'Курица, говяжий жир, говядина 1-го сорта, картофельный крахмал, соль, белковый стабилизатор, натуральные специи, чеснок, лавровый лист, перец', ingredientsKk: 'Тауық еті, сиыр майы, сиыр еті 1 сұрып, картоп крахмалы, ас тұзы, ақуыз тұрақтандырғышы, табиғи дәмдеуіштер, сарымсақ, лавр жапырағы, бұрыш', shortDescription: 'Ориентировочная цена · за килограмм', shortDescriptionKk: 'Болжамды баға · килограмына', description: 'Ориентировочная цена до подтверждения владельцем.', descriptionKk: 'Иесі растағанға дейінгі болжамды баға.', imageUrl: '/products/08-asadal.jpeg', art: 'art-olive' },
]

/** Локальный адаптер для демонстрационной версии. */
export const localCatalogSource: CatalogSource = {
  async getProducts() { return demoProducts },
  async getCategories() { return catalogCategories },
}

/** Каталог загружается через Worker; при недоступности API оставляем локальные товары. */
export async function loadCatalog(): Promise<CatalogProduct[]> {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) throw new Error('Не удалось загрузить каталог')
    const products = await response.json() as Array<{
      id?: string; name?: string; name_kk?: string; category?: string; category_kk?: string
      weight_or_unit?: string | null; weight_or_unit_kk?: string | null; price?: string | number | null
      composition?: string | null; composition_kk?: string | null; image_url?: string | null
      in_stock?: boolean | string | number; description?: string | null; description_kk?: string | null
      short_description?: string | null; short_description_kk?: string | null
    }>
    if (!Array.isArray(products) || products.length === 0) throw new Error('Каталог пуст')
    const stockValue = (value: typeof products[number]['in_stock']) => value === true || value === 1 || /^(true|1|yes|да|в наличии)$/i.test(String(value ?? ''))
    return products.map((item, index) => ({
      id: item.id || `product-${String(index + 1).padStart(2, '0')}`,
      number: String(index + 1).padStart(2, '0'),
      name: item.name || 'Название уточняется',
      nameKk: item.name_kk || undefined,
      category: item.category || 'Другое',
      categoryKk: item.category_kk || undefined,
      weightOrUnit: item.weight_or_unit || null,
      weightOrUnitKk: item.weight_or_unit_kk || undefined,
      price: item.price == null || item.price === '' ? null : String(item.price),
      ingredients: item.composition || null,
      ingredientsKk: item.composition_kk || undefined,
      shortDescription: item.short_description || item.weight_or_unit || 'Описание уточняется.',
      shortDescriptionKk: item.short_description_kk || undefined,
      description: item.description || item.composition || 'Описание уточняется.',
      descriptionKk: item.description_kk || undefined,
      imageUrl: item.image_url || null,
      inStock: stockValue(item.in_stock),
      art: demoProducts[index]?.art ?? 'art-warm',
    }))
  } catch {
    return localCatalogSource.getProducts()
  }
}

/**
 * Парсер оставлен для преобразования CSV в клиентских сценариях и принимает
 * опубликованные русские и английские заголовки таблицы.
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
  const localImages: Record<string, string> = { 'product-01': '/products/01-frikadelki.jpeg', 'product-02': '/products/02-kotlety.jpeg', 'product-03': '/products/03-tushpara.jpeg', 'product-04': '/products/04-tefteli.jpeg', 'product-05': '/products/05-golubtsy.jpeg', 'product-06': '/products/06-chesnochnaya.jpeg', 'product-07': '/products/07-dastarkhan.jpeg', 'product-08': '/products/08-asadal.jpeg' }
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

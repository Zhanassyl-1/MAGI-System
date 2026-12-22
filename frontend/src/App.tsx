import { useEffect, useMemo, useState } from 'react'
import { demoProducts, loadCatalog, type CatalogProduct } from './services/catalogSource'

type Language = 'ru' | 'kk'
type Cart = Record<string, number>
const whatsappNumber = '77019247108'

const labels = {

}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const icons: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    arrow: <><path d="M5 12h14M12 5l7 7-7 7"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    leaf: <><path d="M20 4c-7 0-13 3-13 9a6 6 0 0 0 6 6c6 0 7-8 7-15Z"/><path d="M4 21c2-5 6-8 11-11"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    cart: <><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3"/></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

function priceNumber(price: string | null) {
  return Number(price?.replace(/[^\d]/g, '') ?? 0)
}

function isSoldByWeight(product: CatalogProduct) {
  return /\/кг/i.test(product.price ?? '')
}

function quantityStep(product: CatalogProduct) {
  return isSoldByWeight(product) ? 0.5 : 1
}

function quantityLabel(product: CatalogProduct, quantity: number, language: Language) {
  if (isSoldByWeight(product)) return `${new Intl.NumberFormat(language === 'kk' ? 'kk-KZ' : 'ru-RU').format(quantity)} кг`
  return `${quantity} ${language === 'kk' ? 'дана' : 'шт.'}`
}

function money(value: number) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₸`
}

function Header({ language, setLanguage, onCatalog, onBasket, count }: { language: Language; setLanguage: (language: Language) => void; onCatalog: () => void; onBasket: () => void; count: number }) {
  const text = labels[language]

}

function ProductCard({ product, language, text, onSelect, onAdd }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onSelect: () => void; onAdd: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  return <article className="product-card"><button className="product-open" onClick={onSelect} aria-label={`${text.product}: ${name}`}><div className="card-image-wrap"><ProductImage product={product} language={language}/><span className="product-kind">{category}</span><span className="card-arrow"><Icon name="arrow" size={17}/></span></div><div className="product-card-info"><div><span className="product-number">{text.product} {product.number}</span><h3>{name}</h3></div><span className="product-price">{product.price ?? text.priceUnknown}</span></div><p>{language === 'kk' ? product.shortDescriptionKk ?? text.details : product.shortDescription}</p></button><button className="add-to-cart" onClick={onAdd}><Icon name="plus" size={16}/>{text.add}</button></article>
}

function ProductDialog({ product, language, text, onClose, onAdd }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onClose: () => void; onAdd: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  const ingredients = language === 'kk' ? product.ingredientsKk ?? product.ingredients : product.ingredients
  return <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button><ProductImage product={product} language={language} large/><div className="dialog-copy"><span className="eyebrow">{category} <b>·</b> {text.product} {product.number}</span><h2 id="dialog-title">{name}</h2><p className="dialog-description">{language === 'kk' ? product.descriptionKk ?? text.details : product.description}</p><div className="dialog-facts"><div><span>{language === 'kk' ? 'Бағасы' : 'Цена'}</span><strong>{product.price ?? text.priceUnknown}</strong></div><div><span>{text.ingredients}</span><strong>{ingredients ?? text.ingredientsUnknown}</strong></div><div><span>{text.category}</span><strong>{category}</strong></div></div><button className="button dark-button" onClick={onAdd}>{text.add} <Icon name="cart" size={17}/></button></div></section></div>
}

function BasketPanel({ products, cart, language, text, onClose, onChange, onClear }: { products: CatalogProduct[]; cart: Cart; language: Language; text: typeof labels.ru; onClose: () => void; onChange: (id: string, delta: number) => void; onClear: () => void }) {
  const number = whatsappNumber
  const items = products.filter((product) => (cart[product.id] ?? 0) > 0)
  const total = items.reduce((sum, product) => sum + priceNumber(product.price) * cart[product.id], 0)
  const lines = items.map((product) => {
    const name = language === 'kk' ? product.nameKk ?? product.name : product.name
    return `${name} — ${quantityLabel(product, cart[product.id], language)} — ${product.price ?? text.priceUnknown}`
  })
  const greeting = language === 'kk' ? 'Сәлеметсіз бе! Өнімдерге тапсырыс бергім келеді:' : 'Здравствуйте! Хочу заказать:'
  const message = encodeURIComponent(`${greeting}\n${lines.join('\n')}\n\n${text.total}: ${money(total)}\n${language === 'kk' ? 'Бар-жоғын, жеткізуін және соңғы соманы растауыңызды сұраймын.' : 'Пожалуйста, подтвердите наличие, доставку и итоговую сумму.'}`)
  const link = number && items.length ? `https://wa.me/${number}?text=${message}` : null
  return <div className="basket-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><aside className="basket-panel" role="dialog" aria-modal="true" aria-labelledby="basket-title"><div className="basket-head"><div><span className="eyebrow muted">BALQANTAU</span><h2 id="basket-title">{text.basket}</h2></div><button className="dialog-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button></div>{items.length ? <><div className="basket-items">{items.map((product) => { const name = language === 'kk' ? product.nameKk ?? product.name : product.name; const step = quantityStep(product); return <article className="basket-item" key={product.id}><img src={product.imageUrl ?? ''} alt={name}/><div className="basket-item-main"><strong>{name}</strong><span>{product.price ?? text.priceUnknown}</span><div className="quantity-control"><button aria-label={language === 'kk' ? 'Санын азайту' : 'Уменьшить количество'} onClick={() => onChange(product.id, -step)}><Icon name="minus" size={14}/></button><span>{quantityLabel(product, cart[product.id], language)}</span><button aria-label={language === 'kk' ? 'Санын көбейту' : 'Увеличить количество'} onClick={() => onChange(product.id, step)}><Icon name="plus" size={14}/></button></div></div><button className="remove-item" aria-label={text.remove} onClick={() => onChange(product.id, -cart[product.id])}><Icon name="trash" size={17}/></button></article> })}</div><div className="basket-bottom"><button className="clear-basket" onClick={onClear}><Icon name="trash" size={15}/>{text.clear}</button><div className="basket-total"><span>{text.total}</span><strong>{money(total)}</strong></div><p>{text.approx}</p>{link ? <a className="button checkout-button" href={link} target="_blank" rel="noreferrer">{text.checkout}<Icon name="arrow" size={17}/></a> : <button className="button checkout-button" disabled>{number ? text.empty : text.noNumber}</button>}<p className="kaspi-hint">{text.checkoutHint} {text.kaspiHint}</p></div></> : <div className="basket-empty"><span className="empty-cart-icon"><Icon name="cart" size={32}/></span><h3>{text.empty}</h3><p>{text.emptyHint}</p><button className="button dark-button" onClick={onClose}>{text.catalog} <Icon name="arrow" size={16}/></button></div>}</aside></div>
}

export default function App() {
  const [products, setProducts] = useState(demoProducts)
  const [category, setCategory] = useState('Вся продукция')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<CatalogProduct | null>(null)
  const [language, setLanguage] = useState<Language>('ru')
  const [basketOpen, setBasketOpen] = useState(false)
  const [addedNotice, setAddedNotice] = useState('')
  const [cart, setCart] = useState<Cart>(() => { try { return JSON.parse(localStorage.getItem('balqantau-basket') ?? '{}') as Cart } catch { return {} } })
  const text = labels[language]
  const categoryOptions = useMemo(() => [{ ru: 'Вся продукция', kk: 'Барлық өнім' }, ...Array.from(new Map(products.map((product) => [product.category, { ru: product.category, kk: product.categoryKk ?? product.category }])).values())], [products])
  const cartCount = Object.values(cart).filter((quantity) => quantity > 0).length
  useEffect(() => { void loadCatalog().then(setProducts) }, [])
  useEffect(() => { localStorage.setItem('balqantau-basket', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!addedNotice) return
    const timeout = window.setTimeout(() => setAddedNotice(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [addedNotice])
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'Вся продукция' || product.category === category) && `${product.name} ${product.nameKk ?? ''} ${product.category} ${product.categoryKk ?? ''}`.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim())), [category, query, products])
  function addToCart(id: string) {
    const product = products.find((item) => item.id === id)
    if (product) {
      const name = language === 'kk' ? product.nameKk ?? product.name : product.name
      setAddedNotice(`${name} · ${text.added}`)
    }
    const step = product ? quantityStep(product) : 1
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + step }))
  }
  function changeQuantity(id: string, delta: number) { setCart((current) => { const quantity = (current[id] ?? 0) + delta; if (quantity <= 0) { const next = { ...current }; delete next[id]; return next } return { ...current, [id]: quantity } }) }

  return <>
    <Header language={language} setLanguage={setLanguage} onCatalog={() => setCategory('Вся продукция')} onBasket={() => setBasketOpen(true)} count={cartCount}/>
    <main>
      <section className="hero" id="главная"><div className="hero-text"><div className="eyebrow"><span/> {text.intro}</div><h1>{text.titleA}<br/>{text.titleB} <em>{text.titleC}</em></h1><p>{text.introText}</p><a href="#каталог" className="button light-button">{text.show} <Icon name="arrow" size={18}/></a><div className="hero-footnote"><span>01 — 08</span><i/>{text.collection}</div></div><div className="hero-still-life" aria-label="Balqantau"><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-stamp">B<br/>Q</div><img className="hero-product-photo" src="/products/08-asadal.jpeg" alt="Колбаса Balqantau Асадал Премиум"/><div className="hero-label"><span>BALQANTAU<br/>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</span><i/></div><span className="hero-side-note">{language === 'kk' ? 'ДӘМ · ӨНІМ · САПА' : 'ВКУС · ПРОДУКТ · КАЧЕСТВО'}</span></div><span className="hero-index">BALQANTAU / 2026</span></section>

}

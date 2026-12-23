import { useEffect, useMemo, useState } from 'react'
import { demoProducts, loadCatalog, type CatalogProduct } from './services/catalogSource'

type Language = 'ru' | 'kk'
type Cart = Record<string, number>
const whatsappNumber = '77085192621'

const labels = {
  ru: { catalog: 'Каталог', allProducts: 'Вся продукция', about: 'О бренде', contact: 'Контакты', intro: 'КАТАЛОГ ПРОДУКЦИИ', titleA: 'Вкус,', titleB: 'который', titleC: 'сближает.', introText: 'Продукция Balqantau — отборные вкусы для вашего стола.', show: 'Смотреть каталог', collection: 'КОЛЛЕКЦИЯ ПРОДУКЦИИ', ourProducts: 'НАША ПРОДУКЦИЯ', collectionTitle: 'Ассортимент Balqantau.', collectionNote: 'Состав — по данным владельца. Цены колбас ориентировочные.', search: 'Найти продукт', product: 'ТОВАР', priceUnknown: 'Цена уточняется', ingredients: 'Состав', ingredientsUnknown: 'Уточняется', category: 'Категория', details: 'Состав и наличие уточняются.', inStock: 'В наличии', outOfStock: 'Нет в наличии', weight: 'Вес / единица', availability: 'Наличие', buy: 'Купить через WhatsApp', writeSeller: 'Написать продавцу', noNumber: 'Номер WhatsApp пока не добавлен', aboutTitle: 'Balqantau', aboutText: 'Каталог продукции бренда Balqantau.', ask: 'Связаться по ассортименту', question: 'По вашему запросу ничего не найдено.', footer: 'КАТАЛОГ ПРОДУКЦИИ BALQANTAU', add: 'В корзину', added: 'Добавлено в корзину', goBasket: 'Открыть корзину', basket: 'Корзина', empty: 'Корзина пока пуста', emptyHint: 'Добавьте товары из каталога, чтобы собрать заказ.', quantity: 'Количество', clear: 'Очистить', total: 'Предварительная сумма', checkout: 'Отправить заказ продавцу', checkoutHint: 'Откроется WhatsApp с подготовленным списком. Проверьте и нажмите «Отправить».', sellerMissing: 'Для заказа нужен номер WhatsApp продавца.', kaspiHint: 'После подтверждения заказа продавец отправит реквизиты Kaspi. Оплата и подтверждение проходят напрямую между вами.', remove: 'Убрать товар', price: 'Цена', approx: 'Цены со знаком ≈ предварительные; продавец подтвердит итог.' },
  kk: { catalog: 'Каталог', allProducts: 'Барлық өнім', about: 'Бренд туралы', contact: 'Байланыс', intro: 'ӨНІМДЕР КАТАЛОГЫ', titleA: 'Дәм,', titleB: 'жақындата', titleC: 'түседі.', introText: 'Balqantau өнімдері — дастарқаныңызға арналған таңдаулы дәмдер.', show: 'Каталогты көру', collection: 'ӨНІМДЕР ЖИНАҒЫ', ourProducts: 'БІЗДІҢ ӨНІМДЕР', collectionTitle: 'Balqantau ассортименті.', collectionNote: 'Құрамы иесінің деректері бойынша. Шұжық бағалары болжамды.', search: 'Өнімді іздеу', product: 'ӨНІМ', priceUnknown: 'Бағасы нақтыланады', ingredients: 'Құрамы', ingredientsUnknown: 'Нақтыланады', category: 'Санат', details: 'Құрамы мен бар-жоғы нақтыланады.', inStock: 'Қолда бар', outOfStock: 'Қолда жоқ', weight: 'Салмағы / өлшем бірлігі', availability: 'Қолжетімділігі', buy: 'WhatsApp арқылы сатып алу', writeSeller: 'Сатушыға жазу', noNumber: 'WhatsApp нөмірі әлі қосылмаған', aboutTitle: 'Balqantau', aboutText: 'Balqantau брендінің өнімдер каталогы.', ask: 'Ассортимент туралы сұрау', question: 'Сұрауыңыз бойынша ештеңе табылмады.', footer: 'BALQANTAU ӨНІМДЕР КАТАЛОГЫ', add: 'Себетке қосу', added: 'Себетке қосылды', goBasket: 'Себетке өту', basket: 'Себет', empty: 'Себет әзірге бос', emptyHint: 'Тапсырыс жинау үшін каталогтан өнім қосыңыз.', quantity: 'Саны', clear: 'Тазалау', total: 'Алдын ала сома', checkout: 'Тапсырысты сатушыға жіберу', checkoutHint: 'Дайын тізім WhatsApp-та ашылады. Тексеріп, «Жіберу» түймесін басыңыз.', sellerMissing: 'Тапсырыс үшін сатушының WhatsApp нөмірі қажет.', kaspiHint: 'Тапсырысты растағаннан кейін сатушы Kaspi деректерін жібереді. Төлемді өзара тікелей жасайсыз.', remove: 'Өнімді алып тастау', price: 'Бағасы', approx: '≈ белгісі бар бағалар алдын ала; сатушы соңғы соманы растайды.' },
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
  return /kg|кг/i.test(product.weightOrUnit ?? '') || /\/кг/i.test(product.price ?? '')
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

function Header({ language, setLanguage, onCatalog, onBasket, count }: { language: Language; setLanguage: (language: Language) => void; onCatalog: () => void; onBasket: () => void; count: string }) {
  const text = labels[language]
  return <header className="site-header"><a className="brand" href="#главная" aria-label="Balqantau"><img className="brand-logo" src="/brand/balqantau-logo.jpeg" alt="Логотип Balqantau"/><span><strong>BALQANTAU</strong><small>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</small></span></a><nav className="header-nav" aria-label="Навигация"><a href="#каталог" onClick={onCatalog}>{text.catalog}</a><a href="#о-мануфактуре">{text.about}</a><a href="#контакты">{text.contact}</a></nav><div className="header-actions"><div className="language-switch" aria-label="Выбор языка"><button aria-pressed={language === 'kk'} onClick={() => setLanguage('kk')}>ҚАЗ</button><i>/</i><button aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>РУС</button></div><button className="header-cart" onClick={onBasket}><Icon name="cart" size={18}/><span>{text.basket}</span><b>{count}</b></button></div><a className="mobile-catalog-link" href="#каталог" onClick={onCatalog} aria-label={text.catalog}><Icon name="menu"/></a></header>
}

function FloatingBasket({ language, count, onBasket }: { language: Language; count: string; onBasket: () => void }) {
  const label = language === 'kk' ? 'Себет' : 'Корзина'
  return <button className="floating-basket" onClick={onBasket} aria-label={`${label}: ${count}`}>
    <Icon name="cart" size={21}/><span>{label}</span><b>{count}</b>
  </button>
}

function ProductImage({ product, language, large = false }: { product: CatalogProduct; language: Language; large?: boolean }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  return <div className={`product-image ${product.art} ${large ? 'product-image-large' : ''}`} role="img" aria-label={`Фото: ${name}`}>
    {product.imageUrl && <img className="product-photo" src={product.imageUrl} alt={name} />}
    {!product.imageUrl && <><div className="image-glow"/><div className="image-lines"/><div className="sausage-art"><i/><i/><i/><span/></div><span className="image-caption">{language === 'kk' ? 'ФОТОСУРЕТ ЖАҚЫНДА' : 'ФОТО СКОРО ПОЯВИТСЯ'}</span></>}
    <span className="image-number">{product.number}</span>
  </div>
}

function ProductCard({ product, language, text, onSelect, onAdd }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onSelect: () => void; onAdd: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  const stocked = product.inStock !== false
  return <article className="product-card"><button className="product-open" onClick={onSelect} aria-label={`${text.product}: ${name}`}><div className="card-image-wrap"><ProductImage product={product} language={language}/><span className="product-kind">{category}</span><span className="card-arrow"><Icon name="arrow" size={17}/></span></div><div className="product-card-info"><div><span className="product-number">{text.product} {product.number}</span><h3>{name}</h3></div><span className="product-price">{product.price ?? text.priceUnknown}</span></div><p>{language === 'kk' ? product.shortDescriptionKk || product.shortDescription : product.shortDescription} · {stocked ? text.inStock : text.outOfStock}</p></button><button className="add-to-cart" onClick={onAdd} disabled={!stocked}><Icon name="plus" size={16}/>{stocked ? text.add : text.outOfStock}</button></article>
}

function ProductDialog({ product, language, text, onClose, onAdd }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onClose: () => void; onAdd: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  const ingredients = language === 'kk' ? product.ingredientsKk || product.ingredients : product.ingredients
  const description = language === 'kk' ? product.descriptionKk || product.description : product.description
  const weight = language === 'kk' ? product.weightOrUnitKk || product.weightOrUnit : product.weightOrUnit
  const stocked = product.inStock !== false
  return <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button><ProductImage product={product} language={language} large/><div className="dialog-copy"><span className="eyebrow">{category} <b>·</b> {text.product} {product.number}</span><h2 id="dialog-title">{name}</h2><p className="dialog-description">{description}</p><div className="dialog-facts"><div><span>{language === 'kk' ? 'Бағасы' : 'Цена'}</span><strong>{product.price ?? text.priceUnknown}</strong></div><div><span>{text.ingredients}</span><strong>{ingredients ?? text.ingredientsUnknown}</strong></div>{weight && <div><span>{text.weight}</span><strong>{weight}</strong></div>}<div><span>{text.category}</span><strong>{category}</strong></div><div><span>{text.availability}</span><strong>{stocked ? text.inStock : text.outOfStock}</strong></div></div><button className="button dark-button" onClick={onAdd} disabled={!stocked}>{stocked ? text.add : text.outOfStock} <Icon name="cart" size={17}/></button></div></section></div>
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
  const link = number && items.length && items.every((product) => product.inStock !== false) ? `https://wa.me/${number}?text=${message}` : null
  return <div className="basket-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><aside className="basket-panel" role="dialog" aria-modal="true" aria-labelledby="basket-title"><div className="basket-head"><div><span className="eyebrow muted">BALQANTAU</span><h2 id="basket-title">{text.basket}</h2></div><button className="dialog-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button></div>{items.length ? <><div className="basket-items">{items.map((product) => { const name = language === 'kk' ? product.nameKk ?? product.name : product.name; const step = quantityStep(product); return <article className="basket-item" key={product.id}><img src={product.imageUrl ?? ''} alt={name}/><div className="basket-item-main"><strong>{name}</strong><span>{product.price ?? text.priceUnknown}</span><div className="quantity-control"><button aria-label={language === 'kk' ? 'Санын азайту' : 'Уменьшить количество'} onClick={() => onChange(product.id, -step)}><Icon name="minus" size={14}/></button><span>{quantityLabel(product, cart[product.id], language)}</span><button aria-label={language === 'kk' ? 'Санын көбейту' : 'Увеличить количество'} onClick={() => onChange(product.id, step)}><Icon name="plus" size={14}/></button></div></div><button className="remove-item" aria-label={text.remove} onClick={() => onChange(product.id, -cart[product.id])}><Icon name="trash" size={17}/></button></article> })}</div><div className="basket-bottom"><button className="clear-basket" onClick={onClear}><Icon name="trash" size={15}/>{text.clear}</button><div className="basket-total"><span>{text.total}</span><strong>{money(total)}</strong></div><p>{text.approx}</p>{link ? <a className="button checkout-button" href={link} target="_blank" rel="noreferrer">{text.checkout}<Icon name="arrow" size={17}/></a> : <button className="button checkout-button" disabled>{!number ? text.noNumber : items.length ? text.outOfStock : text.empty}</button>}<p className="kaspi-hint">{text.checkoutHint} {text.kaspiHint}</p></div></> : <div className="basket-empty"><span className="empty-cart-icon"><Icon name="cart" size={32}/></span><h3>{text.empty}</h3><p>{text.emptyHint}</p><button className="button dark-button" onClick={onClose}>{text.catalog} <Icon name="arrow" size={16}/></button></div>}</aside></div>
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
  const heroProduct = products.find((product) => product.id === 'product-08') ?? products[0]
  const categoryOptions = useMemo(() => [{ ru: 'Вся продукция', kk: 'Барлық өнім' }, ...Array.from(new Map(products.map((product) => [product.category, { ru: product.category, kk: product.categoryKk ?? product.category }])).values())], [products])
  const cartCount = Object.values(cart).reduce((total, quantity) => total + Math.max(0, quantity), 0)
  const cartCountLabel = new Intl.NumberFormat(language === 'kk' ? 'kk-KZ' : 'ru-RU', { maximumFractionDigits: 1 }).format(cartCount)
  useEffect(() => {
    let active = true
    const refresh = () => { void loadCatalog().then((items) => { if (active) setProducts(items) }) }
    refresh()
    const interval = window.setInterval(refresh, 5 * 60 * 1000)
    return () => { active = false; window.clearInterval(interval) }
  }, [])
  useEffect(() => { localStorage.setItem('balqantau-basket', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!addedNotice) return
    const timeout = window.setTimeout(() => setAddedNotice(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [addedNotice])
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'Вся продукция' || product.category === category) && `${product.name} ${product.nameKk ?? ''} ${product.category} ${product.categoryKk ?? ''}`.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim())), [category, query, products])
  function addToCart(id: string) {
    const product = products.find((item) => item.id === id)
    if (!product || product.inStock === false) return
    if (product) {
      const name = language === 'kk' ? product.nameKk ?? product.name : product.name
      setAddedNotice(`${name} · ${text.added}`)
    }
    const step = product ? quantityStep(product) : 1
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + step }))
  }
  function changeQuantity(id: string, delta: number) { setCart((current) => { const quantity = (current[id] ?? 0) + delta; if (quantity <= 0) { const next = { ...current }; delete next[id]; return next } return { ...current, [id]: quantity } }) }

  return <>
    <Header language={language} setLanguage={setLanguage} onCatalog={() => setCategory('Вся продукция')} onBasket={() => setBasketOpen(true)} count={cartCountLabel}/>
    <FloatingBasket language={language} count={cartCountLabel} onBasket={() => setBasketOpen(true)}/>
    <main>
      <section className="hero" id="главная"><div className="hero-text"><div className="eyebrow"><span/> {text.intro}</div><h1>{text.titleA}<br/>{text.titleB} <em>{text.titleC}</em></h1><p>{text.introText}</p><a href="#каталог" className="button light-button">{text.show} <Icon name="arrow" size={18}/></a><div className="hero-footnote"><span>01 — 08</span><i/>{text.collection}</div></div><div className="hero-still-life" aria-label="Balqantau"><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-stamp">B<br/>Q</div>{heroProduct?.imageUrl && <img className="hero-product-photo" src={heroProduct.imageUrl} alt={language === 'kk' ? heroProduct.nameKk ?? heroProduct.name : heroProduct.name}/>}<div className="hero-label"><span>BALQANTAU<br/>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</span><i/></div><span className="hero-side-note">{language === 'kk' ? 'ДӘМ · ӨНІМ · САПА' : 'ВКУС · ПРОДУКТ · КАЧЕСТВО'}</span></div><span className="hero-index">BALQANTAU / 2026</span></section>
      <section className="catalog section-wrap" id="каталог"><div className="section-top"><div><div className="eyebrow muted"><span/> {text.ourProducts}</div><h2>{text.collectionTitle}</h2></div><p>{text.collectionNote}</p></div><div className="catalog-toolbar"><div className="category-list" aria-label={text.category}>{categoryOptions.map((item) => <button key={item.ru} onClick={() => setCategory(item.ru)} className={category === item.ru ? 'category-chip active' : 'category-chip'} aria-pressed={category === item.ru}>{language === 'kk' ? item.kk : item.ru}</button>)}</div><label className="search-box"><Icon name="search" size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.search} aria-label={text.search}/></label></div><div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} language={language} text={text} onSelect={() => setSelected(product)} onAdd={() => addToCart(product.id)}/>)}{visibleProducts.length === 0 && <div className="empty-state">{text.question}</div>}</div><div className="catalog-note"><span><Icon name="leaf" size={18}/> {text.collectionNote}</span><a href="#контакты">{text.contact} <Icon name="arrow" size={15}/></a></div></section>
      <section className="manifesto" id="о-мануфактуре"><div className="manifesto-mark">B<span>·</span>Q</div><div><div className="eyebrow"><span/> {text.about}</div><h2>{text.aboutTitle}</h2><p>{text.aboutText}</p></div><span className="manifesto-side">BALQANTAU<br/>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</span></section>
      <section className="contact-strip" id="контакты"><div><div className="eyebrow muted"><span/> {text.contact}</div><h2>{text.ask}</h2></div><a className="contact-link" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(language === 'kk' ? 'Сәлеметсіз бе! Өнімдер ассортименті туралы сұрағым бар.' : 'Здравствуйте! Хочу уточнить ассортимент продукции.')}`} target="_blank" rel="noreferrer"><span>{text.writeSeller}</span><Icon name="arrow" size={18}/></a></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#главная"><img className="brand-logo" src="/brand/balqantau-logo.jpeg" alt="Логотип Balqantau"/><span><strong>BALQANTAU</strong><small>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</small></span></a><span>{text.footer}</span><button className="footer-basket" onClick={() => setBasketOpen(true)}><Icon name="cart" size={16}/>{text.basket} · {cartCountLabel}</button><span>© 2026</span></footer>
    {selected && <ProductDialog product={selected} language={language} text={text} onClose={() => setSelected(null)} onAdd={() => { addToCart(selected.id); setSelected(null) }}/>}
    {basketOpen && <BasketPanel products={products} cart={cart} language={language} text={text} onClose={() => setBasketOpen(false)} onChange={changeQuantity} onClear={() => setCart({})}/>}
    {addedNotice && <div className="cart-toast" role="status" aria-live="polite"><span>{addedNotice}</span><button onClick={() => { setBasketOpen(true); setAddedNotice('') }}>{text.goBasket} <Icon name="arrow" size={15}/></button></div>}
  </>
}

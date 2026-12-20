import { useEffect, useMemo, useState } from 'react'
import { demoProducts, loadCatalog, type CatalogProduct } from './services/catalogSource'

type Language = 'ru' | 'kk'
const labels = {
  ru: { catalog: 'Каталог', allProducts: 'Вся продукция', about: 'О бренде', contact: 'Контакты', intro: 'КАТАЛОГ ПРОДУКЦИИ', titleA: 'Вкус,', titleB: 'который', titleC: 'сближает.', introText: 'Продукция Balqantau — отборные вкусы для вашего стола.', show: 'Смотреть каталог', collection: 'КОЛЛЕКЦИЯ ПРОДУКЦИИ', ourProducts: 'НАША ПРОДУКЦИЯ', collectionTitle: 'Ассортимент Balqantau.', collectionNote: 'Состав — по данным владельца. Цены колбас ориентировочные.', search: 'Найти продукт', product: 'ТОВАР', priceUnknown: 'Цена уточняется', ingredients: 'Состав', ingredientsUnknown: 'Уточняется', category: 'Категория', details: 'Состав и наличие уточняются.', buy: 'Купить через WhatsApp', noNumber: 'Номер WhatsApp пока не добавлен', aboutTitle: 'Balqantau', aboutText: 'Каталог продукции бренда Balqantau.', ask: 'Связаться по ассортименту', question: 'По вашему запросу ничего не найдено.', footer: 'КАТАЛОГ ПРОДУКЦИИ BALQANTAU' },
  kk: { catalog: 'Каталог', allProducts: 'Барлық өнім', about: 'Бренд туралы', contact: 'Байланыс', intro: 'ӨНІМДЕР КАТАЛОГЫ', titleA: 'Дәм,', titleB: 'жақындата', titleC: 'түседі.', introText: 'Balqantau өнімдері — дастарқаныңызға арналған таңдаулы дәмдер.', show: 'Каталогты көру', collection: 'ӨНІМДЕР ЖИНАҒЫ', ourProducts: 'БІЗДІҢ ӨНІМДЕР', collectionTitle: 'Balqantau ассортименті.', collectionNote: 'Құрамы иесінің деректері бойынша. Шұжық бағалары болжамды.', search: 'Өнімді іздеу', product: 'ӨНІМ', priceUnknown: 'Бағасы нақтыланады', ingredients: 'Құрамы', ingredientsUnknown: 'Нақтыланады', category: 'Санат', details: 'Құрамы мен бар-жоғы нақтыланады.', buy: 'WhatsApp арқылы сатып алу', noNumber: 'WhatsApp нөмірі әлі қосылмаған', aboutTitle: 'Balqantau', aboutText: 'Balqantau брендінің өнімдер каталогы.', ask: 'Ассортимент туралы сұрау', question: 'Сұрауыңыз бойынша ештеңе табылмады.', footer: 'BALQANTAU ӨНІМДЕР КАТАЛОГЫ' },
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const icons: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    arrow: <><path d="M5 12h14M12 5l7 7-7 7"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    leaf: <><path d="M20 4c-7 0-13 3-13 9a6 6 0 0 0 6 6c6 0 7-8 7-15Z"/><path d="M4 21c2-5 6-8 11-11"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

function ProductImage({ product, large = false }: { product: CatalogProduct; large?: boolean }) {
  return <div className={`product-image ${product.art} ${large ? 'product-image-large' : ''}`} role="img" aria-label={`Иллюстрация: ${product.name}`}>
    {product.imageUrl && <img className="product-photo" src={product.imageUrl} alt={product.name} />}
    {!product.imageUrl && <>
    <div className="image-glow"/><div className="image-lines"/>
    <div className="sausage-art"><i/><i/><i/><span/></div>
    <span className="image-caption">ИЗОБРАЖЕНИЕ<br/>СКОРО ПОЯВИТСЯ</span>
    </>}
    <span className="image-number">{product.number}</span>
  </div>
}

function Header({ language, setLanguage, onCatalog }: { language: Language; setLanguage: (language: Language) => void; onCatalog: () => void }) {
  const text = labels[language]
  return <header className="site-header"><a className="brand" href="#главная" aria-label="Balqantau"><img className="brand-logo" src="/brand/balqantau-logo.jpeg" alt="Логотип Balqantau"/><span><strong>BALQANTAU</strong><small>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</small></span></a><nav className="header-nav" aria-label="Навигация"><a href="#каталог" onClick={onCatalog}>{text.catalog}</a><a href="#о-мануфактуре">{text.about}</a><a href="#контакты">{text.contact}</a></nav><div className="header-actions"><div className="language-switch" aria-label="Выбор языка"><button aria-pressed={language === 'kk'} onClick={() => setLanguage('kk')}>ҚАЗ</button><i>/</i><button aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>РУС</button></div><a className="header-contact" href="#контакты">{text.contact} <Icon name="arrow" size={16}/></a></div><a className="mobile-catalog-link" href="#каталог" onClick={onCatalog} aria-label={text.catalog}><Icon name="menu"/></a></header>
}

function ProductCard({ product, language, text, onSelect }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onSelect: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  return <button className="product-card" onClick={onSelect} aria-label={`${text.product}: ${name}`}>
    <div className="card-image-wrap"><ProductImage product={product}/><span className="product-kind">{category}</span><span className="card-arrow"><Icon name="arrow" size={17}/></span></div>
    <div className="product-card-info"><div><span className="product-number">{text.product} {product.number}</span><h3>{name}</h3></div><span className="product-price">{product.price ?? text.priceUnknown}</span></div>
    <p>{language === 'kk' ? product.shortDescriptionKk ?? text.details : product.shortDescription}</p>
  </button>
}

function ProductDialog({ product, language, text, onClose }: { product: CatalogProduct; language: Language; text: typeof labels.ru; onClose: () => void }) {
  const name = language === 'kk' ? product.nameKk ?? product.name : product.name
  const category = language === 'kk' ? product.categoryKk ?? product.category : product.category
  const ingredients = language === 'kk' ? product.ingredientsKk ?? product.ingredients : product.ingredients
  const number = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
  const message = encodeURIComponent(language === 'kk' ? `Сәлеметсіз бе! ${name} өнімін сатып алғым келеді. Бағасы: ${product.price ?? 'нақтыланады'}.` : `Здравствуйте! Хочу заказать товар «${name}». Цена: ${product.price ?? 'уточняется'}.`)
  const link = number ? `https://wa.me/${number}?text=${message}` : null
  return <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" onClick={onClose} aria-label="×"><Icon name="close"/></button><ProductImage product={product} large/><div className="dialog-copy"><span className="eyebrow">{category} <b>·</b> {text.product} {product.number}</span><h2 id="dialog-title">{name}</h2><p className="dialog-description">{language === 'kk' ? product.descriptionKk ?? text.details : product.description}</p><div className="dialog-facts"><div><span>{language === 'kk' ? 'Бағасы' : 'Цена'}</span><strong>{product.price ?? text.priceUnknown}</strong></div><div><span>{text.ingredients}</span><strong>{ingredients ?? text.ingredientsUnknown}</strong></div><div><span>{text.category}</span><strong>{category}</strong></div></div>{link ? <a className="button dark-button" href={link} target="_blank" rel="noreferrer">{text.buy} <Icon name="arrow" size={17}/></a> : <div className="whatsapp-missing">{text.noNumber}</div>}</div></section></div>
}

export default function App() {
  const [products, setProducts] = useState(demoProducts)
  const [category, setCategory] = useState('Вся продукция')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<CatalogProduct | null>(null)
  const [language, setLanguage] = useState<Language>('ru')
  const text = labels[language]
  const categoryOptions = useMemo(() => [{ ru: 'Вся продукция', kk: 'Барлық өнім' }, ...Array.from(new Map(products.map((product) => [product.category, { ru: product.category, kk: product.categoryKk ?? product.category }])).values())], [products])
  useEffect(() => { void loadCatalog().then(setProducts) }, [])
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'Вся продукция' || product.category === category) && `${product.name} ${product.category}`.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim())), [category, query, products])

  return <>
    <Header language={language} setLanguage={setLanguage} onCatalog={() => setCategory('Вся продукция')}/>
    <main>
      <section className="hero" id="главная"><div className="hero-text"><div className="eyebrow"><span/> {text.intro}</div><h1>{text.titleA}<br/>{text.titleB} <em>{text.titleC}</em></h1><p>{text.introText}</p><a href="#каталог" className="button light-button">{text.show} <Icon name="arrow" size={18}/></a><div className="hero-footnote"><span>01 — 08</span><i/>{text.collection}</div></div><div className="hero-still-life" aria-label="Balqantau"><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-stamp">B<br/>Q</div><img className="hero-product-photo" src="/products/08-asadal.jpeg" alt="Колбаса Balqantau Асадал Премиум"/><div className="hero-label"><span>BALQANTAU<br/>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</span><i/></div><span className="hero-side-note">{language === 'kk' ? 'ДӘМ · ӨНІМ · САПА' : 'ВКУС · ПРОДУКТ · КАЧЕСТВО'}</span></div><span className="hero-index">BALQANTAU / 2026</span></section>

      <section className="catalog section-wrap" id="каталог"><div className="section-top"><div><div className="eyebrow muted"><span/> {text.ourProducts}</div><h2>{text.collectionTitle}</h2></div><p>{text.collectionNote}</p></div><div className="catalog-toolbar"><div className="category-list" aria-label={text.category}>{categoryOptions.map((item) => <button key={item.ru} onClick={() => setCategory(item.ru)} className={category === item.ru ? 'category-chip active' : 'category-chip'} aria-pressed={category === item.ru}>{language === 'kk' ? item.kk : item.ru}</button>)}</div><label className="search-box"><Icon name="search" size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.search} aria-label={text.search}/></label></div><div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} language={language} text={text} onSelect={() => setSelected(product)}/>)}{visibleProducts.length === 0 && <div className="empty-state">{text.question}</div>}</div><div className="catalog-note"><span><Icon name="leaf" size={18}/> {text.collectionNote}</span><a href="#контакты">{text.contact} <Icon name="arrow" size={15}/></a></div></section>

      <section className="manifesto" id="о-мануфактуре"><div className="manifesto-mark">B<span>·</span>Q</div><div><div className="eyebrow"><span/> {text.about}</div><h2>{text.aboutTitle}</h2><p>{text.aboutText}</p></div><span className="manifesto-side">BALQANTAU<br/>NATURAL PRODUCT</span></section>
      <section className="contact-strip" id="контакты"><div><div className="eyebrow muted"><span/> {text.contact}</div><h2>{text.ask}</h2></div><div className="contact-placeholder"><Icon name="pin" size={18}/><span>{import.meta.env.VITE_WHATSAPP_NUMBER ? labels[language].buy : text.noNumber}</span></div></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#главная"><img className="brand-logo" src="/brand/balqantau-logo.jpeg" alt="Логотип Balqantau"/><span><strong>BALQANTAU</strong><small>{language === 'kk' ? 'ТАБИҒИ ӨНІМ' : 'НАТУРАЛЬНЫЙ ПРОДУКТ'}</small></span></a><span>{text.footer}</span><span>© 2026</span></footer>
    {selected && <ProductDialog product={selected} language={language} text={text} onClose={() => setSelected(null)}/>}
  </>
}

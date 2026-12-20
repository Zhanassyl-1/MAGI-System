import { useEffect, useMemo, useState } from 'react'
import { catalogCategories, demoProducts, loadCatalog, type CatalogProduct } from './services/catalogSource'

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

function Header({ onCatalog }: { onCatalog: () => void }) {
  return <header className="site-header"><a className="brand" href="#главная" aria-label="Домой, Северная мануфактура"><span className="brand-symbol"><i/><i/></span><span><strong>СЕВЕРНАЯ</strong><small>МАНУФАКТУРА</small></span></a><nav className="header-nav" aria-label="Навигация"><a href="#каталог" onClick={onCatalog}>Каталог</a><a href="#о-мануфактуре">О мануфактуре</a><a href="#контакты">Контакты</a></nav><a className="header-contact" href="#контакты">Связаться <Icon name="arrow" size={16}/></a><a className="mobile-catalog-link" href="#каталог" onClick={onCatalog} aria-label="Перейти к каталогу"><Icon name="menu"/></a></header>
}

function ProductCard({ product, onSelect }: { product: CatalogProduct; onSelect: () => void }) {
  return <button className="product-card" onClick={onSelect} aria-label={`Подробнее о продукте: ${product.name}`}>
    <div className="card-image-wrap"><ProductImage product={product}/><span className="product-kind">{product.category}</span><span className="card-arrow"><Icon name="arrow" size={17}/></span></div>
    <div className="product-card-info"><div><span className="product-number">ПРОДУКТ {product.number}</span><h3>{product.name}</h3></div><span className="product-price">{product.price ?? 'Цена уточняется'}</span></div>
    <p>{product.shortDescription}</p>
  </button>
}

function ProductDialog({ product, onClose }: { product: CatalogProduct; onClose: () => void }) {
  return <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="dialog-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button><ProductImage product={product} large/><div className="dialog-copy"><span className="eyebrow">{product.category} <b>·</b> ПРОДУКТ {product.number}</span><h2 id="dialog-title">{product.name}</h2><p className="dialog-description">{product.description}</p><div className="dialog-facts"><div><span>Цена</span><strong>{product.price ?? 'Уточняется'}</strong></div><div><span>Состав</span><strong>{product.ingredients ?? 'Уточняется'}</strong></div><div><span>Категория</span><strong>{product.category}</strong></div></div><a className="button dark-button" href="#контакты" onClick={onClose}>Уточнить информацию <Icon name="arrow" size={17}/></a></div></section></div>
}

export default function App() {
  const [products, setProducts] = useState(demoProducts)
  const [category, setCategory] = useState('Вся продукция')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<CatalogProduct | null>(null)
  useEffect(() => { void loadCatalog().then(setProducts) }, [])
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'Вся продукция' || product.category === category) && `${product.name} ${product.category}`.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru').trim())), [category, query, products])

  return <>
    <Header onCatalog={() => setCategory('Вся продукция')}/>
    <main>
      <section className="hero" id="главная"><div className="hero-text"><div className="eyebrow"><span/> ДЕЛО ВКУСА. ДЕЛО ТРАДИЦИИ.</div><h1>Характер<br/>в каждой <em>детали.</em></h1><p>Колбасные изделия с уважением к ремеслу и вниманием к тому, что действительно важно.</p><a href="#каталог" className="button light-button">Исследовать каталог <Icon name="arrow" size={18}/></a><div className="hero-footnote"><span>01 — 06</span><i/>КОЛЛЕКЦИЯ ПРОДУКЦИИ</div></div><div className="hero-still-life" aria-label="Декоративная композиция"><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="hero-stamp">С<br/>М</div><div className="hero-sausage sausage-a"><i/><i/><i/><b/></div><div className="hero-sausage sausage-b"><i/><i/><i/><b/></div><div className="hero-label"><span>МАСТЕРСТВО<br/>В КАЖДОМ ШТРИХЕ</span><i/></div><span className="hero-side-note">ТРАДИЦИИ · КАЧЕСТВО · ВКУС</span></div><span className="hero-index">КАТАЛОГ / 2026</span></section>

      <section className="catalog section-wrap" id="каталог"><div className="section-top"><div><div className="eyebrow muted"><span/> НАША ПРОДУКЦИЯ</div><h2>Выверенная <em>коллекция.</em></h2></div><p>Знакомьтесь с ассортиментом мануфактуры. Подробности о составе и наличии можно уточнить у нас.</p></div><div className="catalog-toolbar"><div className="category-list" aria-label="Категории продукции">{catalogCategories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? 'category-chip active' : 'category-chip'} aria-pressed={category === item}>{item}</button>)}</div><label className="search-box"><Icon name="search" size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти продукт" aria-label="Найти продукт"/></label></div><div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onSelect={() => setSelected(product)}/>)}{visibleProducts.length === 0 && <div className="empty-state">По вашему запросу ничего не найдено.</div>}</div><div className="catalog-note"><span><Icon name="leaf" size={18}/> Состав и цена уточняются перед публикацией карточки.</span><a href="#контакты">Задать вопрос <Icon name="arrow" size={15}/></a></div></section>

      <section className="manifesto" id="о-мануфактуре"><div className="manifesto-mark">С<span>·</span>М</div><div><div className="eyebrow"><span/> О МАНУФАКТУРЕ</div><h2>Сначала ремесло.<br/><em>Затем — всё остальное.</em></h2><p>Мы собираем здесь продукцию мануфактуры. Информация в каталоге обновляется по мере подготовки карточек.</p></div><span className="manifesto-side">СЕВЕРНАЯ<br/>МАНУФАКТУРА</span></section>
      <section className="contact-strip" id="контакты"><div><div className="eyebrow muted"><span/> МЫ НА СВЯЗИ</div><h2>Подскажем по ассортименту.</h2></div><div className="contact-placeholder"><Icon name="pin" size={18}/><span>Контактные данные будут добавлены</span></div></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#главная"><span className="brand-symbol"><i/><i/></span><span><strong>СЕВЕРНАЯ</strong><small>МАНУФАКТУРА</small></span></a><span>КАТАЛОГ КОЛБАСНЫХ ИЗДЕЛИЙ</span><span>© 2026</span></footer>
    {selected && <ProductDialog product={selected} onClose={() => setSelected(null)}/>}
  </>
}

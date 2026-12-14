import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
} from 'lucide-react'
import {
  campaigns,
  catalog,
  categories,
  clothing,
  collections,
  photo,
  sections,
} from './catalog'
import { Shop, useShop, useStore } from './store'
import { Drawer, Grid } from './shopping'
import {
  Landing,
  Runway,
  Popular,
  CurvedGallery,
  Sneaker,
  StyleNotes,
} from './reel'
import './style.css'
import './reel.css'

function Logo() {
  const { browse } = useStore()
  return (
    <button className="brand" aria-label="VYRA home" onClick={() => browse()}>
      <span className="wordmark">VYRA</span>
    </button>
  )
}

function Header({ home }: { home: boolean }) {
  const { open, browse, count, saved, panel, detail } = useStore()
  const [message, setMessage] = useState(0)
  const [drop, setDrop] = useState('')
  const header = useRef<HTMLElement>(null)
  const messages = [
    'Free shipping on orders of ₹1,999 & above',
    'Easy returns within 7 days',
    'New in • Shop the Off Duty collection',
  ]
  useEffect(() => {
    const dismiss = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setDrop('')
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrop('')
    }
    window.addEventListener('pointerdown', dismiss)
    window.addEventListener('focusin', dismiss)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointerdown', dismiss)
      window.removeEventListener('focusin', dismiss)
      window.removeEventListener('keydown', key)
    }
  }, [])
  useEffect(() => setDrop(''), [panel, detail])
  const go = (s: string) => {
    setDrop('')
    browse(s)
  }
  return (
    <>
      {!home && (
        <div className="announcement">
          <button
            aria-label="Previous announcement"
            onClick={() => setMessage((message + 2) % 3)}
          >
            <ChevronLeft />
          </button>
          <button
            key={message}
            onClick={() =>
              message === 2
                ? go('Off Duty')
                : open(message === 0 ? 'shipping' : 'returns')
            }
          >
            {messages[message]}
          </button>
          <button
            aria-label="Next announcement"
            onClick={() => setMessage((message + 1) % 3)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
      <header ref={header} onMouseLeave={() => setDrop('')}>
        <button
          className="menu"
          aria-label="Open menu"
          onClick={() => open('menu')}
        >
          <Menu />
        </button>
        <Logo />
        <nav aria-label="Main navigation">
          {['New Arrivals', 'Clothing', 'Sneakers', 'Collections', 'Sale'].map(
            (label) => {
              const sub =
                label === 'Clothing'
                  ? ['Clothing', ...clothing]
                  : label === 'Collections'
                    ? collections
                    : null
              return (
                <div className="nav-item" key={label}>
                  <button
                    className={label === 'Sale' ? 'sale' : ''}
                    aria-expanded={sub ? drop === label : undefined}
                    onClick={() =>
                      sub ? setDrop(drop === label ? '' : label) : go(label)
                    }
                  >
                    {label}
                    {sub && <ChevronDown size={14} />}
                  </button>
                  {sub && drop === label && (
                    <div className="dropdown">
                      {sub.map((s) => (
                        <button key={s} onClick={() => go(s)}>
                          {s === 'Clothing' ? 'All Clothing' : s}
                          <ArrowUpRight size={14} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            },
          )}
        </nav>
        <div className="tools">
          <button aria-label="Search" onClick={() => open('search')}>
            <Search />
          </button>
          <button aria-label="Wishlist" onClick={() => open('wishlist')}>
            <Heart />
            {saved.length > 0 && <i />}
          </button>
          <button
            aria-label={'Shopping bag, ' + count + ' items'}
            onClick={() => open('bag')}
          >
            <ShoppingBag />
            <b>{count}</b>
          </button>
        </div>
      </header>
    </>
  )
}

function Campaigns() {
  const { browse, showItem } = useStore()
  const [slide, setSlide] = useState(0)
  const item = campaigns[slide]
  const start = useRef([0, 0])
  const move = (dir: number) =>
    setSlide((slide + dir + campaigns.length) % campaigns.length)
  return (
    <section
      aria-label="Seasonal collections"
      aria-roledescription="carousel"
      className={'hero slide-' + slide}
      onTouchStart={(e) =>
        (start.current = [e.touches[0].clientX, e.touches[0].clientY])
      }
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current[0]
        const dy = e.changedTouches[0].clientY - start.current[1]
        if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.6))
          move(dx < 0 ? 1 : -1)
      }}
    >
      {campaigns.map((c, i) => (
        <img
          key={c.image}
          className={'hero-image ' + (slide === i ? 'visible' : '')}
          src={photo(c.image)}
          alt=""
          fetchPriority={i === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="hero-copy" key={slide} aria-live="polite">
        <div className="eyebrow">
          <span />
          {item.label} <em /> {item.issue}
        </div>
        <h1>{item.title}</h1>
        <button className="cta light" onClick={() => browse(item.section)}>
          {item.action} <ArrowUpRight />
        </button>
      </div>
      <button
        className="hotspot"
        aria-label="Shop featured item"
        title="Shop featured item"
        onClick={() => showItem(item.item)}
      >
        <span />
      </button>
      <div className="slide-progress">
        <span>0{slide + 1}</span>
        <div>
          {campaigns.map((c, i) => (
            <button
              key={i}
              className={slide === i ? 'active' : ''}
              onClick={() => setSlide(i)}
              aria-label={'Show ' + c.title}
            />
          ))}
        </div>
        <span>03</span>
      </div>
      <div className="slide-arrows">
        <button aria-label="Previous slide" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Next slide" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}

function Heading({ label, section }: { label: string; section: string }) {
  const { browse } = useStore()
  return (
    <div className="section-head">
      <h2>{label}</h2>
      <button className="textlink" onClick={() => browse(section)}>
        View all <ArrowUpRight size={18} />
      </button>
    </div>
  )
}

function Home() {
  const { browse } = useStore()
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  return (
    <main className="editorial">
      <Landing paused={paused} toggle={() => setPaused(!paused)}>
        <Campaigns />
      </Landing>
      <Runway paused={paused} toggle={() => setPaused(!paused)} />
      <Popular />
      <CurvedGallery />
      <section className="wrap category-block">
        <Heading label="Shop by Category" section="Shop All" />
        <div className="categories">
          {categories.map((cat, i) => (
            <button key={cat} onClick={() => browse(cat)}>
              <img alt="" src={photo('edit-' + i)} />
              <div>
                {cat}
                <span>
                  View collection <ArrowUpRight />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
      <Sneaker />
      <section className="wrap">
        <Heading label="New Arrivals" section="New Arrivals" />
        <Grid items={catalog('New Arrivals').slice(0, 4)} />
      </section>
      <StyleNotes />
    </main>
  )
}

function Listing({ section }: { section: string }) {
  const { browse } = useStore()
  const [sort, setSort] = useState('Featured')
  const [category, filter] = useState('All')
  const list = catalog(section)
  const groups = Array.from(new Set(list.map((p) => p.category)))
  const shown = list.filter(
    (p) => category === 'All' || p.category === category,
  )
  if (sort !== 'Featured')
    shown.sort((a, b) =>
      sort === 'Price: low to high' ? a.price - b.price : b.price - a.price,
    )
  return (
    <main className="wrap listing">
      <button className="back" onClick={() => browse()}>
        <ArrowLeft size={16} /> Home
      </button>
      <h1>
        {section} <sup>({shown.length})</sup>
      </h1>
      <div className="filters">
        <div>
          {groups.length > 1 ? (
            ['All', ...groups].map((s) => (
              <button
                key={s}
                aria-pressed={s === category}
                onClick={() => filter(s)}
              >
                {s}
              </button>
            ))
          ) : (
            <span>{shown.length} products</span>
          )}
        </div>
        <label>
          <ArrowDown size={16} />{' '}
          <select
            aria-label="Sort products"
            onChange={(e) => setSort(e.target.value)}
          >
            <option>Featured</option>
            <option>Price: low to high</option>
            <option>Price: high to low</option>
          </select>
        </label>
      </div>
      <Grid items={shown} />
    </main>
  )
}

function Footer() {
  const { open, browse } = useStore()
  return (
    <footer>
      <div className="footer-sign">
        <span>Streetwear</span>
        <Logo />
        <span>India</span>
      </div>
      <div className="footer-sheet">
        <div className="foot-top">
          <h2>
            Step into
            <br />
            your
            <br />
            best style.
          </h2>
          <div>
            <h3>Shop</h3>
            {['New Arrivals', 'Clothing', 'Sneakers', 'Sale'].map((s) => (
              <button key={s} onClick={() => browse(s)}>
                {s}
              </button>
            ))}
          </div>
          <div>
            <h3>Customer care</h3>
            <button onClick={() => open('shipping')}>Shipping</button>
            <button onClick={() => open('returns')}>
              Returns &amp; exchanges
            </button>
            <button onClick={() => open('wishlist')}>Wishlist</button>
          </div>
          <div>
            <h3>VYRA</h3>
            <button onClick={() => open('about')}>Our story</button>
            <button onClick={() => open('app')}>Get the app</button>
          </div>
          <button
            className="circle"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp />
          </button>
        </div>
        <div className="foot-base">
          © 2026 VYRA <span>India &nbsp; / &nbsp; INR ₹</span>
        </div>
      </div>
    </footer>
  )
}

function route() {
  const slug = location.hash.split('#shop/')[1]
  return sections.find((s) => encodeURIComponent(s) === slug) || ''
}
function App() {
  const store = useShop()
  const [section, setSection] = useState(route)
  useEffect(() => {
    const update = () => {
      store.close()
      setSection(route())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    document.title =
      (section ? section + ' | ' : '') + 'VYRA — Clothing & Sneakers'
  }, [section])
  return (
    <Shop.Provider value={store}>
      <Header home={!section} />
      {section ? <Listing key={section} section={section} /> : <Home />}
      <Footer />
      <Drawer />
    </Shop.Provider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)

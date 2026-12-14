import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  Sparkle,
  X,
} from 'lucide-react'
import {
  catalog,
  findProduct,
  looks,
  photo,
  price,
  sizing,
  type Product,
} from './catalog'
import { useStore } from './store'
import { Grid } from './shopping'

type Playback = { paused: boolean; toggle: () => void }
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
function jump(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduced() ? 'instant' : 'smooth' })
}

function MotionButton({ paused, toggle }: Playback) {
  return (
    <button
      aria-label={paused ? 'Play motion' : 'Pause motion'}
      className="motion"
      onClick={toggle}
    >
      {paused ? <Play /> : <Pause />}
    </button>
  )
}

let played = false
function Signature() {
  const [visible, setVisible] = useState(
    () => !played && !reduced() && scrollY < 5,
  )
  useEffect(() => {
    if (!visible) return
    played = true
    const finish = () => setVisible(false)
    const timer = setTimeout(finish, 1650)
    window.addEventListener('scroll', finish, { once: true })
    window.addEventListener('keydown', finish, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', finish)
      window.removeEventListener('keydown', finish)
    }
  }, [visible])
  if (!visible) return null
  return (
    <button
      className="signature"
      aria-label="Skip intro"
      onClick={() => setVisible(false)}
    >
      <span className="wordmark">
        {Array.from('VYRA').map((letter, i) => (
          <span key={letter} style={{ animationDelay: i * 75 + 'ms' }}>
            {letter}
          </span>
        ))}
      </span>
    </button>
  )
}

export function Landing({
  paused,
  toggle,
  children,
}: Playback & { children: ReactNode }) {
  const { showItem, browse, panel, detail } = useStore()
  const book = useRef<HTMLDialogElement>(null)
  const [watching, watch] = useState(false)
  useEffect(() => {
    if (!watching) return
    const dialog = book.current!
    dialog.showModal()
    return () => dialog.close()
  }, [watching])
  useEffect(() => {
    if (panel || detail) watch(false)
  }, [panel, detail])
  return (
    <>
      <Signature />
      <section className={'pulse ' + (paused ? 'still' : '')}>
        <div className="campaign-art">
          <img
            className="campaign-photo"
            src={photo('pulse')}
            alt="Apex racing and Campus varsity jackets"
            fetchPriority="high"
          />
          {['portrait-0', 'portrait-1'].map((id) => (
            <button
              key={id}
              className={'pin ' + id}
              aria-label={'Shop ' + findProduct(id).name}
              onClick={() => showItem(id)}
            >
              <span>+</span>
              <b>
                {findProduct(id).name} · {price(findProduct(id).price)}
              </b>
            </button>
          ))}
        </div>
        <div className="pulse-copy">
          <button className="edition" onClick={() => browse('New Arrivals')}>
            <span /> New drop &nbsp; / &nbsp; Collection 01
          </button>
          <h1 aria-label="Street Pulse">
            Street
            <svg
              viewBox="0 0 420 185"
              fill="none"
              stroke="currentColor"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M103 27 Q61 88 35 167 M18 68 C70 11 193 -12 167 34 C154 62 57 104 37 99"
              />
              <path
                pathLength="1"
                d="M135 76 C82 165 131 131 178 69 C127 161 190 112 221 60 C276 -24 220 13 190 93 C168 168 256 62 268 60 C308 42 237 56 246 73 L268 101 C282 120 225 132 222 118 C213 101 330 109 341 67 C345 46 289 85 302 108 Q311 128 391 76"
              />
              <path
                pathLength="1"
                strokeWidth="7"
                d="M73 162 Q238 125 402 133 Q253 144 143 173"
              />
            </svg>
          </h1>
          <div className="pulse-actions">
            <button onClick={() => jump('runway')}>
              Explore collection <ArrowUpRight size={19} />
            </button>
            <button onClick={() => watch(true)}>
              <Play size={14} fill="currentColor" /> View lookbook
            </button>
          </div>
        </div>
        <MotionButton paused={paused} toggle={toggle} />
      </section>
      <div className={'ticker ' + (paused ? 'still' : '')}>
        <div>
          {[0, 1, 2, 3].map((i) => (
            <span aria-hidden={i !== 0} key={i}>
              {[
                'Free shipping over ₹1,999',
                'Easy 7-day returns',
                'New arrivals',
                'VYRA Studio',
              ].map((t) => (
                <b key={t}>
                  <Sparkle fill="currentColor" size={16} />
                  {t}
                </b>
              ))}
            </span>
          ))}
        </div>
      </div>
      <dialog
        ref={book}
        className="lookbook"
        aria-label="Campaign lookbook"
        onClose={() => watch(false)}
        onClick={(e) => {
          if (e.target === book.current) watch(false)
        }}
      >
        <button
          className="book-close"
          aria-label="Close lookbook"
          onClick={() => watch(false)}
        >
          <X />
        </button>
        {watching && children}
      </dialog>
    </>
  )
}

function Pick({ item }: { item: Product }) {
  const { saved, toggle, add } = useStore()
  const [size, select] = useState('')
  const [warn, setWarn] = useState(false)
  const active = saved.includes(item.id)
  const { sizes, label } = sizing(item)
  return (
    <div className="selection">
      <div className="pick-label">
        <strong>Select {label.toLowerCase()}</strong>
        <span>{item.color}</span>
      </div>
      <div className="sizes">
        {sizes.map((s) => (
          <button
            key={s}
            aria-pressed={size === s}
            onClick={() => {
              select(s)
              setWarn(false)
            }}
          >
            {s}
          </button>
        ))}
      </div>
      {warn && (
        <p className="warn" role="alert">
          Choose a size to continue.
        </p>
      )}
      <div className="buy-row">
        <button
          className="cta"
          onClick={() => (size ? add(item.id, size) : setWarn(true))}
        >
          Add to bag <ShoppingBag />
        </button>
        <button
          className="save-look"
          aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={active}
          onClick={() => toggle(item.id)}
        >
          <Heart fill={active ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  )
}

function progress(section: HTMLElement) {
  const stage = section.firstElementChild as HTMLElement
  const top = parseFloat(getComputedStyle(stage).top)
  const travel = section.offsetHeight - stage.offsetHeight
  return { top: section.getBoundingClientRect().top + scrollY - top, travel }
}
export function Runway({ paused, toggle }: Playback) {
  const stage = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const { panel, detail, showItem } = useStore()
  const last = looks.length - 1
  const item = looks[index]
  useLayoutEffect(() => {
    const section = stage.current!
    let bounds = progress(section)
    const follow = () => {
      if (!bounds.travel) return
      const p = Math.max(0, Math.min(1, (scrollY - bounds.top) / bounds.travel))
      setIndex(Math.round(p * last))
    }
    const measure = () => {
      bounds = progress(section)
      follow()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(section)
    observer.observe(document.body)
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('resize', measure)
    follow()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', follow)
      window.removeEventListener('resize', measure)
    }
  }, [last])
  function choose(i: number) {
    const { top, travel } = progress(stage.current!)
    if (travel > 0)
      window.scrollTo({ top: top + (i / last) * travel, behavior: 'instant' })
    setIndex(i)
  }
  return (
    <section
      id="runway"
      ref={stage}
      className="runway-scroll"
      aria-label="Shop the streetwear edit"
    >
      <div className="runway-pin">
        <div className="stage">
          <div className="look-count">
            <b>0{index + 1}</b> / 0{looks.length}
          </div>
          <button
            className="prev-look"
            aria-label="Previous look"
            onClick={() => choose(index ? index - 1 : last)}
          >
            <ChevronLeft /> <span>Prev</span>
          </button>
          <button
            className="next-look"
            aria-label="Next look"
            onClick={() => choose(index === last ? 0 : index + 1)}
          >
            <span>Next</span> <ChevronRight />
          </button>
          <div className="models">
            {looks.map((product, i) => {
              const position = Math.max(-1, Math.min(3, i - index))
              return (
                <img
                  key={product.id}
                  src={photo(product.id)}
                  alt={i === index ? product.name : ''}
                  data-position={position}
                  draggable={false}
                />
              )
            })}
          </div>
          <div className="look-nav">
            {looks.map((l, i) => (
              <button
                aria-label={'Look ' + (i + 1)}
                key={l.id}
                aria-pressed={i === index}
                onClick={() => choose(i)}
              />
            ))}
          </div>
        </div>
        <div className="look-panel">
          <img key={item.id} className="runway" src={photo(item.id)} alt="" />
          <div className="look-info" key={item.id}>
            <div aria-live="polite">
              <div className="kicker">
                Streetwear &nbsp; / &nbsp; {item.category}
              </div>
              <h2>{item.name}</h2>
              <strong className="look-price">{price(item.price)}</strong>
            </div>
            <p>{item.description}</p>
            <Pick item={item} />
            <button className="details-link" onClick={() => showItem(item.id)}>
              Product details & size guide <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="stage-foot">
            <button onClick={() => jump('popular')}>
              Skip to popular picks <ArrowDown size={15} />
            </button>
            <MotionButton paused={paused} toggle={toggle} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Popular() {
  const ref = useRef<HTMLElement>(null)
  const move = (direction: number) => {
    const row = ref.current!.querySelector<HTMLElement>('.grid')!
    const width =
      row.children[1].getBoundingClientRect().left -
      row.children[0].getBoundingClientRect().left
    const max = row.scrollWidth - row.clientWidth
    const left =
      direction > 0 && row.scrollLeft >= max - 2
        ? 0
        : direction < 0 && row.scrollLeft <= 2
          ? max
          : row.scrollLeft + direction * width
    row.scrollTo({ left, behavior: reduced() ? 'instant' : 'smooth' })
  }
  return (
    <section className="popular wrap" id="popular" ref={ref}>
      <div className="kicker">Shop the drop</div>
      <div className="section-head">
        <h2>Popular Picks</h2>
        <div className="row-nav">
          <button aria-label="Previous picks" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next picks" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <Grid items={catalog('Best Sellers')} />
    </section>
  )
}

const gallery = [
  'edit-1',
  'fresh-1',
  'core-0',
  'edit-0',
  'studio-0',
  'fresh-4',
  'fresh-10',
  'core-2',
  'core-5',
  'studio-5',
  'edit-2',
]
export function CurvedGallery() {
  const { showItem, browse } = useStore()
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const section = ref.current!
    const track = section.querySelector<HTMLElement>('.curve')!
    let frame = 0
    const render = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > innerHeight) return
      const p = (innerHeight - rect.top) / (rect.height + innerHeight)
      const mobile = rect.width < 700
      const shift = reduced() ? 0 : (0.5 - p) * (mobile ? 6 : 3.8)
      Array.from(track.children).forEach((el, i) => {
        const offset = i - (gallery.length - 1) / 2 + shift
        const angle = offset * (mobile ? 15 : 9)
        const t = (angle * Math.PI) / 180
        const radius = rect.width * (mobile ? 1.38 : 0.87)
        const delta = 1 - Math.cos(t)
        const x = Math.sin(t) * radius
        const z = -radius * delta
        ;(el as HTMLElement).style.transform =
          'translate3d(' +
          x +
          'px,' +
          -z * 0.13 +
          'px,' +
          z +
          'px) rotateY(' +
          angle +
          'deg)'
      })
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    render()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])
  return (
    <section className="identity" ref={ref}>
      <h2>
        Express your identity
        <br />
        with your own style.
      </h2>
      <div className="curve">
        {gallery.map((id) => (
          <button
            key={id}
            onClick={() => showItem(id)}
            aria-label={findProduct(id).name}
          >
            <img src={photo(id)} alt="" />
          </button>
        ))}
      </div>
      <button className="explore" onClick={() => browse('Shop All')}>
        Explore all styles{' '}
        <i>
          <ArrowUpRight />
        </i>
      </button>
    </section>
  )
}

export function Sneaker() {
  const shoes = catalog('Sneakers')
  const [item, select] = useState(findProduct('edit-3'))
  return (
    <section className="sneaker wrap">
      <div className="shoe-gallery">
        <img
          className="shoe-shot"
          key={item.id}
          alt={item.name + ' in ' + item.color}
          src={photo(item.id)}
        />
        <div>
          {shoes.map((shoe) => (
            <button
              key={shoe.id}
              onClick={() => select(shoe)}
              aria-pressed={shoe === item}
            >
              <img src={photo(shoe.id)} alt={shoe.name + ' in ' + shoe.color} />
            </button>
          ))}
        </div>
      </div>
      <div className="shoe-info">
        <div className="kicker">Sneaker spotlight</div>
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <strong className="look-price">{price(item.price)}</strong>
        <Pick key={item.id} item={item} />
      </div>
    </section>
  )
}

export function StyleNotes() {
  const { browse } = useStore()
  return (
    <section className="notes wrap">
      <h2>
        Three ways to wear
        <br />
        the collection.
      </h2>
      <div>
        {[
          [
            'Off Duty',
            'Start with the Garage jacket, then add loose jeans and a cream low-top.',
          ],
          [
            'Coastline',
            'Wear the camp collar open over a plain tee with wide trousers.',
          ],
          [
            'Streetwear',
            'Pair an oversized graphic tee with slouchy cargos and a worn-in cap.',
          ],
        ].map(([name, copy]) => (
          <button key={name} onClick={() => browse(name)}>
            <span>{copy}</span>
            <strong>
              <img src={photo(catalog(name)[0].id)} alt="" />
              {name}
              <ArrowUpRight size={18} />
            </strong>
          </button>
        ))}
      </div>
    </section>
  )
}

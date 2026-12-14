import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import {
  categories,
  findProduct,
  photo,
  price,
  products,
  sections,
  sizing,
  type Product,
} from './catalog'
import { useStore } from './store'

function Favorite({ id }: { id: string }) {
  const { saved, toggle } = useStore()
  const active = saved.includes(id)
  return (
    <button
      className="favorite"
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      onClick={() => toggle(id)}
    >
      <Heart size={20} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}

function Price({ item }: { item: Product }) {
  return (
    <span className="price">
      {price(item.price)}
      {item.original && <del>{price(item.original)}</del>}
    </span>
  )
}

export function Grid({ items }: { items: Product[] }) {
  const { showItem } = useStore()
  return (
    <div className="grid">
      {items.map((item) => (
        <article key={item.id}>
          <button className="product" onClick={() => showItem(item.id)}>
            <div className="product-img">
              <img
                className={
                  item.id.startsWith('look-') ? 'look-photo' : undefined
                }
                loading="lazy"
                src={photo(item.id)}
                alt={item.color}
              />
              {item.original && <small>Sale</small>}
              <span>
                <Plus size={17} /> Quick shop
              </span>
            </div>
            <strong>{item.name}</strong>
            <p>{item.color}</p>
            <Price item={item} />
          </button>
          <Favorite id={item.id} />
        </article>
      ))}
    </div>
  )
}

function ProductDetail({ item }: { item: Product }) {
  const { add } = useStore()
  const [size, setSize] = useState('')
  const [guide, setGuide] = useState(false)
  const [warn, setWarn] = useState(false)
  const { sizes, label, measure, values } = sizing(item)
  return (
    <>
      <div className="detail-image">
        <img
          className={item.id.startsWith('look-') ? 'look-photo' : undefined}
          src={photo(item.id)}
          alt={item.name + ' in ' + item.color}
        />
        <Favorite id={item.id} />
      </div>
      <div className="detail-body">
        <h3>{item.name}</h3>
        <p>{item.color}</p>
        <Price item={item} />
        <div className="size-header">
          <strong>{label}</strong>
          <button onClick={() => setGuide(!guide)}>
            {guide ? 'Hide guide' : 'Size guide'}
          </button>
        </div>
        {guide && (
          <table>
            <tbody>
              <tr>
                <th>{label}</th>
                {sizes.map((s) => (
                  <td key={s}>{s}</td>
                ))}
              </tr>
              <tr>
                <th>{measure}</th>
                {values.map((v) => (
                  <td key={v}>{v}</td>
                ))}
              </tr>
            </tbody>
          </table>
        )}
        <div className="sizes">
          {sizes.map((s) => (
            <button
              aria-pressed={size === s}
              key={s}
              onClick={() => {
                setSize(s)
                setWarn(false)
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {warn && (
          <p className="warn" role="alert">
            Choose a size to add this item.
          </p>
        )}
        <button
          className="cta"
          onClick={() => (size ? add(item.id, size) : setWarn(true))}
        >
          Add to bag <ShoppingBag />
        </button>
        <p className="description">{item.description}</p>
        <details>
          <summary>Shipping &amp; returns</summary>
          <p>
            {info.shipping[1]} {info.returns[1]}
          </p>
        </details>
      </div>
    </>
  )
}

function Empty({ favorite = false }: { favorite?: boolean }) {
  const { browse } = useStore()
  return (
    <div className="empty">
      {favorite ? <Heart /> : <ShoppingBag />}
      <h3>Your {favorite ? 'wishlist' : 'bag'} is empty</h3>
      <p>
        {favorite
          ? 'Tap the heart on a piece to save it here.'
          : 'Explore the latest drop to get started.'}
      </p>
      <button className="cta" onClick={() => browse('New Arrivals')}>
        Shop new arrivals <ArrowRight />
      </button>
    </div>
  )
}

function Totals() {
  const { total, shipping } = useStore()
  return (
    <div className="totals">
      <div>
        Subtotal<span>{price(total)}</span>
      </div>
      <div>
        Standard shipping<span>{shipping ? price(shipping) : 'Free'}</span>
      </div>
      <div>
        Total<span>{price(total + shipping)}</span>
      </div>
    </div>
  )
}

function Bag() {
  const { bag, total, change, open, showItem, close } = useStore()
  if (!bag.length) return <Empty />
  return (
    <>
      <div className="shipping">
        {total >= 1999
          ? 'Your bag qualifies for free shipping.'
          : 'Add ' + price(1999 - total) + ' more for free shipping.'}
      </div>
      <div className="lines">
        {bag.map((line) => {
          const p = findProduct(line.id)
          return (
            <div className="line" key={line.id + line.size}>
              <button onClick={() => showItem(line.id)}>
                <img
                  className={
                    line.id.startsWith('look-') ? 'look-photo' : undefined
                  }
                  src={photo(line.id)}
                  alt={p.name}
                />
              </button>
              <div>
                <strong>{p.name}</strong>
                <p>
                  {p.color} &nbsp; / &nbsp; {line.size}
                </p>
                <div className="stepper">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => change(line, line.qty - 1)}
                  >
                    <Minus />
                  </button>
                  {line.qty}
                  <button
                    aria-label="Increase quantity"
                    onClick={() => change(line, line.qty + 1)}
                  >
                    <Plus />
                  </button>
                </div>
              </div>
              <div>
                {price(p.price * line.qty)}
                <button
                  aria-label="Remove item"
                  onClick={() => change(line, 0)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          )
        })}
      </div>
      <div className="bag-footer">
        <Totals />
        <button className="cta" onClick={() => open('checkout')}>
          Checkout <ArrowRight />
        </button>
        <button className="continue" onClick={close}>
          Continue shopping
        </button>
      </div>
    </>
  )
}

function Checkout() {
  const { confirm, bag } = useStore()
  return (
    <form
      className="checkout"
      onSubmit={(e) => {
        e.preventDefault()
        confirm()
      }}
    >
      <p className="shipping">
        Demo checkout. Use sample details only. No order will be sent and no
        payment will be taken.
      </p>
      <h3>Delivery in India</h3>
      <label>
        Name
        <input required autoComplete="off" defaultValue="Demo Customer" />
      </label>
      <label>
        Address
        <input required autoComplete="off" defaultValue="12 Sample Street" />
      </label>
      <div className="fields">
        <label>
          City
          <input required autoComplete="off" defaultValue="Bengaluru" />
        </label>
        <label>
          PIN code
          <input
            required
            autoComplete="off"
            inputMode="numeric"
            pattern="[1-9][0-9]{5}"
            defaultValue="560001"
          />
        </label>
      </div>
      <h3>Order summary</h3>
      {bag.map((l) => (
        <p key={l.id + l.size}>
          {l.qty} × {findProduct(l.id).name} · {l.size}
        </p>
      ))}
      <Totals />
      <button className="cta">
        Place demo order <ArrowRight />
      </button>
    </form>
  )
}

function SearchPanel({
  query,
  setQuery,
}: {
  query: string
  setQuery: (q: string) => void
}) {
  const { browse } = useStore()
  const term = query.trim().toLowerCase()
  const found = products.filter((p) =>
    [p.name, p.color, p.category, p.description]
      .join(' ')
      .toLowerCase()
      .includes(term),
  )
  return (
    <>
      <label className="searchbox">
        <Search size={20} />
        <input
          type="search"
          autoFocus
          placeholder="Search clothing and sneakers"
          aria-label="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {!term ? (
        <>
          <h3>Popular searches</h3>
          <div className="mobile-list">
            {categories.map((s) => (
              <button key={s} onClick={() => browse(s)}>
                {s}
                <ArrowUpRight />
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p role="status">
            {found.length
              ? found.length + (found.length === 1 ? ' result' : ' results')
              : 'No results. Try another style, colour or category.'}
          </p>
          <Grid items={found} />
        </>
      )}
    </>
  )
}

const info = {
  shipping: [
    'Shipping',
    'Standard delivery across India takes 3–7 business days. Shipping is free on orders of ₹1,999 and above, or ₹99 on smaller orders.',
  ],
  returns: [
    'Returns & exchanges',
    'Return or exchange unworn items with all original tags within 7 days of delivery.',
  ],
  about: [
    'Our story',
    'VYRA is a streetwear label built around a week off the clock. Washed canvas, loose denim and low-top sneakers form the core of the first collection, Off Duty.',
  ],
  app: [
    'Get the app',
    'Open this site in your phone’s browser. On iPhone, tap Share in Safari and select Add to Home Screen. On Android, open the Chrome menu and select Install app or Add to Home screen. Your bag and saved pieces stay on this device.',
  ],
}
export function Drawer() {
  const { panel, detail, saved, count, close, showItem, open, browse } =
    useStore()
  const ref = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    if (panel !== 'search') setQuery('')
  }, [panel])
  const active = !!(panel || detail)
  const back = () => {
    if (detail) showItem('')
    else if (panel === 'checkout') open('bag')
    else close()
  }
  useEffect(() => {
    const el = ref.current!
    if (!active) return
    el.showModal()
    document.body.classList.add('locked')
    return () => {
      el.close()
      document.body.classList.remove('locked')
    }
  }, [active])
  useEffect(() => {
    if (!active) return
    const dialog = ref.current!
    dialog.scrollTop = 0
    const focus =
      dialog.querySelector<HTMLElement>('input[type=search]') ||
      dialog.querySelector<HTMLElement>('.close')
    focus?.focus({ preventScroll: true })
  }, [panel, detail])
  const titles = {
    menu: 'Menu',
    search: 'Search',
    bag: 'Shopping bag (' + count + ')',
    wishlist: 'Wishlist (' + saved.length + ')',
    checkout: 'Checkout',
    confirmation: 'Demo order',
  }
  const article =
    panel && panel in info ? info[panel as keyof typeof info] : null
  const title = detail
    ? 'Quick shop'
    : article?.[0] || titles[panel as keyof typeof titles]
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        back()
      }}
      onClick={(e) => {
        if (
          e.target === ref.current &&
          e.clientX < ref.current.getBoundingClientRect().left
        )
          close()
      }}
    >
      <div className="drawer-head">
        {((detail && panel) || panel === 'checkout') && (
          <button onClick={back} aria-label="Go back">
            <ArrowLeft />
          </button>
        )}
        <h2>{title}</h2>
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      <div className="drawer-body">
        {detail ? (
          <ProductDetail item={findProduct(detail)} />
        ) : panel === 'menu' ? (
          <div className="mobile-list">
            {sections.map((s) => (
              <button key={s} onClick={() => browse(s)}>
                {s}
                <ArrowUpRight />
              </button>
            ))}
          </div>
        ) : panel === 'search' ? (
          <SearchPanel query={query} setQuery={setQuery} />
        ) : panel === 'wishlist' ? (
          saved.length ? (
            <Grid items={saved.map(findProduct)} />
          ) : (
            <Empty favorite />
          )
        ) : panel === 'bag' ? (
          <Bag />
        ) : panel === 'checkout' ? (
          <Checkout />
        ) : panel === 'confirmation' ? (
          <div className="empty">
            <Check />
            <h3>Demo complete</h3>
            <p>No payment was taken or order sent.</p>
            <button className="cta" onClick={() => browse()}>
              Back to home <ArrowRight />
            </button>
          </div>
        ) : article ? (
          <div className="article">
            <img src={photo('coast')} alt="Coastline collection" />
            <p>{article[1]}</p>
            <button className="cta" onClick={() => browse('Shop All')}>
              Explore the store <ArrowRight />
            </button>
          </div>
        ) : null}
      </div>
    </dialog>
  )
}

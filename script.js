const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4.0,
    reviews: 250,
    seller: 'PcComponentes',
    image:
      'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  {
    name: 'Dell Inspiron 15',
    price: 549,
    stars: 4.5,
    reviews: 180,
    seller: 'PcComponentes',
    image: 'https://picsum.photos/seed/dell/600/400'
  },
  {
    name: 'Lenovo Ideapad 3',
    price: 399,
    stars: 4.2,
    reviews: 200,
    seller: 'PcComponentes',
    image: 'https://picsum.photos/seed/lenovo/600/400'
  },
  {
    name: 'Asus VivoBook 14',
    price: 479,
    stars: 4.7,
    reviews: 150,
    seller: 'Newegg',
    image: 'https://picsum.photos/seed/asus/600/400'
  },
  {
    name: 'Acer Swift 3',
    price: 649,
    stars: 4.0,
    reviews: 120,
    seller: 'Newegg',
    image: 'https://picsum.photos/seed/acer/600/400'
  },
  {
    name: 'MSI Modern 14',
    price: 799,
    stars: 4.8,
    reviews: 300,
    seller: 'Newegg',
    image: 'https://picsum.photos/seed/msi/600/400'
  },
  {
    name: 'Apple MacBook Air',
    price: 999,
    stars: 4.9,
    reviews: 500,
    seller: 'Apple Store',
    image: 'https://picsum.photos/seed/air/600/400'
  },
  {
    name: 'Google Pixelbook Go',
    price: 649,
    stars: 4.3,
    reviews: 250,
    seller: 'Apple Store',
    image: 'https://picsum.photos/seed/pixelbook/600/400'
  },
  {
    name: 'Samsung Galaxy Book S',
    price: 899,
    stars: 4.6,
    reviews: 180,
    seller: 'Apple Store',
    image: 'https://picsum.photos/seed/galaxy/600/400'
  }
]

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel))
const byId = (id) => document.getElementById(id)
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

const createProductCard = (p) => {
  const card = document.createElement('article')
  card.className = 'card'

  const img = document.createElement('img')
  img.src = p.image
  img.alt = p.name
  img.loading = 'lazy'
  img.decoding = 'async'
  img.referrerPolicy = 'no-referrer'
  img.onerror = () =>
    (img.src = `https://picsum.photos/seed/${encodeURIComponent(
      p.name
    )}/600/400`)

  const content = document.createElement('div')
  content.className = 'content'

  const title = document.createElement('h3')
  title.className = 'title'
  title.textContent = p.name

  const meta = document.createElement('div')
  meta.className = 'meta'
  meta.innerHTML = `<span class="price">€${
    p.price
  }</span><span>⭐ ${p.stars.toFixed(1)} · ${p.reviews}</span>`

  content.append(title, meta)
  card.append(img, content)
  return card
}

const pickRandom = (arr, n) => {
  const copy = [...arr]
  const out = []
  while (copy.length && out.length < n)
    out.push(copy.splice(rnd(0, copy.length - 1), 1)[0])
  return out
}

const renderProducts = (list) => {
  const app = byId('app')
  app.innerHTML = ''
  app.classList.toggle('empty-state', list.length === 0)

  if (list.length === 0) {
    const empty = document.createElement('div')
    empty.className = 'empty'
    empty.textContent = 'No se encontraron productos con esos filtros.'

    const suggestionsWrap = document.createElement('div')
    suggestionsWrap.className = 'suggestions'

    const title = document.createElement('h3')
    title.textContent = 'Quizá te interesen:'

    const grid = document.createElement('div')
    grid.className = 'grid'
    pickRandom(products, 3).forEach((p) => grid.append(createProductCard(p)))

    suggestionsWrap.append(title, grid)
    app.append(empty, suggestionsWrap)
    return
  }

  const grid = document.createElement('div')
  grid.className = 'grid'
  list.forEach((p) => grid.append(createProductCard(p)))
  app.append(grid)
}

const populateFilters = () => {
  const sellers = Array.from(new Set(products.map((p) => p.seller))).sort()
  const select = byId('sellerFilter')
  select.innerHTML = ''

  const all = document.createElement('option')
  all.value = ''
  all.textContent = 'Todos'
  select.append(all)

  sellers.forEach((s) => {
    const opt = document.createElement('option')
    opt.value = s
    opt.textContent = s
    select.append(opt)
  })
}

const getFilters = () => {
  const seller = byId('sellerFilter').value.trim()
  const maxPrice = parseFloat(byId('priceFilter').value)
  const minStars = parseFloat(byId('minStars').value)
  return {
    seller,
    maxPrice: Number.isFinite(maxPrice) ? maxPrice : null,
    minStars: Number.isFinite(minStars) ? minStars : null
  }
}

const applyFilters = () => {
  const { seller, maxPrice, minStars } = getFilters()
  const filtered = products.filter((p) => {
    const sOK = !seller || p.seller === seller
    const priceOK = maxPrice == null || p.price <= maxPrice
    const starsOK = minStars == null || p.stars >= minStars
    return sOK && priceOK && starsOK
  })
  renderProducts(filtered)
}

const clearFilters = () => {
  byId('filtersForm').reset()
  byId('sellerFilter').value = ''
  renderProducts(products)
}

/* Modal: apertura/cierre con ARIA redondeada y retorno de foco */
const openModal = () => {
  byId('filtersModal').showModal()
  byId('openFilters').setAttribute('aria-expanded', 'true')
}
const closeModal = () => {
  byId('filtersModal').close()
  byId('openFilters').setAttribute('aria-expanded', 'false')
  byId('openFilters').focus()
}

window.addEventListener('DOMContentLoaded', () => {
  populateFilters()
  renderProducts(products)

  byId('openFilters').addEventListener('click', openModal)
  byId('closeFilters').addEventListener('click', closeModal)

  byId('filtersForm').addEventListener('submit', (e) => {
    e.preventDefault()
    applyFilters()
    closeModal()
  })

  byId('clearButton').addEventListener('click', () => clearFilters())
})

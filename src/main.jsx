import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AppBar, Badge, BottomNavigation, BottomNavigationAction, Card as MuiCard, CardActionArea, CardContent, CardMedia, Chip, IconButton, InputAdornment, Paper, Slider, TextField, ThemeProvider, Toolbar, createTheme } from '@mui/material'
import { Person, DirectionsCar, Home as HomeIcon, Search as SearchIcon, ShoppingCart, FavoriteBorder, Star, Verified, MoreVert, Share, Tune, ExpandMore, NotificationsNone, LocationOn, CalendarMonth, CompareArrows, Delete } from '@mui/icons-material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import './styles.css'
import './city-filter.css'
import './app-responsive.css'
import './app-portal.css'
import './auth-design.css'
import './header-refresh.css'
import './cars-redesign.css'
import './car-detail-redesign.css'
import './footer-redesign.css'
import './showcase-redesign.css'

const cars = [
  { slug: 'toyota-land-cruiser', title: 'Toyota Land Cruiser', city: 'Malabo', meta: '2022 · 32.400 km · Importación desde Europa', price: '18.500.000 XAF', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85', tag: 'Importación' },
  { slug: 'mercedes-clase-c', title: 'Mercedes-Benz Clase C', city: 'Malabo', meta: '2021 · 48.100 km · Venta local en Malabo', price: '15.900.000 XAF', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=85', tag: 'Verificado' },
  { slug: 'nissan-patrol', title: 'Nissan Patrol', city: 'Bata', meta: '2023 · 12.800 km · Disponible para importar', price: '22.750.000 XAF', image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=900&q=85', tag: 'Como nuevo' },
]

const CAR_API_URL = 'http://localhost:8080/api/cars'

if (typeof window !== 'undefined') {
  fetch(CAR_API_URL)
    .then((response) => {
      if (!response.ok) throw new Error(`Cars API error: ${response.status}`)
      return response.json()
    })
    .then((remoteCars) => {
      if (!Array.isArray(remoteCars) || remoteCars.length === 0) return
      const normalizedCars = remoteCars.map((car) => ({
        ...car,
        name: car.title,
        price: `${new Intl.NumberFormat('es-ES').format(car.priceXaf)} XAF`,
        location: car.city,
        image: car.imageUrl,
        images: [car.imageUrl],
        mileage: car.mileageKm,
        meta: `${car.year} · ${new Intl.NumberFormat('es-ES').format(car.mileageKm)} km`,
      }))
      cars.splice(0, cars.length, ...normalizedCars)
      window.dispatchEvent(new Event('cars-api-updated'))
    })
    .catch(() => {
      // Keep the local catalog as a visual fallback while the API is offline.
    })
}

const homes = [
  { slug: 'apartamento-malabo-ii', title: 'Apartamento moderno en Malabo II', city: 'Malabo', meta: '3 habitaciones · Amueblado · Malabo', price: '850.000 XAF/mes', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=85', tag: 'Inmobiliaria verificada' },
  { slug: 'casa-familiar-bata', title: 'Casa familiar en Bata', city: 'Bata', meta: '4 habitaciones · Garaje · Bata', price: '1.200.000 XAF/mes', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85', tag: 'Muy solicitada' },
  { slug: 'villa-jardin-sipopo', title: 'Villa con jardín en Sipopo', city: 'Malabo', meta: '5 habitaciones · Piscina · Malabo', price: '2.500.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85', tag: 'Exclusiva' },
]

const PROPERTY_API_URL = 'http://localhost:8080/api/properties'
if (typeof window !== 'undefined') {
  fetch(PROPERTY_API_URL)
    .then((response) => {
      if (!response.ok) throw new Error(`Properties API error: ${response.status}`)
      return response.json()
    })
    .then((remoteProperties) => {
      if (!Array.isArray(remoteProperties) || remoteProperties.length === 0) return
      const normalizedProperties = remoteProperties.map((property) => ({
        ...property,
        name: property.title,
        price: `${new Intl.NumberFormat('es-ES').format(property.priceXaf)} XAF/mes`,
        location: property.city,
        image: property.imageUrl,
        images: [property.imageUrl],
        meta: `${property.rooms} habitaciones · ${property.extra} · ${property.city}`,
      }))
      homes.splice(0, homes.length, ...normalizedProperties)
      window.dispatchEvent(new Event('properties-api-updated'))
    })
    .catch(() => {
      // Keep the local catalog as a visual fallback while the API is offline.
    })
}

cars.push(
  { slug: 'hyundai-tucson', title: 'Hyundai Tucson', city: 'Malabo', meta: '2022 · 28.500 km · Venta local', price: '14.800.000 XAF', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=85', tag: 'Verificado' },
  { slug: 'kia-sportage', title: 'Kia Sportage', city: 'Bata', meta: '2021 · 41.200 km · Importación desde Europa', price: '13.900.000 XAF', image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=85', tag: 'Importación' },
  { slug: 'ford-ranger', title: 'Ford Ranger Wildtrak', city: 'Malabo', meta: '2023 · 18.600 km · Pickup 4x4', price: '25.400.000 XAF', image: 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=900&q=85', tag: 'Como nuevo' },
  { slug: 'toyota-hilux', title: 'Toyota Hilux', city: 'Bata', meta: '2020 · 65.000 km · Servicio al día', price: '17.200.000 XAF', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85', tag: 'Recomendado' },
  { slug: 'range-rover-evoque', title: 'Range Rover Evoque', city: 'Malabo', meta: '2022 · 22.100 km · Premium', price: '28.900.000 XAF', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=85', tag: 'Premium' },
  { slug: 'audi-q5', title: 'Audi Q5', city: 'Bata', meta: '2021 · 36.700 km · Garantía incluida', price: '24.600.000 XAF', image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=900&q=85', tag: 'Garantía' },
  { slug: 'lexus-rx', title: 'Lexus RX 350', city: 'Malabo', meta: '2020 · 52.300 km · Concesionario asociado', price: '21.750.000 XAF', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=85', tag: 'Verificado' },
)

homes.push(
  { slug: 'apartamento-bata-centro', title: 'Apartamento en Bata Centro', city: 'Bata', meta: '2 habitaciones · Ascensor · Bata', price: '650.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=85', tag: 'Disponible' },
  { slug: 'casa-malabo-sampaka', title: 'Casa independiente en Sampaka', city: 'Malabo', meta: '4 habitaciones · Patio · Malabo', price: '1.450.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85', tag: 'Verificada' },
  { slug: 'villa-bata-rio-campo', title: 'Villa familiar en Bata', city: 'Bata', meta: '5 habitaciones · Jardín · Bata', price: '2.100.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85', tag: 'Exclusiva' },
  { slug: 'local-comercial-malabo', title: 'Local comercial en Malabo', city: 'Malabo', meta: '180 m² · Zona comercial · Malabo', price: '3.200.000 XAF/mes', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85', tag: 'Oportunidad' },
  { slug: 'apartamento-sipopo', title: 'Apartamento premium en Sipopo', city: 'Malabo', meta: '3 habitaciones · Terraza · Sipopo', price: '1.700.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85', tag: 'Premium' },
  { slug: 'casa-mongomo', title: 'Casa moderna en Mongomo', city: 'Bata', meta: '4 habitaciones · Garaje · Mongomo', price: '1.350.000 XAF/mes', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85', tag: 'Nueva' },
  { slug: 'villa-malabo-paraiso', title: 'Villa Paraíso en Malabo', city: 'Malabo', meta: '6 habitaciones · Piscina · Malabo', price: '3.100.000 XAF/mes', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85', tag: 'Exclusiva' },
)

const portalTheme = createTheme({ palette: { primary: { main: '#294c40' }, secondary: { main: '#ff765c' } }, typography: { fontFamily: 'DM Sans, Arial, sans-serif' }, shape: { borderRadius: 14 } })

function PortalFooter() {
  return <footer className="portal-footer"><div className="portal-footer-top"><div className="portal-footer-brand"><Link to="/" className="footer-logo"><span className="brand-mark">s</span><strong>Portal Sila y Liam</strong></Link><p>El portal que conecta Guinea Ecuatorial con oportunidades locales e internacionales.</p><div className="footer-socials"><span>f</span><span>𝕏</span><span>◎</span><span>▶</span><span>in</span></div></div><div className="portal-footer-column"><h3>Sobre Portal Sila y Liam</h3><Link to="/">Quiénes somos</Link><Link to="/">La mejor oferta local</Link><Link to="/">Ayuda</Link><Link to="/">Trabaja con nosotros</Link><Link to="/">Mapa del portal</Link></div><div className="portal-footer-column"><h3>Encuentra coches</h3><Link to="/coches">Coches de ocasión</Link><Link to="/coches">Coches de importación</Link><Link to="/coches">Coches verificados</Link><Link to="/coches">Concesionarios</Link><Link to="/coches">Financiación</Link></div><div className="portal-footer-column"><h3>Encuentra vivienda</h3><Link to="/inmobiliarias">Casas y apartamentos</Link><Link to="/inmobiliarias">Alquiler en Malabo</Link><Link to="/inmobiliarias">Viviendas en Bata</Link><Link to="/inmobiliarias">Inmobiliarias verificadas</Link><Link to="/inmobiliarias">Guía para alquilar</Link></div><div className="portal-footer-column"><h3>Para profesionales</h3><Link to="/publicar">Publica tu coche</Link><Link to="/publicar">Publica una propiedad</Link><Link to="/publicar">Gana visibilidad</Link><Link to="/acceso">Accede a tu cuenta</Link><Link to="/">Contacta con nosotros</Link></div><div className="portal-footer-column"><h3>Guías y ayuda</h3><Link to="/">Consejos para comprar</Link><Link to="/">Importar un coche</Link><Link to="/">Seguridad y confianza</Link><Link to="/">Preguntas frecuentes</Link><Link to="/">Contacto</Link></div></div><div className="portal-footer-bottom"><span>Portal Sila y Liam · Guinea Ecuatorial</span><span>© 2026 portalsilayliam.com</span><div><Link to="/">Condiciones de uso</Link><Link to="/">Política de privacidad</Link><Link to="/">Cookies</Link></div></div></footer>
}

function ShowcaseHeader() {
  const savedCount = useSavedCount()
  return <div className="showcase-header"><Link to="/" className="showcase-logo"><span>PORTAL</span><b>SILA</b></Link><nav><Link to="/coches">Coches</Link><Link to="/inmobiliarias">Viviendas</Link><Link to="/publicar">Publica</Link><Link to="/">Guías</Link></nav><div className="showcase-header-actions"><IconButton aria-label="Guardados" component={Link} to="/guardados"><Badge badgeContent={savedCount} color="secondary"><FavoriteBorder /></Badge></IconButton><IconButton aria-label="Mi cuenta" component={Link} to="/acceso"><Person /></IconButton><Link to="/coches" className="showcase-order-button">Explorar</Link></div></div>
}

function LegacyLayout({ children }) {
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand" aria-label="Portal Sila y Liam"><span className="brand-mark">s</span></Link>
      <div className="header-search"><SearchBar compact placeholder="Buscar en Portal Sila y Liam..." /></div>
      <Link to="/guardados" className="cart-button" aria-label="Carrito"><span>🛒</span><i>0</i></Link>
    </header>
    <main>{children}</main><MobileNav />
    <PortalFooter />
  </div>
}

function LegacyMobileNav() {
  return <nav className="mobile-nav" aria-label="Navegación principal"><NavLink to="/coches"><span>🚗</span><small>Coches</small></NavLink><NavLink to="/inmobiliarias"><span>⌂</span><small>Casas</small></NavLink></nav>
}

function MobileCategoryNav() {
  return <div className="mobile-category-nav"><Link to="/coches"><span>🚗</span><small>Coches</small></Link><Link to="/inmobiliarias"><span>⌂</span><small>Casas</small></Link></div>
}

function SearchBar({ placeholder = '¿Qué estás buscando?', compact = false }) {
  const navigate = useNavigate()
  return <div className={compact ? 'search-bar compact-search' : 'search-bar'}><span className="search-icon">⌕</span><input aria-label="Buscar" placeholder={placeholder} />{!compact && <><span className="search-location">⌖ Malabo <span className="caret">⌄</span></span><button onClick={() => navigate('/inmobiliarias')} className="search-submit">Buscar</button></>}</div>
}

function Card({ item, kind }) {
  const navigate = useNavigate()
  const to = kind === 'cars' ? `/coches/${item.slug}` : kind === 'homes' ? `/inmobiliarias/${item.slug}` : '/inmobiliarias'
  const saveKind = kind === 'cars' ? 'car' : 'home'
  return <Link to={to} className="listing-card"><div className="card-image"><img src={item.image} alt={item.title} /><span className="card-tag">{item.tag}</span><button className="heart" aria-label={`Guardar ${saveKind === 'car' ? 'coche' : 'vivienda'}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); requestSave(saveKind, item.slug, navigate) }}>♡</button></div><div className="card-body"><h3>{item.title}</h3><p>{item.meta}</p><div className="card-price">{item.price}</div></div></Link>
}

function MuiListingCard({ item, kind }) {
  const to = kind === 'cars' ? `/coches/${item.slug}` : `/inmobiliarias/${item.slug}`
  return <MuiCard className="mui-listing-card" elevation={0} component={Link} to={to}>
    <CardActionArea>
      <CardMedia component="img" image={item.image} alt={item.title} className="mui-card-media" />
      <CardContent className="mui-card-content">
        <div className="mui-card-topline"><Chip size="small" label={item.tag} color="primary" variant="outlined" /><IconButton size="small" aria-label="Guardar anuncio"><FavoriteBorder fontSize="small" /></IconButton></div>
        <h3>{item.title}</h3><p>{item.meta}</p><strong>{item.price}</strong>
      </CardContent>
    </CardActionArea>
  </MuiCard>
}

function SectionHeader({ eyebrow, title, action, to }) { return <div className="section-header"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><Link to={to} className="arrow-link">{action} <span>↗</span></Link></div> }

function Home() {
  return <>
    <section className="hero"><div className="hero-copy"><span className="eyebrow light">TODO GUINEA ECUATORIAL, MÁS CERCA</span><h1>Conecta con lo mejor de<br /><em>tu país.</em></h1><p>Encuentra una vivienda de confianza o tu próximo coche en Guinea Ecuatorial.</p><MobileCategoryNav /><SearchBar /></div><div className="hero-orbit orbit-one">✦</div><div className="hero-orbit orbit-two">⌁</div><div className="hero-note"><span>100% local</span><small>con visión internacional</small></div></section>
    <section className="category-wrap"><div className="section-header"><div><span className="eyebrow">EXPLORA EL PORTAL</span><h2>Todo lo que necesitas, en un solo lugar</h2></div></div><div className="category-grid"><Link to="/inmobiliarias" className="category-card category-homes"><span className="category-number">01</span><div><span className="category-icon">⌂</span><h3>Inmobiliarias</h3><p>Conecta con agencias verificadas y de confianza.</p></div><span className="category-arrow">↗</span></Link><Link to="/coches" className="category-card category-cars"><span className="category-number">02</span><div><span className="category-icon">↗</span><h3>Coches</h3><p>Importación desde el extranjero y venta local.</p></div><span className="category-arrow">↗</span></Link></div></section>
    <section className="content-section"><SectionHeader eyebrow="CONFIANZA PARA ENCONTRAR" title="Viviendas con agencias de confianza" action="Ver inmobiliarias" to="/inmobiliarias" /><div className="listing-grid">{homes.map((item) => <Card key={item.title} item={item} kind="homes" />)}</div></section>
    <section className="content-section tinted"><SectionHeader eyebrow="MUÉVETE SIN LÍMITES" title="Coches para cada camino" action="Explorar coches" to="/coches" /><div className="listing-grid">{cars.map((item) => <Card key={item.title} item={item} kind="cars" />)}</div></section>
  </>
}

function HomeShowcase() {
  const slides = [
    ...cars.slice(0, 3).map((item) => ({ ...item, type: 'Coche', eyebrow: 'COCHES VERIFICADOS', detail: 'Compra local e importación seleccionada' })),
    ...homes.slice(0, 3).map((item) => ({ ...item, type: 'Vivienda', eyebrow: 'VIVIENDAS VERIFICADAS', detail: 'Alquiler y compra con agencias de confianza' })),
  ]
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = slides[activeSlide]
  const detailPath = slide.type === 'Coche' ? `/coches/${slide.slug}` : `/inmobiliarias/${slide.slug}`
  const moveSlide = (direction) => setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  return <div className="showcase-page">
    <section className="showcase-hero">
      <div className="showcase-hero-topline"><span>GUINEA ECUATORIAL</span><span>{slide.eyebrow}</span></div>
      <div className="showcase-hero-copy"><span className="showcase-kicker">{slide.type} · {slide.city}</span> <div> <h1>{slide.title}</h1> </div> <div className="showcase-meta"><span>{slide.detail}</span><span>{slide.tag}</span></div></div>
      <div className="showcase-description"><p>Encuentra oportunidades reales y verificadas en un solo portal, con acompañamiento local.</p><Link to={detailPath}>Ver anuncio <span>↗</span></Link></div>
      <div className="showcase-visual"><img src={slide.image} alt={slide.title} /></div>
      <div className="showcase-price"><small>{slide.type === 'Coche' ? 'Precio desde' : 'Disponible desde'}</small><strong>{slide.price}</strong><Link to={detailPath} className="showcase-primary">Explorar anuncio</Link></div>
      <div className="showcase-controls"><button onClick={() => moveSlide(-1)} aria-label="Anterior">←</button><span>0{activeSlide + 1} <i>/ 0{slides.length}</i></span><button onClick={() => moveSlide(1)} aria-label="Siguiente">→</button></div>
      <div className="showcase-stats"><div><small>Categoría</small><b>{slide.type}</b></div><div><small>Ubicación</small><b>{slide.city}</b></div><div><small>Estado</small><b>Verificado</b></div><div><small>Portal</small><b>Sila y Liam</b></div></div>
    </section>
    <section className="showcase-quick-links"><Link to="/coches" className="showcase-quick-car" style={{ backgroundImage: `url(${cars[0].image})` }}><span className="showcase-quick-icon"><DirectionsCar /></span><span><small>Explora</small><b>Coches seleccionados</b></span><span>↗</span></Link><Link to="/inmobiliarias" className="showcase-quick-home" style={{ backgroundImage: `url(${homes[0].image})` }}><span className="showcase-quick-icon"><HomeIcon /></span><span><small>Encuentra</small><b>Viviendas verificadas</b></span><span>↗</span></Link></section>
    <section className="showcase-listing-section"><SectionHeader eyebrow="VIVIENDAS VERIFICADAS" title="Encuentra tu próximo hogar" action="Ver todas las viviendas" to="/inmobiliarias" /><div className="listing-grid">{homes.map((item) => <Card key={item.slug} item={item} kind="homes" />)}</div></section>
    <section className="showcase-listing-section showcase-listing-cars"><SectionHeader eyebrow="COCHES SELECCIONADOS" title="Muévete por Guinea Ecuatorial" action="Explorar todos los coches" to="/coches" /><div className="listing-grid">{cars.map((item) => <Card key={item.slug} item={item} kind="cars" />)}</div></section>
  </div>
}

function BackToLink({ to, label }) {
  return <Link className="back-link icon-only-back" to={to} aria-label={label}><FontAwesomeIcon icon={faArrowLeft} /></Link>
}

function CarDetail() {
  const { carId } = useParams()
  const car = cars.find((item) => item.slug === carId) || cars[0]
  const gallery = [car.image, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85']
  const [activeImage, setActiveImage] = useState(0)
  const [authOpen, setAuthOpen] = useState(false)
  const changeImage = (direction) => setActiveImage((current) => (current + direction + gallery.length) % gallery.length)
  return <section className="car-detail"><BackToLink to="/coches" label="Volver a coches" /><div className="car-detail-grid"><div className="car-detail-gallery"><div className="car-detail-media"><img src={gallery[activeImage]} alt={`${car.title} · imagen ${activeImage + 1}`} /><span className="detail-tag">{car.tag}</span><button className="gallery-arrow gallery-prev" onClick={() => changeImage(-1)} aria-label="Imagen anterior">‹</button><button className="gallery-arrow gallery-next" onClick={() => changeImage(1)} aria-label="Imagen siguiente">›</button><div className="gallery-counter">{activeImage + 1} / {gallery.length}</div></div><div className="gallery-thumbs">{gallery.map((image, index) => <button key={image} className={index === activeImage ? 'thumb active' : 'thumb'} onClick={() => setActiveImage(index)} aria-label={`Ver imagen ${index + 1}`}><img src={image} alt="" /></button>)}</div></div><div className="car-detail-info"><span className="eyebrow">VEHÍCULO VERIFICADO · {car.city.toUpperCase()}</span><h1>{car.title}</h1><p className="detail-price">{car.price}</p><p className="detail-description">Vehículo seleccionado por nuestros concesionarios asociados. Solicita más información, disponibilidad y opciones de importación o entrega local.</p><div className="spec-grid"><div><strong>2022</strong><small>Año</small></div><div><strong>32.400 km</strong><small>Kilometraje</small></div><div><strong>Automático</strong><small>Cambio</small></div><div><strong>Diésel</strong><small>Combustible</small></div></div><div className="seller-card"><div className="seller-avatar">SL</div><div><strong>Concesionario verificado</strong><small>Portal Sila y Liam · {car.city}</small></div><span className="verified">✓</span></div><div className="detail-actions"><button className="primary-action">Contactar vendedor</button><button className="secondary-action" onClick={() => setAuthOpen(true)}>♡ Guardar</button></div></div></div><AuthModal open={authOpen} onClose={() => setAuthOpen(false)} /></section>
}

function CarDetailReference({ carId }) {
  const car = cars.find((item) => item.slug === carId) || cars[0]
  const gallery = [car.image, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=85']
  const [activeImage, setActiveImage] = useState(0)
  const [authOpen, setAuthOpen] = useState(false)
  const openSaveAuth = () => { savePendingAnnouncement('car', car.slug); setAuthOpen(true) }
  return <section className="car-detail-reference">
    <nav className="vehicle-detail-nav"><BackToLink to="/coches" label="Volver a coches" /><div className="vehicle-tabs"><a href="#precio" className="active">Precio</a><a href="#caracteristicas">Características</a><a href="#descripcion">Descripción</a><a href="#confianza">Compra con confianza</a><a href="#ventajas">Ventajas</a><a href="#vendedor">Vendedor</a></div><div className="vehicle-nav-actions"><IconButton size="small" aria-label="Eliminar"><Delete /></IconButton><IconButton size="small" aria-label="Compartir"><Share /></IconButton><IconButton size="small" aria-label="Avisarme"><NotificationsNone /></IconButton><IconButton size="small" aria-label="Guardar" onClick={openSaveAuth}><FavoriteBorder /></IconButton></div></nav>
    <div className="vehicle-detail-layout"><main className="vehicle-detail-main">
      <div className="vehicle-gallery-mosaic"><button className="vehicle-gallery-main" onClick={() => setActiveImage(0)}><img src={gallery[0]} alt={car.title} /><span><span className="gallery-image-icon">▧</span> Galería ({gallery.length})</span></button><div className="vehicle-gallery-side">{gallery.slice(1, 5).map((image, index) => <button key={image} onClick={() => setActiveImage(index + 1)} className={activeImage === index + 1 ? 'active' : ''}><img src={image} alt={`${car.title} ${index + 2}`} /></button>)}</div></div>
      <div id="precio" className="vehicle-price-block"><span className="vehicle-status">Vehículo de ocasión · Publicado hoy · Verificado</span><h1>{car.title}</h1><span className="vehicle-price-label">Contado</span><strong>{car.price}</strong><button className="price-alert"><NotificationsNone fontSize="small" /> Avísame si baja de precio</button></div>
      <section id="caracteristicas" className="vehicle-section"><h2>Características</h2><div className="vehicle-specs"><div><DirectionsCar /><small>Kilómetros</small><b>32.400 km</b></div><div><CalendarMonth /><small>Año de fabricación</small><b>2022</b></div><div><span className="spec-symbol">◉</span><small>Combustible</small><b>Diésel</b></div><div><LocationOn /><small>Provincia</small><b>{car.city}</b></div><div><span className="spec-symbol">⚙</span><small>Cambio</small><b>Automático</b></div><div><span className="spec-symbol">◈</span><small>Potencia</small><b>261 cv</b></div><div><span className="spec-symbol">▣</span><small>Cilindrada</small><b>2.993 cc</b></div><div><DirectionsCar /><small>Carrocería</small><b>SUV</b></div><div><span className="spec-symbol">▥</span><small>Puertas</small><b>5</b></div></div></section>
      <section id="descripcion" className="vehicle-section vehicle-description"><h2>Descripción del anuncio</h2><p><strong>{car.title} – 2022 – 32.400 km – Impecable</strong></p><p>Vehículo seleccionado por nuestros concesionarios asociados y revisado para ofrecer una compra segura. Solicita más información, disponibilidad y opciones de importación o entrega local en Guinea Ecuatorial.</p><button>Mostrar más <ExpandMore fontSize="small" /></button></section>
      <section id="confianza" className="vehicle-ai-card"><span>✦ Soy Sila, tu asistente del portal</span><h2>¿Qué quieres saber sobre este vehículo?</h2><div><button>Resume los puntos clave</button><button>¿Cómo está de precio?</button><button>¿Es un motor fiable?</button></div></section>
      <section id="ventajas" className="vehicle-section vehicle-report"><h2>Compra con confianza</h2><p>Concesionarios verificados, información clara y acompañamiento para importar o comprar tu coche en Guinea Ecuatorial.</p></section>
    </main><aside id="vendedor" className="vehicle-seller-card"><h2>Contacta con el vendedor</h2><div className="seller-profile"><div className="seller-letter">S</div><div><strong>Concesionario verificado</strong><small>Portal Sila y Liam · {car.city}</small></div></div><button className="seller-message">Enviar mensaje</button><button className="seller-save" onClick={openSaveAuth}><FavoriteBorder fontSize="small" /> Guardar coche</button></aside></div><AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onCreateAccount={() => navigate('/registro')} />
  </section>
}

function CarDetailGalleryReference({ carId }) {
  const car = cars.find((item) => item.slug === carId) || cars[0]
  const navigate = useNavigate()
  const gallery = [car.image, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=85']
  const [activeImage, setActiveImage] = useState(0)
  const [authOpen, setAuthOpen] = useState(false)
  return <section className="car-detail-reference">
    <nav className="vehicle-detail-nav"><BackToLink to="/coches" label="Volver a coches" /><div className="vehicle-tabs"><a href="#precio" className="active">Precio</a><a href="#caracteristicas">Características</a><a href="#descripcion">Descripción</a><a href="#confianza">Compra con confianza</a><a href="#ventajas">Ventajas</a><a href="#vendedor">Vendedor</a></div><div className="vehicle-nav-actions"><IconButton size="small" aria-label="Eliminar"><Delete /></IconButton><IconButton size="small" aria-label="Compartir"><Share /></IconButton><IconButton size="small" aria-label="Avisarme"><NotificationsNone /></IconButton><IconButton size="small" aria-label="Guardar" onClick={() => setAuthOpen(true)}><FavoriteBorder /></IconButton></div></nav>
    <div className="vehicle-detail-layout"><main className="vehicle-detail-main">
      <div className="vehicle-gallery-mosaic"><button className="vehicle-gallery-main" onClick={() => setActiveImage(0)}><img src={gallery[activeImage]} alt={`${car.title} · imagen ${activeImage + 1}`} /><span><span className="gallery-image-icon">▧</span> Galería ({gallery.length})</span></button><div className="vehicle-gallery-side">{gallery.slice(1).map((image, index) => <button key={image} onClick={() => setActiveImage(index + 1)} className={activeImage === index + 1 ? 'active' : ''}><img src={image} alt={`${car.title} ${index + 2}`} /></button>)}</div></div>
      <div id="precio" className="vehicle-price-block"><span className="vehicle-status">Vehículo de ocasión · Publicado hoy · Verificado</span><h1>{car.title}</h1><span className="vehicle-price-label">Contado</span><strong>{car.price}</strong><button className="price-alert"><NotificationsNone fontSize="small" /> Avísame si baja de precio</button></div>
      <section id="caracteristicas" className="vehicle-section"><h2>Características</h2><div className="vehicle-specs"><div><DirectionsCar /><small>Kilómetros</small><b>32.400 km</b></div><div><CalendarMonth /><small>Año de fabricación</small><b>2022</b></div><div><span className="spec-symbol">◉</span><small>Combustible</small><b>Diésel</b></div><div><LocationOn /><small>Provincia</small><b>{car.city}</b></div><div><span className="spec-symbol">⚙</span><small>Cambio</small><b>Automático</b></div><div><span className="spec-symbol">◈</span><small>Potencia</small><b>261 cv</b></div><div><span className="spec-symbol">▣</span><small>Cilindrada</small><b>2.993 cc</b></div><div><DirectionsCar /><small>Carrocería</small><b>SUV</b></div><div><span className="spec-symbol">◆</span><small>Puertas</small><b>5</b></div></div></section>
      <section id="descripcion" className="vehicle-section vehicle-description"><h2>Descripción del anuncio</h2><p><strong>{car.title} – 2022 – 32.400 km – Impecable</strong></p><p>Vehículo seleccionado por nuestros concesionarios asociados y revisado para ofrecer una compra segura. Solicita más información, disponibilidad y opciones de importación o entrega local en Guinea Ecuatorial.</p><button>Mostrar más <ExpandMore fontSize="small" /></button></section>
      <section id="confianza" className="vehicle-ai-card"><span>✦ Soy Sila, tu asistente del portal</span><h2>¿Qué quieres saber sobre este vehículo?</h2><div><button>Resume los puntos clave</button><button>¿Cómo está de precio?</button><button>¿Es un motor fiable?</button></div></section>
      <section id="ventajas" className="vehicle-section vehicle-report"><h2>Compra con confianza</h2><p>Concesionarios verificados, información clara y acompañamiento para importar o comprar tu coche en Guinea Ecuatorial.</p></section>
    </main><aside id="vendedor" className="vehicle-seller-card"><h2>Contacta con el vendedor</h2><div className="seller-profile"><div className="seller-letter">S</div><div><strong>Concesionario verificado</strong><small>Portal Sila y Liam · {car.city}</small></div></div><button className="seller-message">Enviar mensaje</button><button className="seller-save" onClick={() => setAuthOpen(true)}><FavoriteBorder fontSize="small" /> Guardar coche</button></aside></div><AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
  </section>
}

function AuthModal({ open, onClose, onCreateAccount }) {
  if (!open) return null
  return <div className="auth-modal-backdrop" role="presentation" onClick={onClose}><div className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={(event) => event.stopPropagation()}><button className="auth-close" onClick={onClose} aria-label="Cerrar">×</button><span className="auth-heart">♡</span><span className="eyebrow">GUARDA TUS FAVORITOS</span><h2 id="auth-title">Regístrate para guardar este coche</h2><p>Crea tu cuenta para guardar anuncios, comparar opciones y recibir avisos de nuevos vehículos.</p><button className="google-button"><span className="google-g">G</span> Continuar con Google</button><div className="auth-divider"><span>o continúa con correo</span></div><label className="auth-label">Correo electrónico<input type="email" placeholder="tu@email.com" /></label><button className="primary-action auth-submit" onClick={onCreateAccount}>Crear cuenta</button><small className="auth-legal">Al continuar aceptas los términos y la política de privacidad de Portal Sila y Liam.</small></div></div>
}

function PropertyDetail() {
  const { propertyId } = useParams()
  const property = homes.find((item) => item.slug === propertyId) || homes[0]
  const gallery = [property.image, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85']
  const [activeImage, setActiveImage] = useState(0)
  const changeImage = (direction) => setActiveImage((current) => (current + direction + gallery.length) % gallery.length)
  return <section className="car-detail property-detail"><BackToLink to="/inmobiliarias" label="Volver a inmobiliarias" /><div className="car-detail-grid"><div className="car-detail-gallery"><div className="car-detail-media"><img src={gallery[activeImage]} alt={`${property.title} · imagen ${activeImage + 1}`} /><span className="detail-tag">{property.tag}</span><button className="gallery-arrow gallery-prev" onClick={() => changeImage(-1)} aria-label="Imagen anterior">‹</button><button className="gallery-arrow gallery-next" onClick={() => changeImage(1)} aria-label="Imagen siguiente">›</button><div className="gallery-counter">{activeImage + 1} / {gallery.length}</div></div><div className="gallery-thumbs">{gallery.map((image, index) => <button key={image} className={index === activeImage ? 'thumb active' : 'thumb'} onClick={() => setActiveImage(index)} aria-label={`Ver imagen ${index + 1}`}><img src={image} alt="" /></button>)}</div></div><div className="car-detail-info"><span className="eyebrow">PROPIEDAD VERIFICADA · {property.city.toUpperCase()}</span><h1>{property.title}</h1><p className="detail-price">{property.price}</p><p className="detail-description">Propiedad publicada por una inmobiliaria asociada y verificada. Solicita disponibilidad, condiciones de alquiler y una visita en la ciudad de {property.city}.</p><div className="spec-grid"><div><strong>{property.city}</strong><small>Ubicación</small></div><div><strong>{property.title.includes('Apartamento') ? '3' : property.title.includes('Villa') ? '5' : '4'}</strong><small>Habitaciones</small></div><div><strong>{property.title.includes('Villa') ? 'Piscina' : 'Garaje'}</strong><small>Extra</small></div><div><strong>Amueblada</strong><small>Condición</small></div></div><div className="seller-card"><div className="seller-avatar">SL</div><div><strong>Inmobiliaria verificada</strong><small>Portal Sila y Liam · {property.city}</small></div><span className="verified">✓</span></div><div className="detail-actions"><button className="primary-action">Contactar agencia</button><button className="secondary-action">♡ Guardar</button></div></div></div></section>
}

function PublishPage() {
  return <section className="portal-page"><div className="portal-intro"><span className="eyebrow">CRECE CON EL PORTAL</span><h1>¿Qué quieres publicar?</h1><p>Elige una categoría y llega a clientes de Guinea Ecuatorial y del extranjero.</p></div><div className="publish-grid"><Link to="/publicar/inmobiliaria" className="publish-card publish-home"><span className="publish-icon">⌂</span><h2>Una propiedad</h2><p>Publica casas, apartamentos, terrenos o locales.</p><span className="publish-arrow">↗</span></Link><Link to="/publicar/coche" className="publish-card publish-car"><span className="publish-icon">🚗</span><h2>Un coche</h2><p>Ofrece vehículos de venta local o importación.</p><span className="publish-arrow">↗</span></Link></div></section>
}

const SESSION_STORAGE_KEY = 'portal-sila-session'
const PENDING_SAVE_STORAGE_KEY = 'portal-sila-pending-save'

function getPortalSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY) || 'null') } catch { return null }
}

function savePendingAnnouncement(kind, slug) { localStorage.setItem(PENDING_SAVE_STORAGE_KEY, JSON.stringify({ kind, slug })) }

function consumePendingAnnouncement() {
  const pending = localStorage.getItem(PENDING_SAVE_STORAGE_KEY)
  localStorage.removeItem(PENDING_SAVE_STORAGE_KEY)
  return pending ? JSON.parse(pending) : null
}

function storeSavedAnnouncement(kind, slug) {
  const key = kind === 'car' ? 'portal-sila-saved-cars' : 'portal-sila-saved-homes'
  const saved = JSON.parse(localStorage.getItem(key) || '[]')
  if (!saved.includes(slug)) localStorage.setItem(key, JSON.stringify([...saved, slug]))
  window.dispatchEvent(new Event('portal-saved-updated'))
}

function readSavedAnnouncements() {
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
  }
  return { cars: read('portal-sila-saved-cars'), homes: read('portal-sila-saved-homes') }
}

function useSavedCount() {
  const [count, setCount] = useState(() => {
    const saved = readSavedAnnouncements()
    return saved.cars.length + saved.homes.length
  })
  useEffect(() => {
    const refresh = () => {
      const saved = readSavedAnnouncements()
      setCount(saved.cars.length + saved.homes.length)
    }
    window.addEventListener('portal-saved-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => { window.removeEventListener('portal-saved-updated', refresh); window.removeEventListener('storage', refresh) }
  }, [])
  return count
}

function requestSave(kind, slug, navigate) {
  if (!getPortalSession()) { savePendingAnnouncement(kind, slug); navigate('/acceso'); return false }
  storeSavedAnnouncement(kind, slug)
  return true
}

function AccessPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [activePanel, setActivePanel] = useState('')
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submitLogin = async (event) => {
    event.preventDefault(); setError(''); setSaving(true)
    try {
const response = await fetch('http://localhost:8080/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo iniciar sesión.')
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(result))
      const pending = consumePendingAnnouncement()
      if (pending) storeSavedAnnouncement(pending.kind, pending.slug)
      navigate(pending ? (pending.kind === 'car' ? `/coches/${pending.slug}` : `/inmobiliarias/${pending.slug}`) : '/')
    } catch (loginError) { setError(loginError.message) } finally { setSaving(false) }
  }
  return <section className="access-page"><form className="access-card" onSubmit={submitLogin}><span className="brand-mark">s</span><span className="eyebrow">PORTAL SILA Y LIAM</span><h1>Bienvenido de nuevo</h1><p>Inicia sesión para guardar coches y viviendas.</p><label>Correo electrónico<input type="email" name="email" value={form.email} onChange={updateField} placeholder="tu@email.com" required /></label><label>Contraseña<input type="password" name="password" value={form.password} onChange={updateField} placeholder="••••••••" required /></label>{error && <small style={{ color: '#b42318' }}>{error}</small>}<button className="primary-action" type="submit" disabled={saving}>{saving ? 'Entrando…' : 'Iniciar sesión'}</button><small>¿Aún no tienes cuenta? <Link to="/registro">Regístrate aquí</Link></small></form></section>
}

function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '', phone: '', dni: '', email: '', password: '', repeatPassword: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const submitRegistration = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    if (form.password !== form.repeatPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }
    setSaving(true)
    try {
      const response = await fetch('http://localhost:8080/api/users/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo completar el registro.')
      setMessage(result.message || 'Registro completado correctamente.')
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(result))
      const pending = consumePendingAnnouncement()
      if (pending) storeSavedAnnouncement(pending.kind, pending.slug)
      setTimeout(() => navigate(pending ? (pending.kind === 'car' ? `/coches/${pending.slug}` : `/inmobiliarias/${pending.slug}`) : '/'), 500)
    } catch (registrationError) {
      setError(registrationError instanceof TypeError ? 'No se puede conectar con el servidor. Inicia el backend Spring Boot en http://localhost:8080 y vuelve a intentarlo.' : registrationError.message)
    } finally {
      setSaving(false)
    }
  }

  return <section className="access-page"><form className="access-card" onSubmit={submitRegistration}><span className="brand-mark">s</span><span className="eyebrow">PORTAL SILA Y LIAM</span><h1>Crear cuenta</h1><p>Regístrate para gestionar tus anuncios y contactos.</p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px 14px' }}><label>Nombre<input name="firstName" value={form.firstName} onChange={updateField} required /></label><label>Apellido<input name="lastName" value={form.lastName} onChange={updateField} required /></label><label>Nombre de usuario<input name="username" value={form.username} onChange={updateField} minLength="3" required /></label><label>Teléfono<input name="phone" value={form.phone} onChange={updateField} required /></label><label>DNI<input name="dni" value={form.dni} onChange={updateField} required /></label><label>Correo electrónico<input type="email" name="email" value={form.email} onChange={updateField} required /></label><label>Contraseña<input type="password" name="password" value={form.password} onChange={updateField} minLength="8" required /></label><label>Repetir contraseña<input type="password" name="repeatPassword" value={form.repeatPassword} onChange={updateField} minLength="8" required /></label></div>{error && <small style={{ color: '#b42318' }}>{error}</small>}{message && <small style={{ color: '#216e4e' }}>{message}</small>}<button className="primary-action" type="submit" disabled={saving}>{saving ? 'Registrando…' : 'Registrar'}</button><small>¿Ya tienes cuenta? <Link to="/acceso">Inicia sesión</Link></small></form></section>
}

function SavedPage() {
  const [saved, setSaved] = useState(() => readSavedAnnouncements())
  const [orderOpen, setOrderOpen] = useState(false)
  const [orderMessage, setOrderMessage] = useState('')
  const refresh = () => setSaved(readSavedAnnouncements())
  useEffect(() => {
    window.addEventListener('portal-saved-updated', refresh)
    return () => window.removeEventListener('portal-saved-updated', refresh)
  }, [])
  const savedCars = cars.filter((car) => saved.cars.includes(car.slug))
  const savedHomes = homes.filter((home) => saved.homes.includes(home.slug))
  const total = savedCars.length + savedHomes.length
  const removeSaved = (kind, slug) => {
    const key = kind === 'car' ? 'portal-sila-saved-cars' : 'portal-sila-saved-homes'
    const current = kind === 'car' ? saved.cars : saved.homes
    localStorage.setItem(key, JSON.stringify(current.filter((item) => item !== slug)))
    window.dispatchEvent(new Event('portal-saved-updated'))
  }
  if (!total) return <section className="access-page"><div className="access-card"><span className="auth-heart">♡</span><span className="eyebrow">TUS GUARDADOS</span><h1>Aún no tienes favoritos</h1><p>Guarda coches y viviendas para volver a encontrarlos fácilmente.</p><Link to="/coches" className="primary-action">Explorar coches</Link></div></section>
  return <section className="saved-page"><div className="saved-page-header"><div><span className="eyebrow">TUS GUARDADOS</span><h1>Tu carrito de anuncios</h1><p>{total} {total === 1 ? 'anuncio guardado' : 'anuncios guardados'} para preparar tu pedido.</p></div><button className="primary-action" onClick={() => { setOrderMessage(''); setOrderOpen(true) }}>Crear pedido</button></div><div className="saved-grid">{[...savedCars.map((item) => ({ item, kind: 'car' })), ...savedHomes.map((item) => ({ item, kind: 'home' }))].map(({ item, kind }) => <article className="saved-card" key={`${kind}-${item.slug}`}><Link to={kind === 'car' ? `/coches/${item.slug}` : `/inmobiliarias/${item.slug}`}><img src={item.image} alt={item.title} /><div><span className="eyebrow">{kind === 'car' ? 'COCHE' : 'VIVIENDA'}</span><h2>{item.title}</h2><p>{item.meta}</p><strong>{item.price}</strong></div></Link><button className="saved-remove" onClick={() => removeSaved(kind, item.slug)}>Eliminar</button></article>)}</div>{orderOpen && <div className="order-modal-backdrop"><div className="order-modal"><button className="order-modal-close" onClick={() => setOrderOpen(false)}>×</button><span className="eyebrow">NUEVO PEDIDO</span><h2>Solicitar información</h2><p>Selecciona tus anuncios guardados y nos pondremos en contacto contigo.</p><label>Mensaje<textarea placeholder="Cuéntanos qué necesitas..." id="order-message" /></label><button className="primary-action" onClick={async () => { const session = getPortalSession(); if (!session) { setOrderMessage('Debes iniciar sesión para crear un pedido.'); return } const selected = [...savedCars.map((item) => ({ itemType: 'car', itemSlug: item.slug })), ...savedHomes.map((item) => ({ itemType: 'home', itemSlug: item.slug }))]; const message = document.getElementById('order-message')?.value || ''; const responses = await Promise.all(selected.map((item) => fetch('http://localhost:8080/api/orders', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...item, customerMessage: message }) }))); if (responses.every((response) => response.ok)) { setOrderMessage('Pedido creado correctamente. Te contactaremos pronto.'); setTimeout(() => setOrderOpen(false), 1200) } else setOrderMessage('No se pudo crear el pedido. Comprueba tu sesión.') }}>Enviar pedido</button>{orderMessage && <small className="order-message">{orderMessage}</small>}</div></div>}</section>
}

function CarResultCard({ car, onSave }) {
  return <MuiCard className="car-result-card" elevation={0} component={Link} to={`/coches/${car.slug}`}>
    <CardActionArea>
      <div className="car-result-image"><CardMedia component="img" image={car.image} alt={car.title} /><Chip className="car-result-tag" size="small" label={car.tag} /><span className="car-photo-count">1/12</span></div>
      <CardContent className="car-result-content">
        <div className="car-result-title-row"><h3>{car.title}</h3><div className="car-result-actions"><IconButton size="small" aria-label="Guardar coche" onClick={(event) => { event.preventDefault(); event.stopPropagation(); onSave(car.slug) }}><FavoriteBorder fontSize="small" /></IconButton><IconButton size="small" aria-label="Compartir" onClick={(event) => { event.preventDefault(); event.stopPropagation() }}><Share fontSize="small" /></IconButton><IconButton size="small" aria-label="Más opciones" onClick={(event) => { event.preventDefault(); event.stopPropagation() }}><MoreVert fontSize="small" /></IconButton></div></div>
        <div className="car-price-label">Precio de venta</div><strong className="car-result-price">{car.price}</strong><p className="car-result-finance">Financiación disponible para compradores verificados</p><p className="car-result-meta"><span>{car.meta.split(' · ')[0]}</span><span>{car.meta.split(' · ')[1] || 'Venta local'}</span><span>{car.city}</span></p>
        <label className="compare-control" onClick={(event) => event.stopPropagation()}><input type="checkbox" /> <CompareArrows fontSize="small" /> Comparar</label>
      </CardContent>
    </CardActionArea>
  </MuiCard>
}

function CarResultCardSafe({ car, onSave }) {
  const navigate = useNavigate()
  return <MuiCard className="car-result-card" elevation={0}>
    <Link className="car-result-image-link" to={`/coches/${car.slug}`}><div className="car-result-image"><CardMedia component="img" image={car.image} alt={car.title} /><Chip className="car-result-tag" size="small" label={car.tag} /><span className="car-photo-count">1/12</span></div></Link>
    <CardContent className="car-result-content">
      <div className="car-result-title-row"><h3><Link to={`/coches/${car.slug}`}>{car.title}</Link></h3><div className="car-result-actions"><IconButton size="small" aria-label="Guardar coche" onClick={() => requestSave('car', car.slug, navigate)}><FavoriteBorder fontSize="small" /></IconButton><IconButton size="small" aria-label="Compartir"><Share fontSize="small" /></IconButton><IconButton size="small" aria-label="Más opciones"><MoreVert fontSize="small" /></IconButton></div></div>
      <div className="car-price-label">Precio de venta</div><strong className="car-result-price">{car.price}</strong><p className="car-result-finance">Financiación disponible para compradores verificados</p><p className="car-result-meta"><span>{car.meta.split(' · ')[0]}</span><span>{car.meta.split(' · ')[1] || 'Venta local'}</span><span>{car.city}</span></p>
      <label className="compare-control"><input type="checkbox" /> <CompareArrows fontSize="small" /> Comparar</label>
    </CardContent>
  </MuiCard>
}

function CarsPage() {
  const [selectedCity, setSelectedCity] = useState('Todas')
  const [selectedYear, setSelectedYear] = useState('Desde 2015')
  const [savedCars, setSavedCars] = useState([])
  const [sortOrder, setSortOrder] = useState('recommended')
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState([0, 30000000])
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredCars = cars.filter((car) => {
    const matchesCity = selectedCity === 'Todas' || car.city === selectedCity
    const price = Number(car.price.replace(/[^0-9]/g, ''))
    const matchesPrice = price >= priceRange[0] && price <= priceRange[1]
    const searchableText = `${car.title} ${car.meta} ${car.city} ${car.tag}`.toLowerCase()
    return matchesCity && matchesPrice && (!normalizedSearch || searchableText.includes(normalizedSearch))
  })
  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortOrder === 'lowest') return Number(a.price.replace(/[^0-9]/g, '')) - Number(b.price.replace(/[^0-9]/g, ''))
    if (sortOrder === 'highest') return Number(b.price.replace(/[^0-9]/g, '')) - Number(a.price.replace(/[^0-9]/g, ''))
    return 0
  })
  const toggleSave = (slug) => setSavedCars((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug])
  return <section className="cars-page">
    <div className="cars-toolbar"><button className="save-search-button"><NotificationsNone fontSize="small" /> Guardar búsqueda</button><div className="active-filter-list"><Chip label={selectedYear} onDelete={() => setSelectedYear('Todos los años')} /><Chip label={selectedCity === 'Todas' ? 'Todas las ciudades' : selectedCity} onDelete={() => setSelectedCity('Todas')} /><Chip label="Venta local e importación" onDelete={() => {}} /></div><button className="clear-filters" onClick={() => { setSelectedCity('Todas'); setSelectedYear('Todos los años'); setSearchTerm('') }}>Limpiar filtros</button></div>
    <div className="cars-city-filter"><span>Filtrar por ciudad</span><div>{['Todas', 'Malabo', 'Bata'].map((city) => <button key={city} className={selectedCity === city ? 'selected' : ''} onClick={() => setSelectedCity(city)}>{city}</button>)}</div></div>
    <div className="cars-layout"><aside className="cars-filter-panel"><div className="filter-panel-title"><strong><Tune fontSize="small" /> Filtros rápidos</strong><ExpandMore fontSize="small" /></div><TextField fullWidth multiline minRows={3} value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="¿Qué coche buscas? Toyota, Mercedes..." size="small" /><button className="quick-filter-submit" onClick={() => setSearchTerm(searchTerm.trim())}>Buscar coche</button><div className="filter-note">Busca por marca, modelo o ciudad</div>{['Tipo de coche', 'Marca y modelo', 'Precio', 'Servicios online', 'Ubicación', 'Vendedores'].map((filter) => <button className="filter-group" key={filter}>{filter}<ExpandMore fontSize="small" /></button>)}<div className="filter-group filter-year"><span><CalendarMonth fontSize="small" /> Año</span><ExpandMore fontSize="small" /><button onClick={() => setSelectedYear('Desde 2015')}>{selectedYear}</button><button>Hasta <span>›</span></button></div></aside><div className="cars-results"><div className="cars-results-head"><div><span className="eyebrow">COCHES VERIFICADOS</span><h1>Coches nuevos y de ocasión</h1></div><div className="cars-location"><LocationOn fontSize="small" /> Guinea Ecuatorial</div></div><div className="cars-results-meta"><span>{filteredCars.length} coches encontrados</span><label className="cars-sort-control">Ordenar por:<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="recommended">Recomendados</option><option value="lowest">Menor precio</option><option value="highest">Mayor precio</option></select></label></div><div className="cars-grid">{sortedCars.map((car) => <CarResultCardSafe key={car.slug} car={car} onSave={toggleSave} />)}</div>{filteredCars.length === 0 && <div className="empty-state">No hay coches con esos filtros.</div>}</div></div>
  </section>
}

function CarsPageEnhanced() {
  const [, refreshCars] = useState(0)

  useEffect(() => {
    const handleCarsUpdate = () => refreshCars((value) => value + 1)
    window.addEventListener('cars-api-updated', handleCarsUpdate)
    return () => window.removeEventListener('cars-api-updated', handleCarsUpdate)
  }, [])
  const [selectedCity, setSelectedCity] = useState('Todas')
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState([0, 30000000])
  const [sortOrder, setSortOrder] = useState('recommended')
  const cityMatches = (car) => selectedCity === 'Todas' || car.city === selectedCity
  const searchMatches = (car) => !searchTerm.trim() || `${car.title} ${car.meta} ${car.city} ${car.tag}`.toLowerCase().includes(searchTerm.trim().toLowerCase())
  const priceMatches = (car) => { const price = Number(car.price.replace(/[^0-9]/g, '')); return price >= priceRange[0] && price <= priceRange[1] }
  const filteredCars = cars.filter((car) => cityMatches(car) && searchMatches(car) && priceMatches(car))
  const sortedCars = [...filteredCars].sort((a, b) => {
    const priceA = Number(a.price.replace(/[^0-9]/g, ''))
    const priceB = Number(b.price.replace(/[^0-9]/g, ''))
    return sortOrder === 'lowest' ? priceA - priceB : sortOrder === 'highest' ? priceB - priceA : 0
  })
  return <section className="cars-page">
    <div className="cars-toolbar"><button className="save-search-button"><NotificationsNone fontSize="small" /> Guardar búsqueda</button><div className="active-filter-list"><Chip label={selectedCity === 'Todas' ? 'Todas las ciudades' : selectedCity} onDelete={() => setSelectedCity('Todas')} /><Chip label="Venta local e importación" /></div><button className="clear-filters" onClick={() => { setSelectedCity('Todas'); setSearchTerm(''); setPriceRange([0, 30000000]); setSortOrder('recommended') }}>Limpiar filtros</button></div>
    <div className="cars-city-filter"><span>Filtrar por ciudad</span><div>{['Todas', 'Malabo', 'Bata'].map((city) => <button key={city} className={selectedCity === city ? 'selected' : ''} onClick={() => setSelectedCity(city)}>{city}</button>)}</div></div>
    <div className="cars-layout"><aside className="cars-filter-panel"><div className="filter-panel-title"><strong><Tune fontSize="small" /> Filtros rápidos</strong><ExpandMore fontSize="small" /></div><TextField fullWidth multiline minRows={3} value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="¿Qué coche buscas? Toyota, Mercedes..." size="small" /><button className="quick-filter-submit">Buscar coche</button><div className="filter-note">Busca por marca, modelo o ciudad</div><div className="quick-price-filter"><div><strong>Precio</strong><span>{priceRange[0].toLocaleString('es-ES')} - {priceRange[1].toLocaleString('es-ES')} XAF</span></div><Slider value={priceRange} onChange={(_, value) => setPriceRange(value)} min={0} max={30000000} step={500000} valueLabelDisplay="auto" /></div><div className="quick-location-filter"><strong><LocationOn fontSize="small" /> Ubicación</strong><div>{['Malabo', 'Bata'].map((city) => <button key={city} className={selectedCity === city ? 'selected' : ''} onClick={() => setSelectedCity(city)}>{city}</button>)}</div></div><button className="filter-group">Marca y modelo<ExpandMore fontSize="small" /></button><button className="filter-group">Servicios online<ExpandMore fontSize="small" /></button><button className="filter-group">Vendedores<ExpandMore fontSize="small" /></button></aside><div className="cars-results"><div className="cars-results-head"><div><span className="eyebrow">COCHES VERIFICADOS</span><h1>Coches nuevos y de ocasión</h1></div><div className="cars-location"><LocationOn fontSize="small" /> Guinea Ecuatorial</div></div><div className="cars-results-meta"><span>{filteredCars.length} coches encontrados</span><label className="cars-sort-control">Ordenar por:<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="recommended">Recomendados</option><option value="lowest">Menor precio</option><option value="highest">Mayor precio</option></select></label></div><div className="cars-grid">{sortedCars.map((car) => <CarResultCardSafe key={car.slug} car={car} onSave={() => {}} />)}</div>{filteredCars.length === 0 && <div className="empty-state">No hay coches con esos filtros.</div>}</div></div>
  </section>
}

function HomesPageEnhanced() {
  const [selectedCity, setSelectedCity] = useState('Todas')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('Todas')
  const [priceRange, setPriceRange] = useState([0, 4000000])
  const [sortOrder, setSortOrder] = useState('recommended')
  const getHomeType = (home) => home.title.includes('Apartamento') ? 'Piso' : home.title.includes('Local comercial') ? 'Local comercial' : 'Chalet'
  const priceValue = (home) => Number(home.price.replace(/[^0-9]/g, ''))
  const filteredHomes = homes.filter((home) => {
    const matchesCity = selectedCity === 'Todas' || home.city === selectedCity
    const matchesType = selectedType === 'Todas' || getHomeType(home) === selectedType
    const matchesSearch = !searchTerm.trim() || `${home.title} ${home.meta} ${home.city} ${home.tag}`.toLowerCase().includes(searchTerm.trim().toLowerCase())
    return matchesCity && matchesType && matchesSearch && priceValue(home) >= priceRange[0] && priceValue(home) <= priceRange[1]
  })
  const sortedHomes = [...filteredHomes].sort((a, b) => sortOrder === 'lowest' ? priceValue(a) - priceValue(b) : sortOrder === 'highest' ? priceValue(b) - priceValue(a) : 0)
  const resetFilters = () => { setSelectedCity('Todas'); setSearchTerm(''); setSelectedType('Todas'); setPriceRange([0, 4000000]); setSortOrder('recommended') }
  return <section className="cars-page homes-page">
    <div className="cars-toolbar"><button className="save-search-button"><NotificationsNone fontSize="small" /> Guardar búsqueda</button><div className="active-filter-list"><Chip label={selectedCity === 'Todas' ? 'Todas las ciudades' : selectedCity} onDelete={() => setSelectedCity('Todas')} /><Chip label={selectedType === 'Todas' ? 'Todos los tipos' : selectedType} onDelete={() => setSelectedType('Todas')} /></div><button className="clear-filters" onClick={resetFilters}>Limpiar filtros</button></div>
    <div className="cars-city-filter"><span>Filtrar por ciudad</span><div>{['Todas', 'Malabo', 'Bata'].map((city) => <button key={city} className={selectedCity === city ? 'selected' : ''} onClick={() => setSelectedCity(city)}>{city}</button>)}</div></div>
    <div className="cars-layout"><aside className="cars-filter-panel"><div className="filter-panel-title"><strong><Tune fontSize="small" /> Filtros rápidos</strong><ExpandMore fontSize="small" /></div><TextField fullWidth multiline minRows={3} value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="¿Qué vivienda buscas? Piso, chalet..." size="small" /><button className="quick-filter-submit">Buscar vivienda</button><div className="filter-note">Busca por tipo, zona o característica</div><div className="quick-price-filter"><div><strong>Precio</strong><span>{priceRange[0].toLocaleString('es-ES')} - {priceRange[1].toLocaleString('es-ES')} XAF/mes</span></div><Slider value={priceRange} onChange={(_, value) => setPriceRange(value)} min={0} max={4000000} step={50000} valueLabelDisplay="auto" /></div><div className="quick-location-filter"><strong><LocationOn fontSize="small" /> Ubicación</strong><div>{['Malabo', 'Bata'].map((city) => <button key={city} className={selectedCity === city ? 'selected' : ''} onClick={() => setSelectedCity(city)}>{city}</button>)}</div></div><div className="quick-home-type-filter"><strong>Tipo de vivienda</strong><div>{['Chalet', 'Piso'].map((homeType) => <button key={homeType} className={selectedType === homeType ? 'selected' : ''} onClick={() => setSelectedType(selectedType === homeType ? 'Todas' : homeType)}>{homeType}</button>)}</div></div><button className="filter-group">Habitaciones<ExpandMore fontSize="small" /></button><button className="filter-group">Servicios y extras<ExpandMore fontSize="small" /></button></aside><div className="cars-results"><div className="cars-results-head"><div><span className="eyebrow">VIVIENDAS VERIFICADAS</span><h1>Casas y pisos en Guinea Ecuatorial</h1></div><div className="cars-location"><LocationOn fontSize="small" /> Guinea Ecuatorial</div></div><div className="cars-results-meta"><span>{filteredHomes.length} viviendas encontradas</span><label className="cars-sort-control">Ordenar por:<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}><option value="recommended">Recomendadas</option><option value="lowest">Menor precio</option><option value="highest">Mayor precio</option></select></label></div><div className="listing-grid directory-grid homes-grid">{sortedHomes.map((home) => <Card key={home.slug} item={home} kind="homes" />)}</div>{filteredHomes.length === 0 && <div className="empty-state">No hay viviendas con esos filtros.</div>}</div></div>
  </section>
}

function PortalHeaderSearch() {
  return <TextField className="mui-header-search" fullWidth size="small" placeholder="Buscar coches y viviendas..." slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }} />
}

function Layout({ children }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const savedCount = useSavedCount()
  return <div className="app-shell">
    {isHome ? <div className="showcase-shell"><ShowcaseHeader /></div> : <AppBar position="static" elevation={0} className="mui-topbar"><Toolbar className="mui-toolbar">
      <Link to="/" className="brand" aria-label="Portal Sila y Liam"><span className="brand-mark">s</span></Link>
      <div className="header-search"><PortalHeaderSearch /></div>
      <IconButton component={Link} to="/guardados" aria-label="Carrito" className="mui-cart-button"><Badge badgeContent={savedCount} color="secondary"><ShoppingCart /></Badge></IconButton>
    </Toolbar></AppBar>}
    <main>{children}</main><MobileNav />
    <PortalFooter />
  </div>
}

function MobileNav() {
  return <Paper className="mobile-nav mui-mobile-nav" elevation={8}><BottomNavigation showLabels>
    <BottomNavigationAction component={Link} to="/coches" label="Coches" icon={<DirectionsCar />} />
    <BottomNavigationAction component={Link} to="/inmobiliarias" label="Casas" icon={<HomeIcon />} />
  </BottomNavigation></Paper>
}

function CarDetailRoute() { const { carId } = useParams(); return <CarDetailGalleryReference carId={carId} /> }

function PropertyDetailGalleryReference({ propertyId }) {
  const property = homes.find((item) => item.slug === propertyId) || homes[0]
  const navigate = useNavigate()
  const gallery = [property.image, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85']
  const [activeImage, setActiveImage] = useState(0)
  const rooms = property.title.includes('Apartamento') ? '3' : property.title.includes('Villa') ? '5' : '4'
  const extra = property.title.includes('Villa') ? 'Piscina' : property.title.includes('Local') ? 'Zona comercial' : 'Garaje'
  return <section className="car-detail-reference property-detail-reference">
    <nav className="vehicle-detail-nav"><BackToLink to="/inmobiliarias" label="Volver a viviendas" /><div className="vehicle-tabs"><a href="#precio" className="active">Precio</a><a href="#caracteristicas">Características</a><a href="#descripcion">Descripción</a><a href="#confianza">Confianza</a><a href="#ventajas">Ventajas</a><a href="#agencia">Agencia</a></div><div className="vehicle-nav-actions"><IconButton size="small" aria-label="Compartir"><Share /></IconButton><IconButton size="small" aria-label="Avisarme"><NotificationsNone /></IconButton><IconButton size="small" aria-label="Guardar vivienda" onClick={() => requestSave('home', property.slug, navigate)}><FavoriteBorder /></IconButton></div></nav>
    <div className="vehicle-detail-layout"><main className="vehicle-detail-main">
      <div className="vehicle-gallery-mosaic"><button className="vehicle-gallery-main" onClick={() => setActiveImage(0)}><img src={gallery[activeImage]} alt={`${property.title} · imagen ${activeImage + 1}`} /><span><span className="gallery-image-icon">▧</span> Galería ({gallery.length})</span></button><div className="vehicle-gallery-side">{gallery.slice(1).map((image, index) => <button key={image} onClick={() => setActiveImage(index + 1)} className={activeImage === index + 1 ? 'active' : ''}><img src={image} alt={`${property.title} ${index + 2}`} /></button>)}</div></div>
      <div id="precio" className="vehicle-price-block"><span className="vehicle-status">Vivienda verificada · Publicada hoy · {property.city}</span><h1>{property.title}</h1><span className="vehicle-price-label">Disponible desde</span><strong>{property.price}</strong><button className="price-alert"><NotificationsNone fontSize="small" /> Avísame si cambia el precio</button></div>
      <section id="caracteristicas" className="vehicle-section"><h2>Características</h2><div className="vehicle-specs"><div><HomeIcon /><small>Ubicación</small><b>{property.city}</b></div><div><span className="spec-symbol">⌂</span><small>Habitaciones</small><b>{rooms}</b></div><div><span className="spec-symbol">▣</span><small>Tipo</small><b>{property.title.includes('Apartamento') ? 'Piso' : property.title.includes('Local') ? 'Local' : 'Chalet'}</b></div><div><span className="spec-symbol">◈</span><small>Extra</small><b>{extra}</b></div><div><span className="spec-symbol">▤</span><small>Condición</small><b>Amueblada</b></div><div><Verified /><small>Estado</small><b>Verificada</b></div></div></section>
      <section id="descripcion" className="vehicle-section vehicle-description"><h2>Descripción de la vivienda</h2><p><strong>{property.title} · {property.city}</strong></p><p>Propiedad publicada por una inmobiliaria asociada y verificada. Solicita disponibilidad, condiciones de alquiler y una visita para conocer todos los detalles de esta vivienda.</p><button>Mostrar más <ExpandMore fontSize="small" /></button></section>
      <section id="confianza" className="vehicle-ai-card"><span>✦ Compra y alquila con confianza</span><h2>Información clara para elegir mejor</h2><div><button>Consultar disponibilidad</button><button>Solicitar una visita</button><button>Hablar con la agencia</button></div></section>
      <section id="ventajas" className="vehicle-section vehicle-report"><h2>Ventajas de Portal Sila y Liam</h2><p>Agencias verificadas, información clara y acompañamiento local para encontrar tu próxima vivienda en Guinea Ecuatorial.</p></section>
    </main><aside id="agencia" className="vehicle-seller-card"><h2>Contacta con la inmobiliaria</h2><div className="seller-profile"><div className="seller-letter">SL</div><div><strong>Inmobiliaria verificada</strong><small>Portal Sila y Liam · {property.city}</small></div></div><button className="seller-message">Enviar mensaje</button><button className="seller-save" onClick={() => requestSave('home', property.slug, navigate)}><FavoriteBorder fontSize="small" /> Guardar vivienda</button></aside></div>
  </section>
}

function App() { return <ThemeProvider theme={portalTheme}><Layout><Routes><Route path="/" element={<HomeShowcase />} /><Route path="/inmobiliarias" element={<HomesPageEnhanced />} /><Route path="/inmobiliarias/:propertyId" element={<PropertyDetailGalleryReference />} /><Route path="/alquileres" element={<HomesPageEnhanced />} /><Route path="/coches" element={<CarsPageEnhanced />} /><Route path="/coches/:carId" element={<CarDetailRoute />} /><Route path="/publicar" element={<PublishPage />} /><Route path="/acceso" element={<AccessPage />} /><Route path="/registro" element={<RegisterPage />} /><Route path="/guardados" element={<SavedPage />} /><Route path="/admin" element={<AdminPage />} /></Routes></Layout></ThemeProvider> }

createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>)
function AdminPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [session, setSession] = useState(() => getPortalSession())
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [activePanel, setActivePanel] = useState('')
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submitAdminLogin = async (event) => {
    event.preventDefault(); setError(''); setSaving(true)
    try {
      const response = await fetch('http://localhost:8080/api/users/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include', body: JSON.stringify(form) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo iniciar sesión.')
      if (result.role !== 'ADMIN') throw new Error('Esta cuenta no tiene permisos de administrador.')
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(result)); setSession(result)
    } catch (loginError) { setError(loginError.message) } finally { setSaving(false) }
  }
  if (!session || session.role !== 'ADMIN') return <section className="access-page"><form className="access-card" onSubmit={submitAdminLogin}><span className="brand-mark">s</span><span className="eyebrow">ZONA ADMINISTRATIVA</span><h1>Acceso de administrador</h1><p>Introduce una cuenta con permisos ADMIN para continuar.</p><label>Correo electrónico<input type="email" name="email" value={form.email} onChange={updateField} required /></label><label>Contraseña<input type="password" name="password" value={form.password} onChange={updateField} required /></label>{error && <small style={{ color: '#b42318' }}>{error}</small>}<button className="primary-action" type="submit" disabled={saving}>{saving ? 'Comprobando…' : 'Entrar al panel'}</button><button type="button" className="secondary-action" onClick={() => navigate('/')}>Volver al portal</button></form></section>
return <section className="admin-dashboard"><aside className="admin-sidebar"><div className="admin-sidebar-brand"><span className="brand-mark">s</span><div><strong>Portal Sila</strong><small>Administración</small></div></div><nav className="admin-menu"><button className="active" onClick={() => setActivePanel('')}>▦ <span>Resumen</span></button><button onClick={() => setActivePanel('cars')}>🚗 <span>Vehículos</span></button><button onClick={() => setActivePanel('properties')}>⌂ <span>Viviendas</span></button><button disabled>▣ <span>Pedidos</span></button><button disabled>♙ <span>Usuarios</span></button></nav><button className="admin-logout" onClick={() => { localStorage.removeItem(SESSION_STORAGE_KEY); setSession(null) }}>Cerrar sesión</button></aside><main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">PANEL ADMINISTRATIVO</span><h1>{activePanel === 'cars' ? 'Gestión de vehículos' : activePanel === 'properties' ? 'Gestión de viviendas' : `Hola, ${session.username}`}</h1><p>{activePanel === 'cars' ? 'Administra el catálogo de coches publicados.' : activePanel === 'properties' ? 'Administra el catálogo de viviendas publicadas.' : 'Controla el contenido y las operaciones del portal.'}</p></div><div className="admin-user-badge"><span>{(session.username || 'A').slice(0, 1).toUpperCase()}</span><strong>{session.username}</strong></div></header>{activePanel === 'cars' ? <AdminCarsPanel /> : activePanel === 'properties' ? <AdminPropertiesPanel /> : <><div className="admin-stat-grid"><article className="admin-stat-card"><span className="admin-stat-icon car">🚗</span><div><small>Vehículos publicados</small><strong>{cars.length}</strong><span>Catálogo activo</span></div></article><article className="admin-stat-card"><span className="admin-stat-icon home">⌂</span><div><small>Viviendas publicadas</small><strong>{homes.length}</strong><span>Inventario disponible</span></div></article><article className="admin-stat-card"><span className="admin-stat-icon order">▣</span><div><small>Pedidos pendientes</small><strong>0</strong><span>Sin solicitudes nuevas</span></div></article><article className="admin-stat-card"><span className="admin-stat-icon user">♙</span><div><small>Usuarios registrados</small><strong>—</strong><span>Próximamente</span></div></article></div><section className="admin-welcome-card"><div><span className="eyebrow">CENTRO DE CONTROL</span><h2>Gestiona tu marketplace desde un solo lugar</h2><p>Selecciona una sección del menú para revisar y actualizar el contenido de Portal Sila y Liam.</p></div><button className="primary-action" onClick={() => setActivePanel('cars')}>Gestionar vehículos</button></section><div className="admin-shortcuts"><button onClick={() => setActivePanel('cars')}><span>🚗</span><div><strong>Catálogo de coches</strong><small>Crear, editar y eliminar anuncios</small></div><b>→</b></button><button onClick={() => setActivePanel('properties')}><span>⌂</span><div><strong>Catálogo de viviendas</strong><small>Crear, editar y eliminar anuncios</small></div><b>→</b></button></div></>}</main></section>
}
function AdminPropertiesPanel() {
  const emptyProperty = { slug: '', title: '', city: 'Malabo', description: '', priceXaf: '', rooms: '', propertyType: 'Piso', extra: '', tag: 'Verificada', imageUrl: '' }
  const [properties, setProperties] = useState([])
  const [form, setForm] = useState(emptyProperty)
  const [editingSlug, setEditingSlug] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const loadProperties = () => fetch('http://localhost:8080/api/admin/properties', { credentials: 'include' }).then((response) => { if (!response.ok) throw new Error('No se pudieron cargar las viviendas.') ; return response.json() }).then(setProperties).catch((error) => setMessage(error.message))
  useEffect(() => { loadProperties() }, [])
  const saveProperty = async (event) => {
    event.preventDefault(); setLoading(true); setMessage('')
    const editing = Boolean(editingSlug)
    const response = await fetch(editing ? `http://localhost:8080/api/admin/properties/${editingSlug}` : 'http://localhost:8080/api/admin/properties', { method: editing ? 'PUT' : 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, priceXaf: Number(form.priceXaf), rooms: Number(form.rooms) }) })
    if (!response.ok) { const result = await response.json().catch(() => ({})); setMessage(result.message || 'No se pudo guardar la vivienda.'); setLoading(false); return }
    setForm(emptyProperty); setEditingSlug(''); setMessage('Vivienda guardada correctamente.'); setLoading(false); loadProperties()
  }
  const editProperty = (property) => { setForm({ ...property, priceXaf: String(property.priceXaf || ''), rooms: String(property.rooms || '') }); setEditingSlug(property.slug) }
  const deleteProperty = async (slug) => { if (!window.confirm('¿Eliminar esta vivienda?')) return; const response = await fetch(`http://localhost:8080/api/admin/properties/${slug}`, { method: 'DELETE', credentials: 'include' }); if (response.ok) loadProperties(); else setMessage('No se pudo eliminar la vivienda.') }
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  return <article className="saved-card admin-catalog-card"><div style={{ padding: 24 }}><span className="eyebrow">CATÁLOGO</span><h2>Gestionar viviendas</h2><form onSubmit={saveProperty} className="admin-car-form"><input placeholder="Slug" value={form.slug} onChange={update('slug')} required /><input placeholder="Título" value={form.title} onChange={update('title')} required /><input placeholder="Ciudad" value={form.city} onChange={update('city')} required /><input type="number" placeholder="Precio XAF" value={form.priceXaf} onChange={update('priceXaf')} required /><input type="number" placeholder="Habitaciones" value={form.rooms} onChange={update('rooms')} required /><input placeholder="Tipo de vivienda" value={form.propertyType} onChange={update('propertyType')} /><input placeholder="Extra" value={form.extra} onChange={update('extra')} /><input placeholder="Etiqueta" value={form.tag} onChange={update('tag')} /><input placeholder="URL de imagen" value={form.imageUrl} onChange={update('imageUrl')} /><textarea placeholder="Descripción" value={form.description} onChange={update('description')} /><div><button className="primary-action" type="submit" disabled={loading}>{loading ? 'Guardando…' : editingSlug ? 'Actualizar vivienda' : 'Crear vivienda'}</button>{editingSlug && <button className="secondary-action" type="button" onClick={() => { setForm(emptyProperty); setEditingSlug('') }}>Cancelar</button>}</div></form>{message && <p>{message}</p>}<div className="admin-car-list">{properties.map((property) => <div key={property.slug} className="admin-car-row"><div><strong>{property.title}</strong><small>{property.city} · {Number(property.priceXaf).toLocaleString('es-ES')} XAF · {property.rooms} hab.</small></div><div><button className="secondary-action" type="button" onClick={() => editProperty(property)}>Editar</button><button className="secondary-action" type="button" onClick={() => deleteProperty(property.slug)}>Eliminar</button></div></div>)}</div></div></article>
}
function AdminCarsPanel() {
  const emptyCar = { slug: '', title: '', city: 'Malabo', description: '', priceXaf: '', year: '', mileageKm: '', tag: 'Verificado', imageUrl: '' }
  const [cars, setCars] = useState([])
  const [form, setForm] = useState(emptyCar)
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')
  const loadCars = () => fetch('http://localhost:8080/api/admin/cars', { credentials: 'include' }).then((response) => { if (!response.ok) throw new Error('No se pudieron cargar los coches.') ; return response.json() }).then(setCars).catch((error) => setMessage(error.message))
  useEffect(() => { loadCars() }, [])
  const saveCar = async (event) => { event.preventDefault(); const method = editing ? 'PUT' : 'POST'; const url = editing ? `http://localhost:8080/api/admin/cars/${form.slug}` : 'http://localhost:8080/api/admin/cars'; const response = await fetch(url, { method, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, priceXaf: Number(form.priceXaf), year: Number(form.year), mileageKm: Number(form.mileageKm) }) }); if (!response.ok) { setMessage('No se pudo guardar el coche.'); return } setForm(emptyCar); setEditing(false); setMessage('Coche guardado correctamente.'); loadCars() }
  const editCar = (car) => { setForm({ ...car, priceXaf: String(car.priceXaf || ''), year: String(car.year || ''), mileageKm: String(car.mileageKm || '') }); setEditing(true) }
  const deleteCar = async (slug) => { if (!window.confirm('¿Eliminar este coche?')) return; const response = await fetch(`http://localhost:8080/api/admin/cars/${slug}`, { method: 'DELETE', credentials: 'include' }); if (response.ok) loadCars(); else setMessage('No se pudo eliminar el coche.') }
  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }))
  return <article className="saved-card admin-catalog-card"><div style={{ padding: 24 }}><span className="eyebrow">CATÁLOGO</span><h2>Gestionar coches</h2><form onSubmit={saveCar} className="admin-car-form"><input placeholder="Slug" value={form.slug} onChange={update('slug')} required /><input placeholder="Título" value={form.title} onChange={update('title')} required /><input placeholder="Ciudad" value={form.city} onChange={update('city')} required /><input type="number" placeholder="Precio XAF" value={form.priceXaf} onChange={update('priceXaf')} required /><input type="number" placeholder="Año" value={form.year} onChange={update('year')} required /><input type="number" placeholder="Kilómetros" value={form.mileageKm} onChange={update('mileageKm')} required /><input placeholder="Etiqueta" value={form.tag} onChange={update('tag')} /><input placeholder="URL de imagen" value={form.imageUrl} onChange={update('imageUrl')} /><textarea placeholder="Descripción" value={form.description} onChange={update('description')} /><div><button className="primary-action" type="submit">{editing ? 'Actualizar coche' : 'Crear coche'}</button>{editing && <button className="secondary-action" type="button" onClick={() => { setForm(emptyCar); setEditing(false) }}>Cancelar</button>}</div></form>{message && <p>{message}</p>}<div className="admin-car-list">{cars.map((car) => <div key={car.slug} className="admin-car-row"><div><strong>{car.title}</strong><small>{car.city} · {Number(car.priceXaf).toLocaleString('es-ES')} XAF</small></div><div><button className="secondary-action" type="button" onClick={() => editCar(car)}>Editar</button><button className="secondary-action" type="button" onClick={() => deleteCar(car.slug)}>Eliminar</button></div></div>)}</div></div></article>
}

if (typeof window !== 'undefined' && !window.__portalFetchConfigured) {
  const nativeFetch = window.fetch.bind(window)
  window.fetch = (input, init = {}) => input.toString().startsWith('http://localhost:8080')
    ? nativeFetch(input, { ...init, credentials: 'include' })
    : nativeFetch(input, init)
  window.__portalFetchConfigured = true
}

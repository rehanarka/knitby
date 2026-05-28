import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import heroChicken from './assets/hero-chicken.png'
import heroEarth from './assets/hero-earth.png'
import heroLion from './assets/hero-lion.png'
import heroSun from './assets/hero-sun.png'
import storyImage from './assets/hero.png'
import twinkletwin from './assets/twinkle-twins-CxSB99W6.jpg'

const images = {
  heroChicken,
  heroEarth,
  heroLion,
  heroSun,
  storyImage,
  twinkletwin,
}

const catalogImageModules = import.meta.glob('./assets/catalog/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
})

const catalogImages = Object.entries(catalogImageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, image]) => image as string)

const features = [
  {
    icon: 'favorite',
    title: 'handmade with love',
    copy: 'Each piece is uniquely handcrafted with meticulous attention to detail and a lot of warmth.',
  },
  {
    icon: 'card_giftcard',
    title: 'customizable gifts',
    copy: 'Pick your favorite colors and add little charms to make your crochet pieces truly yours.',
  },
  {
    icon: 'eco',
    title: 'soft premium yarn',
    copy: 'We only use the highest quality, softest cotton and wool blends for long-lasting coziness.',
  },
]

const catalogNames = [
  'Crochet Sheep',
  'Crochet Cherry',
  'Crochet Mini Ribbon',
  'Crochet Pompompurin',
  'Crochet Baby Mushroom',
  'Crochet Twinkle Twins',
  'Crochet Lion Keychain',
  'Crochet Earth Keychain',
  'Crochet Sun',
  'Crochet Tiny Chicken',
  'Crochet Lily Of The Valle',
  'Crochet Miffy',
  'Crochet Loopy',
  'Crochet Light Furry',
  'Crochet Toothless',
  'Crochet Mini Mushroom',
  'Crochet Sakura Flower',
  'Crochet Reversible Octopus',
  'Crochet Carrot',
  'Crochet Smiley',
  'Crochet Flower Pot',
  'Crochet Flower Bouquet & Coaster',
  'Crochet Mini Tulip Pot',
  'Crochet Lipstick Holder',
  'Crochet Spiderman',
  'Crochet Mini Valentines Bee',
  'Crochet Fish',
  'Crochet Cat Loaf',
  'Crochet Cow',
]

const products = catalogImages.map((image, index) => ({
  name: catalogNames[index] ?? `Dummy Product ${String(index + 1).padStart(2, '0')}`,
  type: '',
  image,
  fallbackName: `Produk ${String(index + 1).padStart(2, '0')}`,
}))

const catalogPageSize = 12

const testimonials = [
  {
    quote:
      'The bunny keychain is even cuter in person! So soft and the packaging was adorable. It literally made my whole day.',
    name: 'Sophie M.',
    role: 'verified buyer',
  },
  {
    quote:
      "I ordered a custom flower for my desk and it's perfect. The craftsmanship is incredible. Will definitely be buying more!",
    name: 'Liam T.',
    role: 'verified buyer',
  },
  {
    quote:
      "Best gifts ever! I got the lion for my niece and she won't go anywhere without it. So sturdy and high quality.",
    name: 'Emma R.',
    role: 'verified buyer',
  },
]

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Katalog', href: '#shop' },
  { label: 'Custom', href: '#custom' },
]

const whatsappUrl = 'https://wa.me/6283877701318'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const popIn = {
  hidden: { opacity: 0, scale: 0.92, y: 24 },
  visible: { opacity: 1, scale: 1, y: 0 },
}

const catalogReveal = {
  hidden: { opacity: 1, scale: 0.98, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0 },
}

function Icon({ name, filled = false, className = '' }: { name: string; filled?: boolean; className?: string }) {
  return (
    <span className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.04 3.2A12.74 12.74 0 0 0 5.16 22.58L3.5 28.8l6.37-1.62A12.73 12.73 0 1 0 16.04 3.2Zm0 2.38a10.35 10.35 0 1 1 0 20.7 10.24 10.24 0 0 1-5.26-1.44l-.38-.23-3.78.96.98-3.68-.25-.39A10.35 10.35 0 0 1 16.04 5.58Zm-4.45 5.53c-.23-.5-.47-.52-.68-.53h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.36 5.18 4.57 2.56 1.01 3.08.81 3.64.76.56-.05 1.8-.73 2.05-1.44.25-.71.25-1.31.18-1.44-.08-.13-.28-.2-.58-.35-.3-.15-1.8-.88-2.08-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.89-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.66-1.63-.94-2.23Z" />
    </svg>
  )
}

function ProductCard({
  index,
  product,
}: {
  index: number
  product: {
    image: string
    name: string
    type: string
    fallbackName: string
  }
}) {
  const hasText = Boolean(product.name || product.type)

  return (
    <motion.article
      className="group overflow-hidden rounded-[26px] border border-knit-outline/60 bg-white shadow-[0_16px_45px_-30px_rgba(105,90,100,.75)] transition hover:border-knit-primary/25 hover:shadow-[0_30px_70px_-38px_rgba(105,90,100,.95)] max-sm:rounded-[18px]"
      variants={catalogReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay: (index % 3) * 0.04, duration: 0.3, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.015 }}
    >
      <div className="relative aspect-square overflow-hidden">
        <img className="size-full object-cover transition duration-700 group-hover:scale-110" src={product.image} alt={product.name || product.fallbackName} loading="lazy" decoding="async" />
      </div>
      {hasText && (
        <div className="flex flex-col justify-between gap-2 p-5 max-sm:p-3 sm:flex-row sm:items-start">
          <div>
            {product.name && <h3 className="m-0 font-display text-xl text-knit-primary max-sm:text-[13px] max-sm:leading-snug">{product.name}</h3>}
            {product.type && <p className="m-0 text-knit-muted max-sm:text-[11px] max-sm:leading-snug">{product.type}</p>}
          </div>
        </div>
      )}
    </motion.article>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('top')
  const [catalogPage, setCatalogPage] = useState(1)
  const [mobileCatalogCount, setMobileCatalogCount] = useState(catalogPageSize)
  const totalCatalogPages = Math.max(1, Math.ceil(products.length / catalogPageSize))
  const paginatedProducts = products.slice((catalogPage - 1) * catalogPageSize, catalogPage * catalogPageSize)
  const mobileProducts = products.slice(0, mobileCatalogCount)
  const isMobileCatalogComplete = mobileCatalogCount >= products.length

  const goToCatalogPage = (page: number) => {
    setCatalogPage(page)
    window.requestAnimationFrame(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      const scrollPoint = window.scrollY + 140
      const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120
      const current = navLinks.reduce((active, link) => {
        const section = document.getElementById(link.href.slice(1))

        if (section && section.offsetTop <= scrollPoint) {
          return link.href.slice(1)
        }

        return active
      }, 'top')

      setActiveSection(isNearBottom ? 'custom' : current)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection)
        ticking = true
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-knit-surface text-knit-text">
      <motion.header
        className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-knit-surface/75 shadow-[0_10px_30px_-20px_rgba(105,90,100,0.35)] backdrop-blur-xl"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 md:px-16" aria-label="Primary navigation">
          <a className="font-display text-[22px] font-semibold text-knit-primary no-underline md:text-[26px]" href="#top" onClick={() => setActiveSection('top')}>
            Knitby
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                className={`relative pb-1 text-sm font-bold no-underline transition ${
                  activeSection === link.href.slice(1)
                    ? 'text-knit-primary hover:text-knit-primary'
                    : 'text-knit-muted after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-knit-primary after:transition hover:text-knit-primary hover:after:scale-x-100'
                }`}
                href={link.href}
                key={link.label}
                onClick={() => setActiveSection(link.href.slice(1))}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <motion.span
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-knit-primary"
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-knit-pink px-4 font-bold text-knit-primary no-underline transition hover:-translate-y-0.5 hover:bg-knit-pink/80" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat Knitby on WhatsApp">
              <WhatsAppIcon className="size-5" />
              <span className="hidden text-sm sm:inline">WhatsApp</span>
            </a>
          </div>
        </nav>
      </motion.header>

      <main>
        <section className="relative grid min-h-[92svh] place-items-center overflow-hidden px-5 pb-20 pt-32 text-center max-sm:min-h-[570px] max-sm:place-items-start max-sm:px-4 max-sm:pb-4 max-sm:pt-24 md:px-16" id="top">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(255,214,232,0.95),transparent_30%),radial-gradient(circle_at_82%_76%,rgba(252,231,243,0.72),transparent_34%),linear-gradient(180deg,#fff1f7_0%,#fff6fa_55%,#fff4f8_100%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-knit-surface" />

          <div className="animate-float absolute left-[5%] top-[15%] z-10 aspect-square w-[clamp(88px,15vw,210px)] -rotate-12 max-md:opacity-50 max-sm:left-[-18px] max-sm:top-[92px] max-sm:w-[88px] max-sm:opacity-70">
            <img className="animate-spin-reverse-slow size-full object-contain drop-shadow-[0_22px_20px_rgba(105,90,100,0.32)]" src={images.heroChicken} alt="Crochet chicken charm" />
          </div>
          <div className="animate-float absolute right-[10%] top-[22%] z-10 aspect-square w-[clamp(84px,12vw,160px)] max-md:opacity-50 [animation-delay:1s] max-sm:right-[-10px] max-sm:top-[166px] max-sm:w-[76px] max-sm:opacity-70">
            <img className="size-full object-contain drop-shadow-[0_22px_20px_rgba(105,90,100,0.32)]" src={images.heroSun} alt="Crochet sun charm" />
          </div>
          <div className="animate-float absolute bottom-[16%] left-[13%] z-10 aspect-square w-[clamp(74px,11vw,145px)] max-md:opacity-50 [animation-delay:2s] max-sm:bottom-[36px] max-sm:left-[24px] max-sm:w-[72px] max-sm:opacity-70">
            <img className="size-full object-contain drop-shadow-[0_22px_20px_rgba(105,90,100,0.32)]" src={images.heroEarth} alt="Crochet earth charm" />
          </div>
          <div className="animate-float absolute bottom-[19%] right-[11%] z-10 aspect-square w-[clamp(110px,18vw,230px)] max-md:opacity-50 [animation-delay:1.4s] max-sm:bottom-[28px] max-sm:right-[8px] max-sm:w-[102px] max-sm:opacity-75">
            <img className="animate-spin-slow size-full object-contain drop-shadow-[0_22px_20px_rgba(105,90,100,0.32)]" src={images.heroLion} alt="Crochet lion charm" />
          </div>

          <Icon name="star" className="animate-twinkle absolute left-[17%] top-[34%] z-10 text-[42px] text-knit-primary/20" />
          <Icon name="favorite" className="animate-twinkle absolute right-[8%] top-[20%] z-10 text-[62px] text-knit-primary/15 [animation-delay:.6s]" />
          <Icon name="auto_awesome" className="animate-twinkle absolute bottom-[21%] left-[6%] z-10 text-[34px] text-knit-primary/20 [animation-delay:1s]" />

          <motion.div
            className="relative z-20 w-full max-w-[820px] max-sm:mx-auto max-sm:mt-8 max-sm:max-w-[320px]"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <motion.span
              className="animate-twinkle mb-6 inline-flex items-center gap-2 rounded-full bg-knit-lavender px-4 py-2 text-xs font-bold uppercase tracking-[.05em] text-knit-secondary max-sm:hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
            >
              <Icon name="auto_awesome" />
              New fall collection
            </motion.span>
            <h1 className="mx-auto max-w-[760px] font-display text-[40px] font-bold leading-[1.12] text-knit-primary max-sm:text-[36px] max-sm:leading-[1.08] sm:text-[clamp(46px,8vw,86px)]">
              handmade crochet made with love
            </h1>
            <p className="mx-auto mt-6 max-w-[610px] text-base font-medium text-knit-muted max-sm:mt-4 max-sm:max-w-[270px] max-sm:text-xs md:text-lg">
              Cute little handmade pieces for your everyday happiness, crafted stitch by stitch with the softest premium yarns.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 max-sm:mx-auto max-sm:mt-6 max-sm:max-w-[250px] max-sm:gap-3 sm:flex-row sm:flex-wrap">
              <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-knit-primary px-7 py-3.5 font-display font-semibold text-white no-underline shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_18px_45px_-18px_rgba(105,90,100,.75)] transition hover:-translate-y-0.5 hover:scale-[1.01] max-sm:min-h-10 max-sm:px-6 max-sm:py-2.5 max-sm:text-xs" href="#shop">
                Lihat Katalog <Icon name="favorite" />
              </a>
              <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-knit-outline/80 bg-knit-container-strong/85 px-7 py-3.5 font-display font-semibold text-knit-primary no-underline transition hover:-translate-y-0.5 hover:scale-[1.01] max-sm:min-h-10 max-sm:px-6 max-sm:py-2.5 max-sm:text-xs" href="#custom">
                Custom Order <Icon name="grid_view" />
              </a>
            </div>
          </motion.div>
        </section>

        <section className="px-5 py-14 max-sm:-mt-4 max-sm:px-4 max-sm:py-4 md:px-16 md:py-20" aria-label="Knitby benefits">
          <div className="mx-auto grid max-w-[1200px] gap-7 max-sm:max-w-[360px] max-sm:gap-3 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.article
                className="flex min-h-48 flex-col items-center gap-3.5 rounded-[28px] border border-white/70 bg-[#fffbf2]/70 p-8 text-center shadow-[0_18px_55px_-34px_rgba(105,90,100,.8)] backdrop-blur-xl transition hover:-translate-y-2 hover:shadow-[0_30px_70px_-35px_rgba(105,90,100,.95)] max-sm:min-h-0 max-sm:flex-row max-sm:items-center max-sm:gap-4 max-sm:rounded-[22px] max-sm:p-4 max-sm:text-left"
                key={feature.title}
                variants={popIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.08, type: 'spring', stiffness: 180, damping: 18 }}
                whileHover={{ y: -8, rotate: index === 1 ? -1 : 1 }}
              >
                <div className="grid size-16 shrink-0 place-items-center rounded-full bg-knit-pink text-knit-primary max-sm:size-12">
                  <Icon name={feature.icon} filled className="text-[32px] max-sm:text-[24px]" />
                </div>
                <div>
                  <h2 className="m-0 font-display text-[22px] text-knit-primary max-sm:text-base">{feature.title}</h2>
                  <p className="m-0 text-knit-muted max-sm:text-xs">{feature.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-b from-knit-surface to-[#fff7fb] px-5 py-14 max-sm:px-4 max-sm:py-10 md:px-16 md:py-20" id="shop">
          <motion.div
            className="mx-auto mb-10 flex max-w-[1200px] flex-col items-start justify-between gap-6 max-sm:mb-5 max-sm:flex-row max-sm:items-center md:flex-row md:items-end"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div>
              <h2 className="m-0 font-display text-[clamp(30px,5vw,54px)] leading-tight text-knit-primary max-sm:text-[24px]">
                <span className="max-sm:hidden">pick your little companion</span>
                <span className="hidden max-sm:inline">Cute Arrivals</span>
              </h2>
              <p className="mt-2.5 text-lg text-knit-muted max-sm:hidden">discover our most-loved crochet creations</p>
            </div>
            <a className="hidden text-xs font-bold text-knit-muted underline underline-offset-4 transition hover:text-knit-primary max-sm:inline-flex" href="#custom">
              Custom
            </a>
          </motion.div>

          <div className="mx-auto hidden max-w-[1200px] grid-cols-2 gap-7 sm:grid lg:grid-cols-4" id="gallery">
            {paginatedProducts.map((product, index) => (
              <ProductCard product={product} index={index} key={product.name} />
            ))}
          </div>

          <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-3 sm:hidden" id="gallery-mobile">
            {mobileProducts.map((product, index) => (
              <ProductCard product={product} index={index} key={product.name} />
            ))}
          </div>

          {totalCatalogPages > 1 && (
            <div className="mx-auto mt-10 hidden max-w-[1200px] items-center justify-center gap-2 sm:flex" aria-label="Katalog pagination">
              <button
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-knit-outline bg-white px-4 text-sm font-bold text-knit-primary transition hover:-translate-y-0.5 hover:bg-knit-pink disabled:pointer-events-none disabled:opacity-40"
                type="button"
                disabled={catalogPage === 1}
                onClick={() => goToCatalogPage(Math.max(1, catalogPage - 1))}
              >
                Prev
              </button>
              {Array.from({ length: totalCatalogPages }, (_, index) => index + 1).map((page) => (
                <button
                  className={`inline-flex size-10 items-center justify-center rounded-full text-sm font-bold transition ${
                    page === catalogPage ? 'bg-knit-primary text-white' : 'border border-knit-outline bg-white text-knit-primary hover:-translate-y-0.5 hover:bg-knit-pink'
                  }`}
                  type="button"
                  key={page}
                  onClick={() => goToCatalogPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-knit-outline bg-white px-4 text-sm font-bold text-knit-primary transition hover:-translate-y-0.5 hover:bg-knit-pink disabled:pointer-events-none disabled:opacity-40"
                type="button"
                disabled={catalogPage === totalCatalogPages}
                onClick={() => goToCatalogPage(Math.min(totalCatalogPages, catalogPage + 1))}
              >
                Next
              </button>
            </div>
          )}

          <div className="mt-7 flex justify-center sm:hidden">
            {!isMobileCatalogComplete ? (
              <button
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-knit-primary px-6 text-sm font-bold text-white shadow-[0_18px_40px_-24px_rgba(105,90,100,.9)] transition active:scale-95"
                type="button"
                onClick={() => setMobileCatalogCount((count) => Math.min(products.length, count + catalogPageSize))}
              >
                Muat lebih banyak <Icon name="expand_more" />
              </button>
            ) : (
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-knit-outline bg-white px-6 text-sm font-bold text-knit-primary no-underline shadow-[0_18px_40px_-28px_rgba(105,90,100,.75)] transition active:scale-95"
                href="#top"
              >
                Kembali ke atas <Icon name="keyboard_arrow_up" />
              </a>
            )}
          </div>
        </section>

        <section className="grid items-center gap-9 bg-knit-container px-5 py-[72px] md:grid-cols-2 md:px-16 md:py-24 lg:gap-[72px]" id="story">
          <motion.div
            className="relative w-full max-w-[590px] justify-self-center md:justify-self-end"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <img className="block h-[min(520px,72vw)] w-full rounded-[32px] object-cover shadow-[0_30px_65px_-36px_rgba(105,90,100,.95)]" src={images.twinkletwin} alt="Crochet studio table with yarn and tools" loading="lazy" decoding="async" />
            <motion.span
              className="absolute right-3 top-[42%] grid size-24 place-items-center rounded-full bg-[radial-gradient(circle,#f1e4ff_0%,rgba(233,213,255,.65)_100%)] text-center font-display text-xs text-knit-secondary shadow-[0_18px_48px_-24px_rgba(103,88,123,.8)] md:-right-9 md:size-28 md:text-sm"
              animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              Knitby studio
            </motion.span>
          </motion.div>
          <motion.div
            className="w-full max-w-[590px] justify-self-center md:justify-self-start"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          >
            <span className="mb-3.5 inline-flex rounded-full text-xs font-bold uppercase tracking-[.05em] text-knit-muted">About our craft</span>
            <h2 className="m-0 font-display text-[clamp(30px,5vw,54px)] leading-tight text-knit-primary">small handmade things, big happiness</h2>
            <p className="mt-5 text-[17px] text-knit-muted">
              Knitby started as a small personal project in a sunlit corner of a messy craft room. What began as a way to gift friends handmade happiness slowly blossomed into a boutique studio dedicated to spreading warmth through crochet.
            </p>
            <p className="mt-4 text-[17px] text-knit-muted">
              Every single stitch is done by hand, using the softest materials we can find. We believe that in a world of mass production, there is something magical about holding an item that someone took hours to create just for you.
            </p>
            <div className="my-6 flex items-center gap-2">
              {['K', 'N', 'B'].map((letter) => (
                <span className="grid size-7 place-items-center rounded-full bg-knit-lavender text-xs font-extrabold text-knit-secondary" key={letter}>{letter}</span>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="bg-[#fff7fb] px-5 py-14 md:px-16 md:py-20">
          <div className="mx-auto mb-8 max-w-[1200px] text-center">
            <span className="mb-3.5 inline-flex rounded-full text-xs font-bold uppercase tracking-[.05em] text-knit-muted">what our friends say</span>
            <div className="text-knit-primary" aria-label="Five star rating">
              <Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" />
            </div>
          </div>
          <div className="mx-auto grid max-w-[1200px] gap-7 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.article
                className="rounded-3xl border border-white/70 bg-[#fffbf2]/70 p-7 shadow-[0_18px_55px_-34px_rgba(105,90,100,.8)] backdrop-blur-xl"
                key={testimonial.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
              >
                <div className="text-knit-primary"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="min-h-24 text-knit-muted italic">"{testimonial.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-knit-pink font-extrabold text-knit-primary">{testimonial.name.charAt(0)}</span>
                  <div>
                    <h3 className="m-0 font-display text-sm text-knit-primary">{testimonial.name}</h3>
                    <small className="text-knit-muted">{testimonial.role}</small>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <motion.section
          className="relative mx-auto my-[72px] w-[min(1200px,calc(100%-40px))] overflow-hidden rounded-[34px] bg-knit-pink px-6 py-14 text-center md:px-24 md:py-[72px]"
          id="custom"
          variants={popIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        >
          <Icon name="favorite" className="absolute right-10 top-7 text-[72px] text-knit-primary/20" />
          <Icon name="auto_awesome" className="absolute bottom-10 left-10 text-[72px] text-knit-primary/20" />
          <h2 className="relative z-10 m-0 font-display text-[clamp(30px,5vw,54px)] leading-tight text-knit-primary">find your favorite little crochet today</h2>
          <p className="relative z-10 mx-auto mb-7 mt-6 max-w-[680px] text-lg text-knit-muted">
            Don't see exactly what you want? We love taking custom orders! Send us a message and let's create something magical together.
          </p>
          <a className="relative z-10 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-knit-primary px-8 py-3.5 font-display font-semibold text-white no-underline shadow-[0_18px_45px_-18px_rgba(105,90,100,.75)] transition hover:-translate-y-0.5 hover:scale-[1.01]" href={whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsAppIcon className="size-5" /> Chat via WhatsApp
          </a>
        </motion.section>
      </main>

      <footer className="grid items-center gap-8 rounded-t-[34px] bg-knit-container px-5 py-12 md:grid-cols-[minmax(220px,1fr)_2fr_auto] md:px-16">
        <div>
          <a className="font-display text-[22px] font-semibold text-knit-primary no-underline md:text-[26px]" href="#top">Knitby</a>
          <p className="m-0 mt-2 max-w-xs text-knit-muted">Crafting handmade moments of joy, one stitch at a time.</p>
        </div>
        <nav className="flex flex-wrap gap-5" aria-label="Footer links">
          {['Instagram', 'Pinterest', 'TikTok', 'Find a Studio', 'Contact Us'].map((link) => (
            <a className="text-sm font-semibold text-knit-muted no-underline transition hover:-translate-y-0.5 hover:text-knit-primary hover:underline" href={link === 'Find a Studio' ? '#story' : link === 'Contact Us' ? '#custom' : '#top'} key={link}>
              {link}
            </a>
          ))}
        </nav>
        <p className="m-0 text-left text-knit-secondary md:text-right">© 2024 Knitby. Stitched with love and magic.</p>
      </footer>

    </div>
  )
}

export default App

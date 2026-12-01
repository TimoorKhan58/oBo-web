import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { address, categories, faqs, phoneLink, shopUrl, siteUrl } from "./store";
import { Icon, ShopButton, StoreLocation } from "./ui";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "oBo Store | Grocery Delivery in B-17 Islamabad",
    description: "Your neighborhood grocery store in B-17. Shop pantry staples, snacks, dairy and household essentials.",
    url: "/",
    type: "website",
    siteName: "oBo Store",
    locale: "en_PK",
    images: [{ url: "/images/grocery-social.jpg", width: 1200, height: 630, alt: "A paper bag filled with packaged groceries" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/grocery-social.jpg"] },
};

const conveniences = [
  { icon: "truck", name: "Local delivery", text: "Across B-17, Islamabad" },
  { icon: "radar", name: "Live order tracking", text: "Follow your delivery in the app" },
  { icon: "wallet", name: "Flexible payments", text: "Cash, Easypaisa & JazzCash" },
  { icon: "shop", name: "Shop in person", text: "FMC B-17 Kohsar Plaza" },
] as const;

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  "@id": `${siteUrl}/#store`,
  name: "oBo Store",
  url: siteUrl,
  image: `${siteUrl}/images/grocery-social.jpg`,
  telephone: "+923419493062",
  currenciesAccepted: "PKR",
  paymentAccepted: "Cash, Easypaisa, JazzCash",
  address: {
    "@type": "PostalAddress",
    streetAddress: address,
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  openingHours: "Mo-Su 09:00-23:00",
};

export default function Home() {
  return <main id="main-content" tabIndex={-1}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema).replace(/</g, "\\u003c") }} />

    <div className="container">
      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-media">
          <source media="(max-width: 650px)" srcSet="/images/grocery-mobile.webp" />
          <Image src="/images/grocery-hero.webp" alt="" fill preload sizes="(max-width: 1376px) 100vw, 1280px" />
        </picture>
        <div className="hero-content">
          <p className="eyebrow hero-location"><Icon name="pin" size={17} /> B-17, Islamabad</p>
          <h1 id="hero-title">Your everyday<br />groceries, <em>delivered.</em></h1>
          <p>From pantry staples to late-night snacks, get your neighborhood favorites delivered from Kohsar Plaza.</p>
          <div className="button-row">
            <ShopButton>Shop groceries</ShopButton>
            <a className="button button-light-outline" href="#categories">Browse categories</a>
          </div>
        </div>
      </section>

      <ul className="conveniences" aria-label="Store and delivery options">
        {conveniences.map(({ icon, name, text }) => <li key={icon}>
          <span className="perk-icon"><Icon name={icon} /></span>
          <div><strong>{name}</strong><span>{text}</span></div>
        </li>)}
      </ul>

      <section className="section categories" id="categories" tabIndex={-1} aria-labelledby="category-title">
        <div className="section-heading">
          <div><h2 id="category-title">Shop by category</h2><p>From the kitchen cupboard to the laundry room.</p></div>
          <a className="button button-outline" href={shopUrl}>View full shop</a>
        </div>
        <div className="category-grid">
          {categories.map(({ slug, name, caption, color }) => <Link className="category-card" href={`/groceries/${slug}`} key={slug}>
            <div className={`category-image ${color}`}>
              <Image src={`/images/${slug}.webp`} alt="" width={768} height={512} sizes="(max-width: 700px) 50vw, 25vw" />
            </div>
            <div className="category-copy"><h3>{name}</h3><p>{caption}</p></div>
          </Link>)}
        </div>
      </section>

      <section className="offer" id="offer" aria-labelledby="offer-title">
        <div className="offer-icon"><Icon name="gift" size={38} /></div>
        <div><p className="eyebrow">New to oBo?</p><h2 id="offer-title">Your first 3 deliveries are free.</h2><p>Enter <strong>OBOFIRST</strong> at checkout.</p></div>
        <ShopButton>Start shopping</ShopButton>
      </section>

      <section className="section delivery" id="delivery" tabIndex={-1} aria-labelledby="delivery-title">
        <div className="delivery-copy">
          <p className="eyebrow" id="how-it-works"><Icon name="truck" size={18} /> How delivery works</p>
          <h2 id="delivery-title">From our shelves<br />to your door.</h2>
          <p>Order from oBo Store in B-17 and see where your groceries are, right from your phone.</p>
          <Link className="button button-outline" href="/features">Explore delivery & tracking</Link>
        </div>
        <div className="steps">
          <article><span className="perk-icon"><Icon name="bag" /></span><div><h3>Fill your basket</h3><p>Browse the shop and add what you need.</p></div></article>
          <article><span className="perk-icon"><Icon name="pin" /></span><div><h3>Choose delivery or pickup</h3><p>Confirm your address or collect from Kohsar Plaza.</p></div></article>
          <article><span className="perk-icon"><Icon name="radar" /></span><div><h3>Track your order</h3><p>Follow your rider in the app when your order is on its way.</p></div></article>
        </div>
      </section>

      <StoreLocation />

      <section className="section faq" id="faq" tabIndex={-1} aria-labelledby="faq-title">
        <div><h2 id="faq-title">Frequently asked questions</h2><p>Need help with an order? <a href={phoneLink}>Call the store</a>.</p></div>
        <div className="faq-list">
          {faqs.map(({ question, answer, href, label }) => <details key={question}>
            <summary>{question}<Icon name="plus" size={18} /></summary>
            <p>{answer}{href && <> <Link href={href}>{label}</Link>.</>}</p>
          </details>)}
        </div>
      </section>
    </div>
  </main>;
}

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import MobileNavigation from "./mobile-navigation";
import { address, directionsUrl, locality, openingHours, phone, phoneLink, policies, shopUrl } from "./store";

const paths = {
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  bag: "M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 0 1 6 0v3",
  truck: "M2 5h13v12H2zm13 5h4l3 3v4h-7m-9 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  radar: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5 7-7",
  wallet: "M4 6h14a2 2 0 0 1 2 2v2m0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12m6 6h-6a3 3 0 1 0 0 6h6z",
  shop: "M3 9l2-5h14l2 5v2a3 3 0 0 1-4.5 2.6 3 3 0 0 1-4.5 0 3 3 0 0 1-4.5 0A3 3 0 0 1 3 11V9Zm1 5v6h16v-6m-10 6v-5h4v5M3 9h18",
  phone: "M6 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a12 12 0 0 1-7-7l2-2-2-5Z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-15v6l4 2",
  gift: "M3 8h18v4H3zm2 4v8h14v-8m-7-4v12m0-12H8a2.5 2.5 0 1 1 2.3-3.5L12 8Zm0 0h4a2.5 2.5 0 1 0-2.3-3.5L12 8Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  plus: "M12 5v14M5 12h14",
  check: "m5 12 4 4L19 6",
};

export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export function ShopButton({ children = "Shop online", className = "" }: { children?: ReactNode; className?: string }) {
  return <a className={`button button-primary ${className}`} href={shopUrl}><Icon name="bag" size={19} />{children}</a>;
}

function Logo() {
  return <Link className="logo" href="/" aria-label="oBo Store home">
    <Image src="/images/brand.png" width={42} height={42} alt="" />
    <span>oBo<span className="logo-store"> store</span></span>
  </Link>;
}

const navLinks = [
  ["Shop categories", "/#categories"],
  ["Delivery", "/#delivery"],
  ["Our store", "/#visit"],
  ["FAQs", "/#faq"],
] as const;

export function Header() {
  return <header>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <div className="announcement">
      <Link href="/#offer"><Icon name="gift" size={17} /><span>Free delivery on your first 3 orders</span><strong>OBOFIRST</strong></Link>
    </div>
    <div className="container navigation">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="nav-actions">
        <Link className="nav-location" href="/contact"><Icon name="pin" size={19} /> B-17, Islamabad</Link>
        <ShopButton />
        <MobileNavigation links={[...navLinks, ["Contact the store", "/contact"]]} icon={<Icon name="menu" />} />
      </div>
    </div>
  </header>;
}

export function StoreDetails() {
  return <ul className="store-details">
    <li><Icon name="pin" /><span>{address}<br />{locality}</span></li>
    <li><Icon name="clock" /><span>{openingHours}</span></li>
    <li><Icon name="phone" /><a href={phoneLink}>{phone}</a></li>
  </ul>;
}

export function StoreLocation() {
  return <section className="store-panel" id="visit" tabIndex={-1} aria-labelledby="visit-title">
    <div className="store-copy">
      <p className="eyebrow"><Icon name="pin" size={17} /> Visit oBo Store</p>
      <h2 id="visit-title">Around the corner.<br />Right here in B-17.</h2>
      <StoreDetails />
      <a className="button button-outline" href={directionsUrl}>Get directions</a>
    </div>
    <div className="store-map">
      <iframe title="Map of oBo Store at FMC B-17 Kohsar Plaza" src="https://maps.google.com/maps?q=FMC%20B-17%20Kohsar%20Plaza%2C%20Main%20Boulevard%2C%20Sector%20B-17%2C%20Islamabad%2C%20Pakistan&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Logo /><p>Your neighborhood grocery store in B-17, Islamabad.</p></div>
      <div><h2>Explore</h2><Link href="/#categories">Shop categories</Link><Link href="/features">Ordering & delivery</Link><Link href="/utilities">Shopping tools</Link><Link href="/about">About oBo Store</Link></div>
      <div><h2>Support</h2><Link href="/#faq">FAQs</Link><Link href="/contact">Contact us</Link>{policies.map(({ slug, title }) => <Link key={slug} href={`/${slug}`}>{title}</Link>)}</div>
      <div><h2>Visit the store</h2><p>{address}<br />{locality}</p><a href={phoneLink}>{phone}</a><p>{openingHours}</p></div>
    </div>
    <div className="container footer-bottom">© {new Date().getFullYear()} oBo Store</div>
  </footer>;
}

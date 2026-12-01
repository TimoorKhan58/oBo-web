import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import policiesHtml from "../policy-content.json";
import { phoneLink, policies, shopUrl, tools } from "../store";
import { ShopButton, StoreLocation } from "../ui";

const information = [
  { slug: "features", title: "Grocery Delivery & Order Tracking", description: "See how to order groceries, arrange delivery or pickup, pay, and track your oBo Store order in B-17 Islamabad." },
  { slug: "utilities", title: "Grocery Planning Tools", description: "Plan your weekly meals, set a grocery budget, and build a shopping list in the oBo Store app." },
  { slug: "about", title: "About oBo Store", description: "Meet your neighborhood grocery store at FMC B-17 Kohsar Plaza in Islamabad." },
  { slug: "contact", title: "Contact oBo Store in B-17 Islamabad", description: "Find directions, store hours, and a phone number for oBo Store at FMC B-17 Kohsar Plaza in Islamabad." },
];

const features = [
  { title: "Browse and order", description: "Search for what you need, review the basket, and check out in the oBo Store ordering app." },
  { title: "Delivery or pickup", description: "Enter your address to confirm delivery availability or collect your order at our Kohsar Plaza store." },
  { title: "Pay your way", description: "Check the available options at checkout, including cash on delivery, Easypaisa and JazzCash." },
  { title: "Live rider tracking", description: "See order updates in the app and track the rider when your order is out for delivery." },
];

type Props = { params: Promise<{ info: string }> };

export function generateStaticParams() {
  return [...information, ...policies].map(({ slug }) => ({ info: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { info } = await params;
  const page = information.find(({ slug }) => slug === info);
  const policy = policies.find(({ slug }) => slug === info);
  if (!page && !policy) notFound();
  return { title: page?.title ?? policy?.title, description: page?.description ?? `Read the oBo Store ${policy?.title}.`, alternates: { canonical: `/${info}` } };
}

export default async function InformationPage({ params }: Props) {
  const { info } = await params;
  const page = information.find(({ slug }) => slug === info);
  const policy = policies.find(({ slug }) => slug === info);
  if (!page && !policy) notFound();

  if (policy) {
    const content = policiesHtml[info as keyof typeof policiesHtml];
    return <main id="main-content" tabIndex={-1} className="container subpage">
      <div className="subpage-header"><h1>{policy.title}</h1></div>
      <article className="prose" dangerouslySetInnerHTML={{ __html: content }} />
    </main>;
  }

  return <main id="main-content" tabIndex={-1} className="container subpage">
    <div className="subpage-header">
      <p className="eyebrow">B-17, Islamabad</p>
      <h1>{page?.title}</h1>
      <p>{page?.description}</p>
      {info === "contact" ? <a className="button button-outline" href={phoneLink}>Call the store</a> : <ShopButton />}
    </div>
    {info === "features" && <div className="subpage-grid">
      {features.map(({ title, description }) => <article className="subpage-card" key={title}><h2>{title}</h2><p>{description}</p></article>)}
    </div>}
    {info === "utilities" && <div className="subpage-grid">
      {tools.map(({ id, title, description }) => <article className="subpage-card" id={id} key={id}><h2>{title}</h2><p>{description}</p><a href={shopUrl}>Open the ordering app</a></article>)}
    </div>}
    {info === "about" && <div className="prose">
      <p>Find pantry staples, snacks and drinks, dairy and frozen foods, and daily household essentials in store or through the oBo ordering app.</p>
      <p><Link href="/#categories">Browse our grocery categories</Link></p>
    </div>}
    {(info === "about" || info === "contact") && <StoreLocation />}
  </main>;
}

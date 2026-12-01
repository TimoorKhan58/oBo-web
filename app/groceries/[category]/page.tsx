import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories } from "../../store";
import { ShopButton } from "../../ui";

type Props = { params: Promise<{ category: string }> };

async function findCategory({ params }: Props) {
  const { category } = await params;
  const result = categories.find(({ slug }) => slug === category);
  if (!result) notFound();
  return result;
}

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, caption, slug } = await findCategory(props);
  return { title: `${name} in B-17 Islamabad`, description: `Shop ${caption.toLowerCase()} from oBo Store in B-17 Islamabad. Order online or visit Kohsar Plaza.`, alternates: { canonical: `/groceries/${slug}` } };
}

export default async function CategoryPage(props: Props) {
  const { slug, name, caption, color, items } = await findCategory(props);
  return <main id="main-content" tabIndex={-1} className="container subpage">
    <div className="category-detail">
      <div className="subpage-header">
        <Link href="/#categories">All grocery categories</Link>
        <h1>{name}</h1>
        <p>{caption}. Check the oBo Store shop for current products, prices, and availability in B-17 Islamabad.</p>
        <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
        <ShopButton>Open the grocery shop</ShopButton>
      </div>
      <div className={`category-image ${color}`}><Image src={`/images/${slug}.webp`} alt="" width={768} height={512} sizes="(max-width: 650px) 100vw, 33vw" /></div>
    </div>
  </main>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioView } from "@/components/sections/PortfolioView";
import { portfolioTypes } from "@/content/navigation";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ type: string }> };

const find = (slug: string) => portfolioTypes.find((t) => t.slug === slug);

export function generateStaticParams() {
  return portfolioTypes.map(({ slug }) => ({ type: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const type = find((await params).type);
  return type
    ? pageMetadata(
        `${type.name} portfolio`,
        `${type.name} by the Kitau Photography team in Ruiru and Thika.`,
        `/portfolio/${type.slug}`,
      )
    : {};
}

export default async function PortfolioTypePage({ params }: Props) {
  const type = find((await params).type);
  if (!type) notFound();
  return <PortfolioView type={type.slug} />;
}

import { getDb, ObjectId } from "~/libs/db.server";
import { PortfolioSchema } from "~/schemas/portfolio.server";
import PortfolioDetailView from "~/screens/portfolio/PortfolioDetailView";

import type { Route } from "./+types/portfolio.$slugOrId";

const SITE_URL = "https://weavement.co.kr";
const SITE_NAME = "위브먼트 (WEAVEMENT)";

function absoluteUrl(url: string) {
  return new URL(url, SITE_URL).toString();
}

function serializeDate(value: Date | string | undefined | null) {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

// SEO Metadata
export function meta({ data }: Route.MetaArgs) {
  const portfolio = data?.portfolio;

  if (!portfolio) {
    return [
      { title: "포트폴리오를 찾을 수 없습니다 | 위브먼트" },
      {
        name: "robots",
        content: "noindex, nofollow",
      },
    ];
  }

  const title = portfolio.metaTitle || portfolio.title;
  const description = portfolio.metaDescription || portfolio.description;

  const canonicalUrl = absoluteUrl(`/portfolio/${portfolio.slug}`);

  const imageUrl = absoluteUrl(portfolio.thumb);

  const keywords = [...portfolio.category, ...portfolio.material].join(", ");

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },

    { tagName: "link", rel: "canonical", href: canonicalUrl },

    { property: "og:type", content: "article" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:url", content: canonicalUrl },
    { property: "og:locale", content: "ko_KR" },
  ];
}

// Loader
export async function loader({ params }: Route.LoaderArgs) {
  const { slugOrId } = params;

  if (!slugOrId) {
    throw new Response("Not Found", { status: 404 });
  }

  const db = await getDb();
  const collection = db.collection("Portfolio");

  // ObjectId 형식이면 _id로, 아니면 slug로 검색
  const query =
    ObjectId.isValid(slugOrId) && slugOrId.length === 24
      ? { _id: new ObjectId(slugOrId) }
      : { slug: slugOrId };

  const portfolio = await collection.findOne(query);

  if (!portfolio) {
    throw new Response("Not Found", { status: 404 });
  }

  const parsed = PortfolioSchema.safeParse(portfolio);

  if (!parsed.success) {
    console.error("Portfolio validation error:", parsed.error.format());

    throw new Response("Data Validation Failed", {
      status: 500,
    });
  }

  const data = parsed.data;

  // React Router로 전달할 수 있도록 직렬화
  return {
    portfolio: {
      ...data,
      _id: data._id.toString(),
      createdAt: serializeDate(data.createdAt),
      updatedAt: serializeDate(data.updatedAt),
    },
  };
}

// Page
export default function PortfolioDetailPage({
  loaderData,
}: Route.ComponentProps) {
  const { portfolio } = loaderData;

  const domain = SITE_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: portfolio.title,
    description: portfolio.description,
    image: [portfolio.thumb, ...portfolio.images].map((image) =>
      absoluteUrl(image),
    ),
    dateCreated: portfolio.projectDate || undefined,
    genre: portfolio.category,
    keywords: [...portfolio.category, ...portfolio.material].join(", "),
    material: portfolio.material.join(", "),
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: domain,
    },
    ...(portfolio.clientCompany
      ? {
          provider: {
            "@type": "Organization",
            name: portfolio.clientCompany,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <PortfolioDetailView portfolio={portfolio} />
    </>
  );
}

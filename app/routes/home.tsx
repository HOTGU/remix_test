import { getDb } from "~/libs/db.server";
import type { Portfolio } from "~/schemas/portfolio.server";

import type { Route } from "./+types/home";
import HomeView from "~/screens/home/HomeView";

const SITE_URL = "https://weavement.co.kr";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "위브먼트",
  url: SITE_URL,
  logo: `${SITE_URL}/imgs/logo.png`,
  description: "조형물 제작 전문기업",
  sameAs: ["https://instagram.com/weavement"],
};

export function meta({}: Route.MetaArgs) {
  const title = "조형물 제작 - 위브먼트";
  const description =
    "감각적인 제조, 위브먼트. FRP, 스티로폼, 패브릭, 금속, 목재, 3D프린팅, ALC 등 맞춤형 조형물 제작 서비스";

  const ogImage = `${SITE_URL}/imgs/meta_img.png`;
  const keywords = "조형물 제작, 캐릭터 조형물, 인형탈 제작, FRP, FRP 조형물";

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },

    {
      tagName: "link",
      rel: "canonical",
      href: SITE_URL,
    },

    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: ogImage },
    { property: "og:url", content: SITE_URL },
    { property: "og:locale", content: "ko_KR" },
  ];
}

export const loader = async () => {
  const db = await getDb();

  const portfolios = await db
    .collection<Portfolio>("Portfolio")
    .find()
    .sort({ createdAt: -1 })
    .limit(10)
    .toArray();

  return {
    portfolios: portfolios.map((portfolio) => ({
      ...portfolio,
      _id: portfolio._id.toString(),
      createdAt: portfolio.createdAt?.toISOString(),
      updatedAt: portfolio.updatedAt?.toISOString(),
    })),
  };
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <HomeView />
    </>
  );
}

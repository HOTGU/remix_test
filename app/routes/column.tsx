import type { Route } from "./+types/column";

import ColumnView from "~/components/column/ColumnView";
import { columnArticles } from "~/data/column";

const SITE_URL = "https://weavement.co.kr";

export function meta({}: Route.MetaArgs) {
  return [
    {
      title: "Latest News | 조형물 제작 기술과 인사이트 - 위브먼트",
    },
    {
      name: "description",
      content:
        "FRP, EPS, 에어조형물 등 다양한 소재의 특징과 조형물 제작 공정, 위브먼트의 제작 노하우를 소개합니다.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: `${SITE_URL}/column`,
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:title",
      content: "Latest News | WEAVEMENT",
    },
    {
      property: "og:description",
      content: "소재와 기술, 그리고 만드는 과정에 대한 이야기.",
    },
    {
      property: "og:url",
      content: `${SITE_URL}/column`,
    },
    {
      property: "og:image",
      content: `${SITE_URL}/imgs/meta_img.png`,
    },
  ];
}

export default function ColumnRoute() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "WEAVEMENT COLUMN",
    description: "조형물 제작 소재, 공정, 기술 및 제작 경험을 소개합니다.",
    url: `${SITE_URL}/column`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: columnArticles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: article.title,
        url: `${SITE_URL}/column/${article.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ColumnView />
    </>
  );
}

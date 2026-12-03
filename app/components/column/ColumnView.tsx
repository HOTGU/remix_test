import { useSearchParams } from "react-router";

import { columnArticles, columnCategories } from "~/data/column";

import ColumnFeatured from "./ColumnFeatured";
import ColumnGrid from "./ColumnGrid";
import ColumnHero from "./ColumnHero";
import Container from "../global/Container";
import PaddingSection from "../global/PaddingSection";

export default function ColumnView() {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentCategory = searchParams.get("category") || "Latest";

  const featuredArticle = columnArticles.find((article) => article.featured);

  const articles = columnArticles
    .filter((article) => !article.featured)
    .filter((article) => {
      if (currentCategory === "Latest") return true;
      return article.category === currentCategory;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const getCount = (category: string) => {
    if (category === "Latest") {
      return columnArticles.length;
    }

    return columnArticles.filter((article) => article.category === category)
      .length;
  };

  const handleCategory = (category: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (category === "Latest") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }

    setSearchParams(nextParams, { preventScrollReset: true });
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Container>
        {/* Header */}
        <PaddingSection size="lg" />
        <ColumnHero />

        {/* Featured */}
        <PaddingSection size="sm" />
        {featuredArticle && <ColumnFeatured article={featuredArticle} />}

        {/* Category Navigation */}
        <section className="mt-20 md:mt-28">
          <div className="flex flex-wrap items-center gap-x-2 border-b border-neutral-800 pb-6">
            {columnCategories.map((category) => {
              const isActive = currentCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => handleCategory(category.value)}
                  aria-pressed={isActive}
                  className={` group flex font-light transition-colors px-4 py-2 rounded-md cursor-pointer ${
                    isActive
                      ? " text-black bg-white"
                      : "text-whiite bg-neutral-900 hover:text-black hover:bg-white transition-colors "
                  }`}
                >
                  {category.label}
                  <div
                    className={`mt-0.5 ml-1 text-[10px] ${isActive ? "text-black" : " text-white group-hover:text-black transition-colors"}`}
                  >
                    ({String(getCount(category.value)).padStart(2, "0")})
                  </div>
                </button>
              );
            })}
          </div>

          {/* Articles */}
          <ColumnGrid articles={articles} />
        </section>

        {/* Contact */}
        <section className="mt-32 md:mt-44 border-t border-neutral-800 pt-10">
          <p className="text-xs tracking-[0.15em] text-neutral-500 mb-5">
            WORK WITH WEAVEMENT
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-5xl leading-tight">
              새로운 형태를 만드는 일,
              <br />
              함께 시작해 보세요.
            </h2>

            <a
              href="/contact"
              className="w-fit border border-neutral-700 px-6 py-4 text-sm hover:bg-white hover:text-black transition-colors"
            >
              프로젝트 문의 ↗
            </a>
          </div>
        </section>
      </Container>
    </main>
  );
}

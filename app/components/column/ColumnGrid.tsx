import { Link } from "react-router";
import type { ColumnArticle } from "~/data/column";
import UnderlineText from "../framer/UnderlineText";
import ReverseUnderlineText from "../framer/ReverseUnderlineText";

interface Props {
  articles: ColumnArticle[];
}

export default function ColumnGrid({ articles }: Props) {
  if (articles.length === 0) {
    return (
      <div className="py-28 text-center text-sm text-neutral-500">
        아직 등록된 콘텐츠가 없습니다.
      </div>
    );
  }

  return (
    <div className=" pt-12">
      {articles.map((article) => (
        <article key={article.slug}>
          <Link
            to={`/column/${article.slug}`}
            className="group flex gap-20 mb-20"
          >
            <div className="w-1/2 aspect-video overflow-hidden bg-neutral-900">
              <img
                src={article.thumbnail}
                alt={article.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>

            <div className="pl-16">
              <div className="flex items-center gap-2 text-base font-extralight text-neutral-500 mb-3">
                <span className="rounded-full bg-neutral-800 px-3 py-1 text-white">
                  {article.category}
                </span>
                <span className="w-1 h-1 rounded-full bg-neutral-700" />
                <time>{article.publishedAt}</time>
              </div>
              <h2 className="text-lg md:text-3xl font-light leading-snug ">
                {article.title}
              </h2>
              <div className="py-20">
                <ReverseUnderlineText
                  label="Read article"
                  color="white"
                  size="sm"
                />
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

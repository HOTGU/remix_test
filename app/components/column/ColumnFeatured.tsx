import { Link } from "react-router";
import type { ColumnArticle } from "~/data/column";
import UnderlineText from "../framer/UnderlineText";
import ReverseUnderlineText from "../framer/ReverseUnderlineText";

interface Props {
  article: ColumnArticle;
}

export default function ColumnFeatured({ article }: Props) {
  return (
    <section className="flex flex-col lg:flex-row">
      <div className="w-2/5 flex flex-col pr-36">
        <div className="flex items-center gap-3 text-base font-extralight mb-6">
          <span className="rounded-full px-3 py-1 border border-neutral-800">
            Featured
          </span>
          <span className="rounded-full bg-neutral-800 px-3 py-1 text-white">
            {article.category}
          </span>
          <time className="text-neutral-500">{article.publishedAt}</time>
        </div>

        <Link to={`/column/${article.slug}`} className="group">
          <h2 className="text-2xl md:text-2xl font-light leading-snug tracking-tight">
            {article.title}
          </h2>

          <p className="mt-5 text-sm md:text-base leading-7 break-keep text-neutral-400 max-w-xl">
            {article.description}
          </p>

          <div className="py-20">
            <ReverseUnderlineText
              label={"Read article"}
              color="white"
              size="sm"
            />
          </div>
        </Link>
      </div>

      <Link
        to={`/column/${article.slug}`}
        className="w-3/5 group block overflow-hidden bg-neutral-900 aspect-video"
      >
        <img
          src={article.thumbnail}
          alt={article.title}
          fetchPriority="high"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </Link>
    </section>
  );
}

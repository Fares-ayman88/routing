import { Link } from "react-router-dom";
import { formatArabicDate } from "../../utils/formatters";

export default function PostCard({ post, featured = false, index = 0 }) {
  const publishedDate = formatArabicDate(post.date);

  if (featured) {
    return (
      <article
        className="group relative bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
        style={{ animationDelay: `${index * 150}ms` }}
      >
        <Link to={`/blog/${post.slug}`} className="block">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative h-72 md:h-[400px] overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-xs font-semibold rounded-full">
                  مميز
                </span>
              </div>
            </div>

            <div className="p-8 md:p-10 flex flex-col justify-center bg-[#161616]">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-neutral-500">{post.readTime}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight">
                {post.title}
              </h2>
              <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed">{post.excerpt}</p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={post.author.avatar} alt={post.author.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626] shadow-md" />
                    <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-[#161616]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{post.author.name}</p>
                    <p className="text-xs text-neutral-500">{publishedDate}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                  اقرأ المقال
                </span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group card">
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="relative h-56 overflow-hidden">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500/90 text-white text-xs font-semibold rounded-full">{post.category}</span>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
            <span>{post.readTime}</span>
            <span>{publishedDate}</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-orange-500 transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-neutral-400 text-sm leading-relaxed line-clamp-3 mb-5">{post.excerpt}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
              <span className="text-sm text-neutral-300">{post.author.name}</span>
            </div>
            <span className="text-sm text-orange-500 font-semibold group-hover:-translate-x-1 transition-transform">اقرأ الآن</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

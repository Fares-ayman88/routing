import { Link, Navigate, useParams } from "react-router-dom";
import PostCard from "../../components/PostCard/PostCard";
import { posts } from "../../Data/siteData";
import { formatArabicDate } from "../../utils/formatters";

export default function PostDetails() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return <Navigate to="/404" replace />;
  }

  const publishedDate = formatArabicDate(post.date);
  const contentBlocks = post.content.split("\n\n").filter(Boolean);

  const tableOfContents = contentBlocks
    .filter((block) => block.startsWith("## "))
    .map((block, index) => ({ id: `section-${index}`, title: block.replace("## ", "") }));

  const relatedPosts = posts
    .filter((item) => item.id !== post.id && item.category === post.category)
    .slice(0, 3);

  return (
    <article className="bg-[#0a0a0a] min-h-screen">
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/30 to-transparent" />

        <div className="absolute top-8 right-8 left-8">
          <nav className="inline-flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-md rounded-full text-sm border border-white/10">
            <Link to="/" className="text-white/70 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <span className="text-white/40">/</span>
            <Link to="/blog" className="text-white/70 hover:text-white transition-colors">
              المدونة
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-orange-400 font-medium truncate max-w-[200px]">{post.category}</span>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link
                to={`/blog?category=${post.category.toLowerCase()}`}
                className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-full hover:bg-orange-600 transition-colors"
              >
                {post.category}
              </Link>
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <span>{publishedDate}</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">{post.title}</h1>

            <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
              <img src={post.author.avatar} alt={post.author.name} className="w-14 h-14 rounded-full object-cover ring-2 ring-orange-500/50" />
              <div>
                <p className="font-bold text-white">{post.author.name}</p>
                <p className="text-sm text-white/60">{post.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          <div className="order-2 lg:order-1">
            <div className="p-6 bg-gradient-to-r from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 mb-10">
              <p className="text-lg text-neutral-200 leading-relaxed italic">"{post.excerpt}"</p>
            </div>

            <div className="prose-custom">
              {contentBlocks.map((block, index) => {
                if (block.startsWith("## ")) {
                  const sectionIndex = tableOfContents.findIndex((item) => item.title === block.replace("## ", ""));
                  return (
                    <h2 id={`section-${sectionIndex}`} key={`heading-${index}`}>
                      {block.replace("## ", "")}
                    </h2>
                  );
                }

                if (block.startsWith("- ")) {
                  return (
                    <ul key={`list-${index}`}>
                      {block
                        .split("\n")
                        .map((line) => line.replace(/^-\s/, ""))
                        .map((line) => (
                          <li key={`${index}-${line}`}>{line}</li>
                        ))}
                    </ul>
                  );
                }

                return <p key={`paragraph-${index}`}>{block}</p>;
              })}
            </div>

            <div className="mt-10 pt-8 border-t border-[#262626]">
              <h3 className="text-white font-bold mb-4">الوسوم</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/blog?category=${post.category.toLowerCase()}`}
                    className="tag"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="order-1 lg:order-2 space-y-6 lg:sticky lg:top-24 h-fit">
            <div className="bg-[#161616] border border-[#262626] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">محتويات المقال</h3>
              <ul className="space-y-3">
                {tableOfContents.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-neutral-400 hover:text-orange-500 transition-colors text-sm block">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#161616] border border-[#262626] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">معلومات سريعة</h3>
              <div className="space-y-3 text-sm">
                <p className="text-neutral-400">
                  <span className="text-neutral-300">الكاتب:</span> {post.author.name}
                </p>
                <p className="text-neutral-400">
                  <span className="text-neutral-300">التصنيف:</span> {post.category}
                </p>
                <p className="text-neutral-400">
                  <span className="text-neutral-300">وقت القراءة:</span> {post.readTime}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="py-16 border-t border-[#262626] bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 gap-3">
            <h2 className="text-2xl md:text-3xl font-bold text-white">مقالات ذات صلة</h2>
            <Link to="/blog" className="text-orange-500 hover:text-orange-400 font-medium">
              المزيد
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}


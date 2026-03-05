import { Link } from "react-router-dom";
import PostCard from "../../components/PostCard/PostCard";
import { categories, featuredPosts, latestPosts, siteInfo } from "../../Data/siteData";

const stats = [
  { value: "+50", label: "مقالة" },
  { value: "+10ألف", label: "قارئ" },
  { value: "4", label: "تصنيفات" },
  { value: "6", label: "كاتب" },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "-2s" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="section-label inline-flex items-center gap-2 mb-8 animate-slide-up">مرحباً بك في {siteInfo.name}</div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
              اكتشف <span className="gradient-text">فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
              <Link to="/blog" className="btn-primary inline-flex items-center justify-center gap-2 group">
                <span>استكشف المقالات</span>
              </Link>
              <Link to="/about" className="btn-secondary inline-flex items-center justify-center gap-2">
                <span>اعرف المزيد</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={stat.label} className="glass-card p-4 hover:scale-105 transition-transform duration-300" style={{ animationDelay: `${index * 100}ms` }}>
                  <p className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-neutral-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-label">مختارات المحرر</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">مقالات مميزة</h2>
            </div>
            <Link to="/blog" className="btn-secondary text-sm">
              عرض الكل
            </Link>
          </div>

          <div className="space-y-8">
            {featuredPosts.map((post, index) => (
              <PostCard key={post.id} post={post} featured index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="section-label">الأحدث</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">آخر المقالات</h2>
            </div>
            <Link to="/blog" className="text-orange-500 hover:text-orange-400 font-semibold">
              تصفح جميع المقالات
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111111] border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label">التصنيفات</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">اختَر مجالك</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/blog?category=${category.name.toLowerCase()}`}
                className="group p-6 bg-[#161616] border border-[#262626] rounded-2xl hover:border-orange-500/40 transition-all duration-300 text-center"
              >
                <h3 className="text-lg font-bold text-white group-hover:text-orange-500 transition-colors">{category.name}</h3>
                <p className="text-sm text-neutral-500 mt-2">{category.count} مقالات</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}


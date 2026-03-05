import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PostCard from "../../components/PostCard/PostCard";
import { categories, posts } from "../../Data/siteData";
import { normalizeArabicText } from "../../utils/formatters";

const POSTS_PER_PAGE = 6;

function buildPagination(currentPage, totalPages) {
  const pages = [];

  if (totalPages <= 5) {
    for (let page = 1; page <= totalPages; page += 1) pages.push(page);
    return pages;
  }

  if (currentPage <= 3) return [1, 2, 3, 4, "...", totalPages];
  if (currentPage >= totalPages - 2) return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

export default function Blog() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");

  const resultsRef = useRef(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchTerm]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch =
        activeCategory === "all" || normalizeArabicText(post.category) === normalizeArabicText(activeCategory);

      const keyword = normalizeArabicText(searchTerm);
      const textMatch =
        normalizeArabicText(post.title).includes(keyword) || normalizeArabicText(post.excerpt).includes(keyword);

      return categoryMatch && textMatch;
    });
  }, [activeCategory, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);
  const paginationItems = buildPagination(currentPage, totalPages);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6">مدونتنا</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
        </div>
      </div>

      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="ابحث في المقالات..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="input-dark w-full px-5 py-3 pr-12"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === "all"
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                    : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
                }`}
              >
                جميع المقالات
              </button>

              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setActiveCategory(category.name.toLowerCase())}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeCategory === category.name.toLowerCase()
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-2 bg-[#161616] p-1 rounded-xl border border-[#262626]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3 py-2 rounded-lg text-sm ${viewMode === "grid" ? "bg-orange-500 text-white" : "text-neutral-400"}`}
              >
                شبكة
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`px-3 py-2 rounded-lg text-sm ${viewMode === "list" ? "bg-orange-500 text-white" : "text-neutral-400"}`}
              >
                قائمة
              </button>
            </div>
          </div>
        </div>
      </div>

      <div ref={resultsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {paginatedPosts.length ? (
          <>
            <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-8"}>
              {paginatedPosts.map((post, index) => (
                <PostCard key={post.id} post={post} featured={viewMode === "list"} index={index} />
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <div className="flex items-center gap-2">
                {paginationItems.map((item, index) =>
                  item === "..." ? (
                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-neutral-500">
                      ...
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePageChange(item)}
                      className={`min-w-10 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === item ? "bg-orange-500 text-white" : "bg-[#161616] text-neutral-400 hover:text-white"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-[#161616] border border-[#262626] rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-4">لا توجد نتائج مطابقة</h2>
            <p className="text-neutral-400 mb-6">جرّب تغيير الفلاتر أو البحث بكلمات مختلفة.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchTerm("");
              }}
              className="btn-primary"
            >
              إعادة تعيين الفلاتر
            </button>
          </div>
        )}

        <div className="mt-12 text-center text-sm text-neutral-500">
          <Link to="/" className="text-orange-500 hover:text-orange-400">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}


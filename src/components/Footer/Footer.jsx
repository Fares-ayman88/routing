import { Link } from "react-router-dom";
import { categories, siteInfo } from "../../Data/siteData";

const quickLinks = [
  { name: "الرئيسية", path: "/" },
  { name: "المدونة", path: "/blog" },
  { name: "من نحن", path: "/about" },
  { name: "سياسة الخصوصية", path: "/privacy" },
  { name: "شروط الخدمة", path: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#262626] bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.4)_1px,transparent_1px)] bg-[size:60px_60px] opacity-50" />
      <div className="absolute -top-16 left-10 w-64 h-64 rounded-full bg-orange-500/10 blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">{siteInfo.name}</h3>
            <p className="text-neutral-400 leading-relaxed">{siteInfo.description}</p>
            <a href={`mailto:${siteInfo.email}`} className="inline-flex text-orange-500 hover:text-orange-400 font-medium transition-colors">
              {siteInfo.email}
            </a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">روابط سريعة</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-neutral-400 hover:text-orange-500 transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">التصنيفات</h4>
            <div className="space-y-2">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={`/blog?category=${category.name.toLowerCase()}`}
                  className="flex items-center justify-between text-neutral-400 hover:text-orange-500 transition-colors duration-300"
                >
                  <span>{category.name}</span>
                  <span className="text-xs text-neutral-600">{category.count}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">تابعنا</h4>
            <div className="space-y-2">
              {Object.entries(siteInfo.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-neutral-400 hover:text-orange-500 transition-colors duration-300 capitalize"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">© {new Date().getFullYear()} {siteInfo.name}. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors">الخصوصية</Link>
            <Link to="/terms" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors">الشروط</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


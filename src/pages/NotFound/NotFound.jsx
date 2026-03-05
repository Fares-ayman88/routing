import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center relative overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative text-center px-4 max-w-lg mx-auto">
        <div className="relative mb-6">
          <h1 className="text-[140px] md:text-[180px] font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 text-[140px] md:text-[180px] font-black text-orange-500/20 blur-2xl leading-none select-none pointer-events-none">
            404
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">عفواً! الصفحة غير موجودة</h2>
        <p className="text-neutral-400 mb-8 text-lg">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <Link to="/" className="btn-primary inline-flex items-center justify-center gap-2">
            الذهاب للرئيسية
          </Link>
          <Link to="/blog" className="btn-secondary inline-flex items-center justify-center gap-2">
            تصفح المقالات
          </Link>
        </div>

        <div className="pt-8 border-t border-[#262626]">
          <p className="text-sm text-neutral-500 mb-4">قد تجد هذه مفيدة:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/blog" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
              المدونة
            </Link>
            <span className="text-neutral-600">•</span>
            <Link to="/about" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
              من نحن
            </Link>
            <span className="text-neutral-600">•</span>
            <Link to="/privacy" className="text-orange-500 hover:text-orange-400 hover:underline font-medium">
              الخصوصية
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

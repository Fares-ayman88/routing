import { authors, siteInfo } from "../../Data/siteData";

const stats = [
  { value: "+2مليون", label: "قارئ شهرياً" },
  { value: "+500", label: "مقالة منشورة" },
  { value: "+50", label: "كاتب خبير" },
  { value: "+15", label: "تصنيف" },
];

const values = [
  {
    title: "الجودة أولاً",
    description: "محتوى مدروس ومكتوب بخبرة",
  },
  {
    title: "تركيز عملي",
    description: "أمثلة واقعية يمكنك تطبيقها اليوم",
  },
  {
    title: "المجتمع",
    description: "تعلم مع آلاف المصورين",
  },
  {
    title: "دائماً محدث",
    description: "أحدث الاتجاهات وأفضل الممارسات",
  },
];

export default function About() {
  return (
    <div className="bg-[#0a0a0a]">
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6">من نحن</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            مهمتنا هي <span className="gradient-text">الإلهام والتعليم</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-12">
            {siteInfo.description} نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((item) => (
              <div key={item.label} className="glass-card p-6">
                <div className="text-3xl font-bold gradient-text mb-1">{item.value}</div>
                <div className="text-sm text-neutral-500">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#111111] border-y border-[#262626]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">قيمنا</h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="group p-6 bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-300 text-center">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">{value.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">فريق الكُتّاب</h2>
            <p className="text-lg text-neutral-400">مجموعة من المصورين والخبراء يشاركونك خبراتهم العملية</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {authors.slice(0, 8).map((author) => (
              <div key={author.name} className="p-6 bg-[#161616] border border-[#262626] rounded-2xl text-center hover:border-orange-500/30 transition-colors">
                <img src={author.avatar} alt={author.name} className="w-20 h-20 mx-auto rounded-full object-cover ring-2 ring-[#262626] mb-4" />
                <h3 className="text-white font-bold mb-1">{author.name}</h3>
                <p className="text-sm text-neutral-500">{author.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


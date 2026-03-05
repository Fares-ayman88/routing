import { Link } from "react-router-dom";
import { siteInfo } from "../../Data/siteData";

const sections = [
  {
    title: "الموافقة على الشروط",
    content: `بالوصول أو استخدام ${siteInfo.name}، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.`,
  },
  {
    title: "رخصة الاستخدام",
    content: `يُمنح الإذن للوصول المؤقت إلى المواد على موقع ${siteInfo.name} للعرض الشخصي غير التجاري فقط. هذا منح ترخيص وليس نقل ملكية.`,
    itemsLabel: "بموجب هذا الترخيص لا يجوز لك:",
    items: [
      "تعديل أو نسخ المواد",
      "استخدام المواد لأي غرض تجاري أو للعرض العام",
      "محاولة فك أو عكس هندسة أي برنامج على الموقع",
      "إزالة أي حقوق نشر أو علامات ملكية من المواد",
      "نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر",
    ],
  },
  {
    title: "إخلاء المسؤولية",
    content: `المواد الموجودة على موقع ${siteInfo.name} مقدمة على أساس "كما هي". ${siteInfo.name} لا يقدم أي ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.`,
  },
  {
    title: "القيود",
    content: `في أي حال من الأحوال، لن يكون ${siteInfo.name} أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.`,
  },
  {
    title: "محتوى المستخدم",
    content:
      "إذا نشرت محتوى على موقعنا (مثل التعليقات)، فإنك تمنحنا ترخيصاً غير حصري وعالمي ومجاني لاستخدام هذا المحتوى وإعادة إنتاجه وتعديله وتوزيعه.",
    itemsLabel: "يجب ألا يكون محتواك:",
    items: [
      "أن يكون تشهيرياً أو فاحشاً أو مسيئاً",
      "انتهاك حقوق الملكية الفكرية للآخرين",
      "احتواء فيروسات أو أكواد ضارة",
      "انتهاك أي قوانين أو لوائح معمول بها",
      "الإعلان عن منتجات أو خدمات غير مصرح بها",
    ],
  },
  {
    title: "التعديلات",
    content: `قد يراجع ${siteInfo.name} شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.`,
  },
];

export default function Terms() {
  return (
    <div className="bg-[#0a0a0a]">
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-yellow-500/20 rounded-full blur-[100px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <span className="text-neutral-600">/</span>
            <span className="text-orange-500 font-medium">شروط الخدمة</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">شروط الخدمة</h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 mb-12">
          <h3 className="font-semibold text-yellow-500 mb-1">إشعار مهم</h3>
          <p className="text-yellow-300/80 text-sm">يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا.</p>
        </div>

        <div className="space-y-12">
          {sections.map((section, index) => (
            <section key={section.title} className="group">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
                  {index + 1}
                </span>
                {section.title}
              </h2>

              <div className="pr-11">
                {section.content && <p className="text-neutral-400 leading-relaxed mb-4">{section.content}</p>}

                {section.items && (
                  <>
                    {section.itemsLabel && <p className="text-neutral-300 font-medium mb-3">{section.itemsLabel}</p>}
                    <ul className="space-y-2">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-neutral-400">
                          <span className="w-2 h-2 rounded-full bg-red-400 mt-2" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </section>
          ))}

          <section className="group">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
                {sections.length + 1}
              </span>
              معلومات الاتصال
            </h2>
            <div className="pr-11">
              <p className="text-neutral-400 leading-relaxed mb-4">إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا:</p>
              <a href={`mailto:${siteInfo.email}`} className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium">
                {siteInfo.email}
              </a>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-[#262626]">
          <p className="text-neutral-500 text-sm text-center">
            باستخدام موقعنا، فإنك توافق على شروط الخدمة هذه. انظر أيضاً{" "}
            <Link to="/privacy" className="text-orange-500 hover:text-orange-400 font-medium">
              سياسة الخصوصية
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}


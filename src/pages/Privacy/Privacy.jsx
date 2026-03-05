import { Link } from "react-router-dom";
import { siteInfo } from "../../Data/siteData";

const sections = [
  {
    title: "مقدمة",
    content:
      "مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.",
  },
  {
    title: "المعلومات التي نجمعها",
    items: [
      { label: "بيانات الهوية", desc: "تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه." },
      { label: "بيانات الاتصال", desc: "تشمل عنوان البريد الإلكتروني." },
      { label: "البيانات التقنية", desc: "تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل." },
      { label: "بيانات الاستخدام", desc: "تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا." },
    ],
  },
  {
    title: "كيف نستخدم معلوماتك",
    items: [
      "لتقديم خدمتنا والحفاظ عليها",
      "لإخطارك بالتغييرات في خدمتنا",
      "لتقديم دعم العملاء",
      "لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا",
      "لمراقبة استخدام خدمتنا",
      "لاكتشاف ومنع ومعالجة المشاكل التقنية",
    ],
  },
  {
    title: "ملفات تعريف الارتباط",
    content:
      "نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء موقعنا.",
  },
  {
    title: "أمان البيانات",
    content:
      "لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى بياناتك الشخصية لأولئك الذين لديهم حاجة عملية للمعرفة.",
  },
  {
    title: "حقوقك",
    items: [
      "طلب الوصول إلى بياناتك الشخصية",
      "طلب تصحيح بياناتك الشخصية",
      "طلب مسح بياناتك الشخصية",
      "الاعتراض على معالجة بياناتك الشخصية",
      "طلب تقييد معالجة بياناتك الشخصية",
      "الحق في سحب الموافقة",
    ],
  },
];

export default function Privacy() {
  return (
    <div className="bg-[#0a0a0a]">
      <header className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[100px]" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm mb-8">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">
              الرئيسية
            </Link>
            <span className="text-neutral-600">/</span>
            <span className="text-orange-500 font-medium">سياسة الخصوصية</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">سياسة الخصوصية</h1>
          <p className="text-neutral-400 text-lg">آخر تحديث: 15 يناير 2026</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 mb-12">
          <h3 className="font-semibold text-orange-500 mb-1">خصوصيتك تهمنا</h3>
          <p className="text-orange-300/80 text-sm">نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه.</p>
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
                {section.content && <p className="text-neutral-400 leading-relaxed">{section.content}</p>}

                {section.items && (
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li key={typeof item === "string" ? item : item.label} className="flex items-start gap-3 text-neutral-400">
                        <span className="w-2 h-2 rounded-full bg-orange-500 mt-2" />
                        {typeof item === "string" ? (
                          <span>{item}</span>
                        ) : (
                          <span>
                            <strong className="text-white">{item.label}:</strong> {item.desc}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="group">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-orange-500 to-yellow-500 text-white text-sm font-bold rounded-lg">
                {sections.length + 1}
              </span>
              تواصل معنا
            </h2>
            <div className="pr-11">
              <p className="text-neutral-400 leading-relaxed mb-4">إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:</p>
              <a href={`mailto:${siteInfo.email}`} className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 font-medium">
                {siteInfo.email}
              </a>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-[#262626]">
          <p className="text-neutral-500 text-sm text-center">
            باستخدام موقعنا، فإنك توافق على سياسة الخصوصية هذه. انظر أيضاً{" "}
            <Link to="/terms" className="text-orange-500 hover:text-orange-400 font-medium">
              شروط الخدمة
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}


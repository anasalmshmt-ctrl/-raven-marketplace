const categories = [
  { icon: "✦", name: "العطور", note: "عطور مختارة بعناية" },
  { icon: "◈", name: "الجمال والعناية", note: "كل ما يكمل أناقتك" },
  { icon: "◇", name: "الأزياء", note: "أسلوبك يبدأ من هنا" },
  { icon: "⌚", name: "الساعات والإكسسوارات", note: "تفاصيل تصنع الفرق" },
  { icon: "◌", name: "الأحذية والحقائب", note: "أناقة في كل خطوة" },
  { icon: "▣", name: "الإلكترونيات", note: "تقنية لحياتك اليومية" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0e0a0a] text-[#f2e9df]" dir="rtl">
      <div className="border-b border-white/10 bg-[#4a0a0e] px-4 py-2 text-center text-xs tracking-wide text-[#f2e9df]">
        رافن — كل ما تحتاجه... في مكان واحد
      </div>
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
        <a href="/" className="text-2xl font-bold tracking-[0.18em] text-[#c9a46a]">RAVEN</a>
        <nav className="hidden items-center gap-7 text-sm text-[#d7c9bd] md:flex">
          <a href="#categories" className="transition hover:text-[#c9a46a]">الأقسام</a>
          <a href="#about" className="transition hover:text-[#c9a46a]">عن رافن</a>
          <a href="#contact" className="transition hover:text-[#c9a46a]">تواصل معنا</a>
        </nav>
        <a href="#categories" className="rounded-full border border-[#c9a46a]/50 px-4 py-2 text-xs text-[#c9a46a] transition hover:bg-[#c9a46a] hover:text-[#0e0a0a]">اكتشف المتجر</a>
      </header>

      <section className="relative overflow-hidden border-y border-white/10">
        <div className="pointer-events-none absolute -left-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#4a0a0e]/50 blur-[110px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-[#c9a46a]">تجربة تسوّق مختلفة</p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.45] md:text-6xl">
              اختياراتك الراقية،<br /><span className="text-[#c9a46a]">في وجهة واحدة.</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-8 text-[#b8aaa0] md:text-base">
              اكتشف عالماً يجمع العطور والأزياء والجمال والتقنية، بتجربة تسوّق صُممت لتناسب ذوقك.
            </p>
            <a href="#categories" className="mt-9 inline-flex rounded-full bg-[#c9a46a] px-7 py-3 text-sm font-semibold text-[#0e0a0a] transition hover:bg-[#e0c18c]">تسوّق الآن <span className="mr-3">←</span></a>
          </div>
          <div className="relative mx-auto flex aspect-[5/4] w-full max-w-xl items-center justify-center">
            <div className="absolute inset-8 rotate-[-8deg] rounded-[2rem] border border-[#c9a46a]/20 bg-gradient-to-br from-[#4a0a0e]/80 via-[#1b1010] to-[#0e0a0a]" />
            <div className="absolute inset-14 rotate-[5deg] rounded-[2rem] border border-white/10" />
            <div className="relative text-center">
              <div className="mb-4 text-7xl text-[#c9a46a]">✦</div>
              <div className="text-5xl font-semibold tracking-[0.22em] text-[#f2e9df]">RAVEN</div>
              <div className="mt-4 text-xs tracking-[0.35em] text-[#c9a46a]">LUXURY MARKETPLACE</div>
              <div className="mx-auto mt-7 h-px w-24 bg-[#c9a46a]/60" />
              <p className="mt-5 text-sm text-[#b8aaa0]">كل ما تحتاجه... في مكان واحد</p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-[0.25em] text-[#c9a46a]">اكتشف رافن</p>
            <h2 className="text-3xl font-semibold">تسوّق حسب القسم</h2>
          </div>
          <span className="hidden text-xs text-[#8f8178] sm:block">وجهتك لكل اختياراتك</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <a key={category.name} href="#contact" className="group rounded-2xl border border-white/10 bg-[#171111] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c9a46a]/50 hover:bg-[#211515]">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-3xl text-[#c9a46a]">{category.icon}</span>
                <span className="text-xs text-[#76665c]">0{index + 1}</span>
              </div>
              <h3 className="text-lg font-semibold">{category.name}</h3>
              <p className="mt-2 text-sm text-[#9f9187]">{category.note}</p>
              <div className="mt-6 text-xs text-[#c9a46a]">استكشف القسم ←</div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-[#140d0e]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-3">
          <div><div className="mb-3 text-2xl text-[#c9a46a]">✧</div><h3 className="font-semibold">اختيارات متنوعة</h3><p className="mt-2 text-sm leading-7 text-[#9f9187]">أقسام متعددة تجمع احتياجاتك في مكان واحد.</p></div>
          <div><div className="mb-3 text-2xl text-[#c9a46a]">◇</div><h3 className="font-semibold">تجربة سهلة</h3><p className="mt-2 text-sm leading-7 text-[#9f9187]">تصفح واضح وتجربة مصممة لتكون بسيطة ومريحة.</p></div>
          <div><div className="mb-3 text-2xl text-[#c9a46a]">⌖</div><h3 className="font-semibold">وجهة واحدة</h3><p className="mt-2 text-sm leading-7 text-[#9f9187]">كل ما تحتاجه... في مكان واحد.</p></div>
        </div>
      </section>
      <footer id="contact" className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 text-center text-xs text-[#8f8178]">
        <div className="text-lg font-semibold tracking-[0.2em] text-[#c9a46a]">RAVEN</div>
        <p>كل ما تحتاجه... في مكان واحد</p>
        <p>© {new Date().getFullYear()} RAVEN. جميع الحقوق محفوظة.</p>
      </footer>
    </main>
  );
}

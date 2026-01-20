import React, { useState, useEffect } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Menu Navbar - Link disesuaikan dengan ID section
  const menuLinks = [
    { name: "Home", link: "#home", id: "home" },
    { name: "Services", link: "#services", id: "services" },
    { name: "About", link: "#about", id: "about" },
    { name: "Pricing", link: "#pricing", id: "pricing" },
    { name: "Contact", link: "#contact", id: "contact" },
  ];

  // Logika untuk mendeteksi scroll dan memindahkan garis bawah navbar
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2, // Jalankan jika 20% section terlihat
      rootMargin: "0px 0px -20% 0px", // Trigger sedikit sebelum benar-benar sampai atas
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // 1. LOGIKA ANIMASI ELEMEN
        const animElements =
          entry.target.querySelectorAll(".animate-on-scroll");
        if (entry.isIntersecting) {
          animElements.forEach((el) => el.classList.add("show-element"));

          // 2. LOGIKA UPDATE MENU NAVBAR (PENTING!)
          setActiveSection(entry.target.id);
        } else {
          animElements.forEach((el) => el.classList.remove("show-element"));
        }
      });
    }, observerOptions);

    // Ambil semua element section yang punya ID
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/*Navigasi Utama*/}
      <nav className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <div className="text-2xl font-bold text-emerald-600 px-10 py-6">
            Equill<span className="text-slate-800">Devv</span>
          </div>

          {/* Hamberger Menu*/}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="block md:hidden text-slate-800 focus:outline-none pr-10"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>

          {/* Desktop Menu */}
          <ul className="hidden md:flex flex-1 justify-center px-10 py-6 gap-8">
            {menuLinks.map((item, index) => (
              <li key={index} className="relative group">
                <a
                  href={item.link}
                  className={`transition-colors font-medium ${
                    activeSection === item.id
                      ? "text-emerald-600"
                      : "text-slate-600 hover:text-emerald-600"
                  }`}
                >
                  {item.name}
                </a>
                {/* Garis Bawah Navbar */}
                <div
                  className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-600 transition-all duration-300 ${
                    activeSection === item.id
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></div>
              </li>
            ))}
          </ul>

          <div className="hidden md:block px-10 py-6 invisible">EquillDevv</div>
        </div>

        {/* Mobile Menu*/}
        <div
          className={`${isOpen ? "block" : "hidden"} md:hidden bg-white border-t border-slate-100 px-10 py-6 absolute w-full shadow-lg z-50`}
        >
          <ul className="flex flex-col gap-4">
            {menuLinks.map((item, index) => (
              <li key={index}>
                <a
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  className={`font-medium block ${activeSection === item.id ? "text-emerald-600" : "text-slate-600"}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Home Section */}
      <section
        id="home"
        className="relative px-10 py-20 md:py-32 bg-white overflow-hidden min-h-screen flex items-center"
      >
        {/* 1. Dot Grid Pattern (Background Tekstur) */}
        <div
          className="absolute inset-0 opacity-[0.40]"
          style={{
            backgroundImage: "radial-gradient(#10b981 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        ></div>

        {/* 2. Blobs yang sudah ada */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-emerald-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob delay-2000"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Sisi Kiri: Teks (Tetap sama) */}
            <div className="flex flex-col items-start text-left max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight hidden-element animate-on-scroll">
                Jasa Pembuatan Website <br />
                <span className="text-emerald-600 font-black italic">
                  Profesional & Modern
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 hidden-element animate-on-scroll delay-300">
                EquillDevv membangun solusi digital yang membantu bisnis Anda
                tumbuh lebih cepat dengan desain eksklusif dan performa tinggi.
              </p>
              <div className="mt-10 hidden-element animate-on-scroll delay-500">
                <a
                  href="#pricing"
                  className="inline-block bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 cursor-pointer animate-kedut"
                >
                  Order Sekarang!!
                </a>
              </div>
            </div>

            {/* Sisi Kanan: Elemen Baru (Browser Mockup Melayang) */}
            <div className="hidden md:block w-full max-w-md hidden-element animate-on-scroll delay-700">
              <div className="relative animate-blob">
                {" "}
                {/* Membuat gambar bergerak pelan naik turun */}
                {/* Efek Bayangan Belakang */}
                <div className="absolute inset-0 bg-emerald-500 rounded-2xl blur-2xl opacity-20 transform rotate-6"></div>
                {/* Kotak Browser Mockup */}
                <div className="relative bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
                  {/* Toolbar Browser */}
                  <div className="bg-slate-800 px-4 py-3 flex gap-1.5 border-b border-slate-700">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  {/* Isi 'Website' di dalam Mockup */}
                  <div className="p-6 space-y-4">
                    <div className="h-4 w-2/3 bg-slate-700 rounded"></div>
                    <div className="h-32 w-full bg-emerald-600/20 rounded-lg border border-emerald-500/30 flex items-center justify-center">
                      <div className="text-emerald-500 font-mono text-xs">
                        {"<EquillDevv />"}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-10 bg-slate-800 rounded"></div>
                      <div className="h-10 bg-slate-800 rounded"></div>
                      <div className="h-10 bg-slate-800 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-24 bg-emerald-600 px-6 md:px-10 relative overflow-hidden"
      >
        {/* Dekorasi Background Abstrak */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-emerald-900/30 rounded-full blur-[100px]"></div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header yang lebih dinamis */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-emerald-200 font-bold tracking-widest uppercase text-sm mb-3 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-emerald-200"></span> Our
                Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                Layanan yang Mendorong <br />
                <span className="text-emerald-900/40">Pertumbuhan Bisnis.</span>
              </h3>
            </div>
            <p className="text-emerald-50 md:max-w-xs text-sm leading-relaxed border-l-2 border-emerald-400/30 pl-4">
              Kami menggabungkan estetika dengan performa teknis untuk
              menciptakan pengalaman digital yang tak terlupakan.
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Jasa 1 */}
            <div className="md:col-span-8 group relative bg-white rounded-[2rem] p-10 overflow-hidden shadow-2xl hover:shadow-emerald-900/40 transition-all duration-500 hidden-element animate-on-scroll">
              <div className="relative z-10">
                <span className="text-6xl font-black text-emerald-50 absolute -top-6 -right-2 transition-colors group-hover:text-emerald-100">
                  01
                </span>
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-200">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <h4 className="text-3xl font-bold text-slate-900 mb-4">
                  Web Development
                </h4>
                <p className="text-slate-600 max-w-md text-lg">
                  Membangun ekosistem digital yang kuat dengan teknologi terbaru
                  seperti React, Next.js, dan optimasi kecepatan ekstrem.
                </p>
                <div className="mt-8 flex gap-3 text-xs font-bold uppercase tracking-wider text-emerald-600">
                  <span className="px-3 py-1 bg-emerald-50 rounded-full italic">
                    #FastPerformance
                  </span>
                  <span className="px-3 py-1 bg-emerald-50 rounded-full italic">
                    #SEOReady
                  </span>
                </div>
              </div>
            </div>

            {/* Jasa 2 */}
            <div className="md:col-span-4 group bg-slate-900 rounded-[2rem] p-10 relative overflow-hidden hover:-translate-y-2 transition-all duration-500 hidden-element animate-on-scroll delay-300">
              <span className="text-6xl font-black text-white/5 absolute -top-6 -right-2">
                02
              </span>
              <div className="w-14 h-14 bg-white/10 text-emerald-400 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm border border-white/10">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                  />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">
                UI/UX Design
              </h4>
              <p className="text-slate-400">
                Riset mendalam untuk menciptakan antarmuka yang tidak hanya
                cantik, tapi juga fungsional.
              </p>
            </div>

            {/* Jasa 3 */}
            <div className="md:col-span-5 group bg-white rounded-[2rem] p-10 relative overflow-hidden shadow-xl hidden-element animate-on-scroll">
              <span className="text-6xl font-black text-emerald-50 absolute -top-6 -right-2">
                03
              </span>
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-slate-900 mb-2">
                E-Commerce
              </h4>
              <p className="text-slate-600">
                Transformasi toko fisik Anda menjadi mesin penjualan otomatis
                24/7.
              </p>
            </div>

            {/* Jasa 4 */}
            <div className="md:col-span-7 group bg-emerald-500 rounded-[2rem] p-10 relative overflow-hidden border border-emerald-400 hidden-element animate-on-scroll delay-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold text-emerald-900 mb-2 font-mono italic">
                    And More...
                  </h4>
                  <p className="text-emerald-900/70 max-w-xs">
                    Maintenance, SEO Audit, Speed Optimization, & Cloud Hosting.
                  </p>
                </div>
                <button className="bg-emerald-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-800 transition-all self-start">
                  Lihat Semua
                </button>
              </div>
              {/* Dekorasi lingkaran di dalam kartu */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-400 rounded-full blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-24 overflow-hidden bg-white">
        {/* Efek Abstrak Background */}
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
          {/* Bentuk Emerald Abstrak di sisi Kanan */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600 hidden md:block transform skew-x-[-12deg] translate-x-20"></div>
          {/* Glow tambahan agar transisi Putih ke Emerald lebih halus */}
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-emerald-200/50 rounded-full blur-[120px] -translate-y-1/2"></div>
        </div>

        <div className="max-w-6xl mx-auto px-10 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            {/* Sisi Kiri: Alasan (Why Us) */}
            <div className="w-full md:w-1/2 hidden-element animate-on-scroll">
              <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-3">
                About EquillDevv
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-8">
                Mengapa Bisnis Anda <br /> Butuh Sentuhan Kami?
              </h3>

              {/* List Alasan */}
              <div className="space-y-8">
                {[
                  {
                    title: "Performa Tanpa Kompromi",
                    desc: "Website yang lambat membunuh bisnis. Kami menjamin skor kecepatan tinggi (90+) di Google PageSpeed.",
                    icon: "⚡",
                  },
                  {
                    title: "Desain yang Menjual",
                    desc: "Bukan sekadar cantik, kami mendesain UI/UX yang fokus pada konversi pengunjung menjadi pelanggan.",
                    icon: "🎨",
                  },
                  {
                    title: "Keamanan Berlapis",
                    desc: "Setiap baris kode kami tulis dengan standar keamanan tinggi untuk menjaga data bisnis Anda tetap aman.",
                    icon: "🛡️",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 text-2xl flex items-center justify-center rounded-2xl group-hover:bg-emerald-600 group-hover:scale-110 transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sisi Kanan: Visual (Berada di atas area Emerald) */}
            <div className="w-full md:w-1/2 hidden-element animate-on-scroll delay-500">
              <div className="relative">
                {/* Card Melayang 1 */}
                <div className="bg-white p-6 rounded-3xl shadow-2xl border border-emerald-50 mb-6 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold">
                      100%
                    </div>
                    <p className="font-bold text-slate-800 italic uppercase text-sm">
                      Customer Satisfaction
                    </p>
                  </div>
                  <p className="text-slate-500 text-sm">
                    "EquillDevv mengubah cara kami berinteraksi dengan pelanggan
                    secara digital."
                  </p>
                </div>

                {/* Card Melayang 2 - Lebih Besar */}
                <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border border-white/10 ml-12 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <h4 className="text-white font-bold text-2xl mb-2 italic">
                    Custom Solution
                  </h4>
                  <p className="text-emerald-400 text-sm mb-6">
                    #BuiltFromScratch
                  </p>
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full border-2 border-slate-900 bg-emerald-500 flex items-center justify-center text-[10px] font-bold text-white"
                      >
                        USER
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center text-[10px] font-bold text-white">
                      +50
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16 hidden-element animate-on-scroll">
            <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-3">
              Pricing Plan
            </h2>
            <h3 className="text-4xl font-black text-slate-900">
              Investasi Digital Terbaik
            </h3>
            <p className="text-slate-500 mt-4">
              Pilih paket yang paling sesuai dengan skala bisnis Anda.
            </p>
          </div>

          {/* Grid Kartu Harga */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Landing Page (Starter)",
                price: "750rb",
                originalPrice: "1.2jt",
                description:
                  "Solusi hemat untuk UMKM atau Personal Brand. Fokus pada satu halaman yang menjual.",
                features: [
                  "1 Halaman Utama",
                  "Desain Responsive",
                  "Tombol Chat WhatsApp",
                  "Setup SEO Dasar",
                  "Free SSL & Hosting (Thn 1)",
                ],
                renewal: "350rb",
                recommended: false,
              },
              {
                name: "Company Profile",
                price: "1.5jt",
                originalPrice: "2.5jt",
                description:
                  "Website multi-halaman untuk perusahaan yang ingin terlihat lebih kredibel dan profesional.",
                features: [
                  "Hingga 5 Halaman",
                  "Email Bisnis (@nama-web)",
                  "Google Maps & Kontak",
                  "CMS (Bisa Edit Konten)",
                  "Free Domain .com (Thn 1)",
                ],
                renewal: "500rb",
                recommended: true,
              },
              {
                name: "Custom System",
                price: "3.5jt+",
                originalPrice: "5jt+",
                description:
                  "Sistem website kustom seperti E-Commerce atau Dashboard Internal sesuai kebutuhan unik.",
                features: [
                  "Full Custom Fitur",
                  "Database Integrasi",
                  "Keamanan Berlapis",
                  "Dashboard Admin",
                  "Maintenance Prioritas",
                ],
                renewal: "Mulai 750rb",
                recommended: false,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-[2.5rem] transition-all duration-500 hidden-element animate-on-scroll ${
                  plan.recommended
                    ? "bg-slate-900 text-white scale-105 shadow-2xl z-10 border-4 border-emerald-500"
                    : "bg-white text-slate-900 shadow-xl border border-slate-100"
                }`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {plan.recommended && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Paling Laris
                  </span>
                )}

                <h4 className="text-xl font-bold mb-1">{plan.name}</h4>
                <p
                  className={`text-xs mb-4 leading-relaxed ${plan.recommended ? "text-slate-400" : "text-slate-500"}`}
                >
                  {plan.description}
                </p>

                <div className="flex flex-col mb-8">
                  <span
                    className={`text-sm line-through opacity-50 ${plan.recommended ? "text-slate-300" : "text-slate-500"}`}
                  >
                    {plan.originalPrice}
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-emerald-500">
                      {plan.price}
                    </span>
                    <span
                      className={
                        plan.recommended ? "text-slate-400" : "text-slate-500"
                      }
                    >
                      /project
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-left"
                    >
                      <svg
                        className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/6281358726311?text=Halo%20EquillDevv,%20saya%20mau%20order%20paket%20${plan.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 mb-4 ${
                    plan.recommended
                      ? "bg-emerald-500 text-white hover:bg-emerald-400"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  Order Sekarang
                </a>

                <div
                  className={`text-center py-3 px-4 rounded-xl text-[11px] border ${
                    plan.recommended
                      ? "bg-white/5 border-white/10 text-slate-400"
                      : "bg-slate-50 border-slate-100 text-slate-500"
                  }`}
                >
                  Biaya perpanjangan tahun berikutnya: <br />
                  <span className="font-bold text-emerald-500">
                    ± Rp {plan.renewal} / tahun
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo & Benefits Section */}
      <section
        id="contact"
        className="py-24 bg-white px-6 md:px-10 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          {/* Banner Promo Utama */}
          <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row hidden-element animate-on-scroll border border-slate-800">
            {/* Sisi Kiri: Promo Label */}
            <div className="w-full md:w-5/12 bg-emerald-600 p-12 text-white relative flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-6">
                <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold tracking-tighter uppercase">
                  Limited Offer
                </span>
              </div>

              <h3 className="text-5xl font-black mb-4 italic leading-none">
                PROMO <br />
                AWAL TAHUN!
              </h3>
              <p className="text-emerald-100 text-lg mb-8">
                Dapatkan potongan harga{" "}
                <span className="font-bold text-white underline">20%</span>{" "}
                untuk semua paket pembuatan website.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Tersisa 3 Slot</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Free Premium Domain & Cloud Hosting (1st Year)
                  </span>
                </div>
              </div>
            </div>

            {/* Sisi Kanan: Keunggulan (Grid) */}
            <div className="w-full md:w-7/12 p-12 bg-slate-900">
              <h4 className="text-white text-2xl font-bold mb-8 flex items-center gap-3">
                Kenapa Harus Sekarang?
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div>
                  <h5 className="text-emerald-400 font-bold mb-2">
                    🚀 Pengerjaan Express
                  </h5>
                  <p className="text-slate-400 text-sm">
                    Website jadi dalam 3-5 hari kerja tanpa mengurangi kualitas
                    desain.
                  </p>
                </div>
                <div>
                  <h5 className="text-emerald-400 font-bold mb-2">
                    📱 Mobile First
                  </h5>
                  <p className="text-slate-400 text-sm">
                    Tampilan sempurna di semua gadget, dari smartphone hingga
                    tablet.
                  </p>
                </div>
                <div>
                  <h5 className="text-emerald-400 font-bold mb-2">
                    🔍 SEO Friendly
                  </h5>
                  <p className="text-slate-400 text-sm">
                    Website mudah ditemukan di Google sehingga bisnis lebih
                    cepat dikenal.
                  </p>
                </div>
                <div>
                  <h5 className="text-emerald-400 font-bold mb-2">
                    🛠️ Support 24/7
                  </h5>
                  <p className="text-slate-400 text-sm">
                    Tim teknis kami siap membantu kapan pun Anda butuh bantuan.
                  </p>
                </div>
              </div>

              {/* Call to Action Utama */}
              <a
                href="https://wa.me/6281358726311?text=Halo%20EquillDevv,%20saya%20mau%20klaim%20Promo%20Awal%20Tahun%20nya!"
                target="_blank"
                className="w-full bg-white text-slate-950 font-black py-5 rounded-2xl hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center gap-3 group shadow-xl"
              >
                KLAIM PROMO VIA WHATSAPP
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center border-t border-slate-100 pt-10 pb-5">
          <p className="text-slate-400 text-sm">
            © 2026 EquillDevv. All Rights Reserved.
          </p>
        </footer>
      </section>
    </div>
  );
}

export default App;

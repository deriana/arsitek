export default function About() {
  const features = [
    'Harga transparan & kalkulasi RAB terperinci',
    'Tim arsitek & insinyur teknik profesional',
    'Garansi struktur & material berkualitas',
    'Legalitas resmi NIB & KBLI 74120 / 41019',
  ];

  const rightCards = [
    {
      icon: 'fa-key',
      title: 'Solusi Turnkey (Design & Build)',
      desc: 'Layanan terintegrasi mulai dari perancangan konsep, perizinan, hingga serah terima kunci.',
    },
    {
      icon: 'fa-microchip',
      title: 'Teknologi & Presisi Struktur',
      desc: 'Menggunakan material baja WF/H-Beam dan metode engineering terkini.',
    },
    {
      icon: 'fa-leaf',
      title: 'Efisiensi Biaya & Daya Tahan',
      desc: 'Desain hemat energi, sirkulasi udara optimal, dan ketahanan struktur jangka panjang.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-modo-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Text Column */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs uppercase font-semibold tracking-wider text-neutral-500 block">Tentang Perusahaan</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-modo-dark leading-tight">
                Mengapa Memilih Sekawan Steel Design
              </h2>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Kami menghadirkan standar konstruksi dan arsitektur modern berlisensi resmi, memastikan setiap detail proyek dari perancangan awal hingga finishing fisik berjalan presisi, transparan, dan tepat waktu.
              </p>
              <div className="space-y-2.5 pt-2 text-xs font-medium text-neutral-700">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <i className="fa-solid fa-check-circle text-modo-gold text-sm"></i>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 bg-modo-dark hover:bg-neutral-800 text-white font-bold text-xs px-6 py-3.5 rounded-full transition shadow-md"
              >
                <span>Diskusi Proyek Dengan Tim Kami</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </a>
            </div>
          </div>

          {/* Center Image */}
          <div className="lg:col-span-4 min-h-[300px] lg:min-h-full rounded-3xl overflow-hidden shadow-lg relative group border border-neutral-300">
            <img
              src="/images/center.png"
              alt="Arsitektur Modern Sekawan Steel Design"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          {/* Right Feature Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            {rightCards.map((card) => (
              <div key={card.title} className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-modo-gold font-bold text-lg flex-shrink-0">
                  <i className={`fa-solid ${card.icon}`}></i>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-modo-dark text-sm">{card.title}</h4>
                  <p className="text-xs text-neutral-500">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { companyProfile } from '../data/companyData';

export default function Hero() {
  const quickCards = [
    { title: 'Design & Build', desc: 'Rancangan 3D, DED Arsitektur & Pembangunan' },
    { title: 'Konstruksi Baja', desc: 'Fabrikasi Gudang, Pabrik & Gedung WF/H-Beam' },
    { title: 'Instalasi MEP', desc: 'Mechanical, Electrical Utilitas & Lighting' },
    { title: 'Desain Interior', desc: 'Fit-out Kantor, Cafe, Karaoke & Hunian' },
  ];

  return (
    <section className="relative bg-modo-dark text-white pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden border-b border-neutral-800">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-35">
        <img
          src="/images/utama.png"
          alt="Sekawan Steel Design Architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-modo-dark via-modo-dark/70 to-modo-dark/40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Hero Title */}
        <div className="space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/80 border border-neutral-700 text-neutral-300 text-xs font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-modo-gold animate-pulse"></span>
            <span>Kontraktor & Desain Terdaftar Resmi NIB {companyProfile.nib}</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-none">
            SEKAWAN<br />
            <span className="gold-gradient-text">STEEL DESIGN.</span>
          </h1>

          <p className="text-neutral-300 text-base sm:text-xl font-normal leading-relaxed max-w-2xl">
            Konstruksi Pabrik & Gedung Rangka Baja, Layanan <span className="text-white font-semibold">Design & Build</span>, Instalasi Kelistrikan MEP, serta Fit-out <span className="text-white font-semibold">Interior Komersial & Residensial</span>.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#estimator"
              className="bg-white hover:bg-neutral-200 text-modo-dark font-bold px-7 py-3.5 rounded-full text-xs sm:text-sm transition flex items-center gap-3 group shadow-xl"
            >
              <span>Hitung Estimasi RAB</span>
              <div className="w-7 h-7 rounded-full bg-modo-dark text-white flex items-center justify-center group-hover:translate-x-0.5 transition">
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </div>
            </a>
            <a
              href="#portfolio"
              className="bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 text-white font-medium px-7 py-3.5 rounded-full text-xs sm:text-sm transition flex items-center gap-2"
            >
              <i className="fa-solid fa-cubes"></i>
              <span>Lihat Hasil Kerja</span>
            </a>
          </div>
        </div>

        {/* Quick Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          {quickCards.map((card) => (
            <div
              key={card.title}
              className="bg-[#1c1e21]/80 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-modo-gold/60 transition duration-300"
            >
              <div className="space-y-1">
                <h4 className="font-bold text-white text-sm">{card.title}</h4>
                <p className="text-xs text-neutral-400">{card.desc}</p>
              </div>
              <a
                href="#services"
                className="circle-btn bg-neutral-800 group-hover:bg-modo-gold text-neutral-300 group-hover:text-modo-dark"
              >
                <i className="fa-solid fa-arrow-up-right text-xs"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { companyProfile } from '../data/companyData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-modo-dark border-t border-neutral-800 py-12 text-neutral-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4 md:col-span-2">
              <a href="#" className="inline-block">
                <img src="/images/logo.png" alt="Sekawan Steel Design Logo" className="h-10 w-auto object-contain" />
              </a>
              <p className="text-neutral-400 text-xs max-w-sm leading-relaxed">
                Mitra terpercaya kontraktor rancang bangun, fabrikasi konstruksi baja, kelistrikan MEP, dan interior desain berlisensi resmi.
              </p>
              <div className="text-[11px] text-neutral-500 space-y-1">
                <p>NIB: {companyProfile.nib} | KBLI 74120 & 41019</p>
                <p>{companyProfile.sk}</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase mb-4 tracking-wider">Navigasi</h4>
              <ul className="space-y-2">
                {[['#about', 'Tentang Kami'], ['#services', 'Layanan Utama'], ['#legality', 'Legalitas Perusahaan'], ['#portfolio', 'Portofolio Proyek'], ['#estimator', 'Kalkulator RAB']].map(([href, label]) => (
                  <li key={href}><a href={href} className="hover:text-white transition">{label}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-xs uppercase mb-4 tracking-wider">Hubungi Kami</h4>
              <ul className="space-y-2">
                <li><i className="fa-brands fa-whatsapp text-green-500 me-2"></i>{companyProfile.phone1}</li>
                <li><i className="fa-brands fa-whatsapp text-green-500 me-2"></i>{companyProfile.phone2}</li>
                <li><i className="fa-solid fa-envelope me-2 text-modo-gold"></i>{companyProfile.email}</li>
                <li><i className="fa-solid fa-map-pin me-2 text-modo-gold"></i>Cianjur, Jawa Barat</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-900 text-center flex flex-col sm:flex-row justify-between items-center text-neutral-500 gap-4 text-[11px]">
            <p>&copy; 2025 - {year} {companyProfile.name}. All Rights Reserved.</p>
            <p>Contractor & Design | Cianjur - Jawa Barat</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${companyProfile.phone1_raw}?text=Halo%20Sekawan%20Steel%20Design,%20saya%20ingin%20bertanya%20mengenai%20layanan%20konstruksi/desain.`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition hover:scale-110 group"
      >
        <i className="fa-brands fa-whatsapp text-3xl"></i>
        <span className="absolute right-16 bg-modo-dark text-white text-xs font-semibold px-3.5 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition duration-300 border border-neutral-800 shadow-xl">
          Chat WhatsApp
        </span>
      </a>
    </>
  );
}

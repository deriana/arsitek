import { services } from '../data/companyData';

export default function Services() {
  return (
    <section id="services" className="py-20 bg-modo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase font-semibold tracking-wider text-neutral-500 block">Layanan Utama</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-modo-dark">Solusi Rancang Bangun & Konstruksi</h2>
          </div>
          <div>
            <a
              href="#estimator"
              className="bg-modo-dark hover:bg-neutral-800 text-white font-bold text-xs px-6 py-3 rounded-full transition shadow-sm inline-flex items-center gap-2"
            >
              <span>Simulasi RAB Layanan</span>
              <i className="fa-solid fa-calculator text-xs"></i>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-6 rounded-3xl border border-neutral-200 hover:border-neutral-400 transition duration-300 flex flex-col justify-between group shadow-sm"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-modo-dark text-modo-dark group-hover:text-modo-gold transition duration-300 flex items-center justify-center text-xl font-bold">
                  <i className={`fa-solid ${service.icon}`}></i>
                </div>
                <h3 className="text-lg font-bold text-modo-dark group-hover:text-modo-gold transition">{service.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{service.short_desc}</p>
                <ul className="text-xs text-neutral-600 space-y-2 pt-2 border-t border-neutral-100">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-modo-gold text-xs"></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

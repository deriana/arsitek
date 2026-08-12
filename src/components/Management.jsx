import { companyProfile } from '../data/companyData';

export default function Management() {
  const members = [
    {
      icon: 'fa-user-tie',
      role: 'Komisaris',
      name: companyProfile.commissioner,
      desc: 'Fokus pada presisi rancangan arsitektur, estetika ruang, & standar kualitas konstruksi.',
    },
    {
      icon: 'fa-user-gear',
      role: 'Direktur Utama',
      name: companyProfile.director,
      desc: 'Mengelola operasional fabrikasi baja, manajerial lapangan, & kontrol eksekusi fisik.',
    },
  ];

  return (
    <section className="py-20 bg-modo-bg border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-semibold tracking-wider text-modo-gold">Manajemen Perusahaan</span>
          <h2 className="text-3xl font-extrabold text-modo-dark">Pengurus Perusahaan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {members.map((m) => (
            <div key={m.role} className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-modo-dark text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                <i className={`fa-solid ${m.icon} text-modo-gold`}></i>
              </div>
              <div>
                <span className="text-xs text-modo-gold font-bold uppercase tracking-wider">{m.role}</span>
                <h3 className="text-lg font-bold text-modo-dark">{m.name}</h3>
                <p className="text-xs text-neutral-500 mt-1">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

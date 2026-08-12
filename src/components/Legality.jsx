import { companyProfile, kbliList } from '../data/companyData';

export default function Legality() {
  const certs = [
    {
      label: 'Nomor Induk Berusaha (NIB)',
      value: companyProfile.nib,
      desc: 'Sistem Perizinan Berusaha Terintegrasi Secara Elektronik (OSS RBA).',
    },
    {
      label: 'SK Kemenkumham RI',
      value: companyProfile.sk,
      desc: 'Akta Pendirian No. 16 oleh Notaris Frans Joseph Diningrat Fofid, S.H., S.E., M.Kn.',
    },
    {
      label: 'NPWP Perusahaan',
      value: companyProfile.npwp,
      desc: 'KPP Pratama Cianjur - Pengusaha Kena Pajak Terdaftar.',
    },
  ];

  return (
    <section id="legality" className="py-16 bg-white border-t border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-semibold tracking-wider text-modo-gold">Sertifikasi Resmi</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-modo-dark">Legalitas & Izin Berusaha Terdaftar</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((c) => (
            <div key={c.label} className="bg-modo-bg p-6 rounded-2xl border border-neutral-200 space-y-3">
              <div className="text-xs font-bold text-modo-gold uppercase">{c.label}</div>
              <div className="text-lg font-bold font-mono text-modo-dark">{c.value}</div>
              <p className="text-xs text-neutral-500">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {kbliList.map((k) => (
            <div key={k.code} className="bg-modo-dark text-white p-6 rounded-2xl border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-modo-gold font-bold uppercase">{k.code}</span>
                <span className="text-[11px] text-neutral-400">Sertifikat: {k.cert}</span>
              </div>
              <h4 className="font-bold text-base text-white">{k.title}</h4>
              <p className="text-xs text-neutral-300">{k.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

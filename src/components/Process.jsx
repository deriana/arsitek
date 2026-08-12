const STEPS = [
  { num: '01', title: 'Konsultasi awal', desc: 'Diskusi kebutuhan & survei lokasi langsung oleh tim teknis.' },
  { num: '02', title: 'Desain & RAB', desc: 'Pembuatan gambar 3D, DED, dan perincian RAB transparan.' },
  { num: '03', title: 'Fabrikasi baja', desc: 'Pengolahan & fabrikasi struktur baja presisi tinggi.' },
  { num: '04', title: 'Logistik site', desc: 'Pengiriman material & peralatan ke lokasi proyek secara aman.' },
  { num: '05', title: 'Pemasangan', desc: 'Perakitan struktur, sipil, & instalasi MEP di lapangan.' },
  { num: '06', title: 'Serah terima', desc: 'Inspeksi akhir, penyerahan dokumen, & garansi struktur.' },
];

export default function Process() {
  return (
    <section className="py-20 bg-modo-bg border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs uppercase font-semibold tracking-wider text-modo-gold">Alur Kerja</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-modo-dark">Tahapan Mudah Menuju Proyek Anda</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {STEPS.map((step) => (
            <div key={step.num} className="bg-white p-5 rounded-2xl border border-neutral-200 space-y-3 shadow-sm">
              <span className="text-2xl font-black text-neutral-300 font-mono">{step.num}</span>
              <h4 className="font-bold text-modo-dark text-sm">{step.title}</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

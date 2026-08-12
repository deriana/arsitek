import { useState, useEffect } from 'react';
import { companyProfile } from '../data/companyData';

const CATEGORIES = [
  { value: 850000, label: 'Instalasi MEP & Pekerjaan Elektrikal (Rp 850 Rb / m²)' },
  { value: 2200000, label: 'Desain & Renovasi Interior Perkantoran / Cafe (Rp 2,2 Jt / m²)' },
  { value: 2800000, label: 'Konstruksi Pabrik / Gudang Rangka Baja (Rp 2,8 Jt / m²)' },
  { value: 3500000, label: 'Desain & Pembangunan Rumah / Hunian (Rp 3,5 Jt / m²)' },
];

const GRADES = [
  { label: 'Standard', multiplier: 1.0 },
  { label: 'Premium', multiplier: 1.25 },
  { label: 'Luxury', multiplier: 1.5 },
];

export default function Estimator() {
  const [pricePerMeter, setPricePerMeter] = useState(850000);
  const [categoryLabel, setCategoryLabel] = useState(CATEGORIES[0].label);
  const [area, setArea] = useState(20);
  const [grade, setGrade] = useState(1.0);
  const [result, setResult] = useState('');
  const [waUrl, setWaUrl] = useState('#');

  useEffect(() => {
    let total = Math.round(pricePerMeter * area * grade);
    if (total > 100000000) total = 100000000;
    const formatted = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(total);
    setResult(formatted);

    const catName = categoryLabel.split('(')[0].trim();
    const msg = encodeURIComponent(
      `Halo CV. Sekawan Steel Design, saya ingin konsultasi estimasi biaya proyek:\n\n- Pekerjaan: ${catName}\n- Luas Area: ${area} m²\n- Estimasi RAB: ${formatted}\n\nMohon info survei lokasi & diskusi lanjutan.`
    );
    setWaUrl(`https://wa.me/${companyProfile.phone1_raw}?text=${msg}`);
  }, [pricePerMeter, area, grade, categoryLabel]);

  return (
    <section id="estimator" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-semibold tracking-wider text-modo-gold">Simulasi Anggaran</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-modo-dark">Kalkulator Estimasi Biaya Proyek (RAB)</h2>
          <p className="text-xs text-neutral-500">Hitung perkiraan biaya pembangunan atau desain secara instan dan akurat.</p>
        </div>

        <div className="bg-modo-dark text-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-neutral-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Inputs */}
            <div className="space-y-6">
              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-neutral-300 uppercase mb-2">1. Opsi Jenis Pekerjaan</label>
                <select
                  value={pricePerMeter}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setPricePerMeter(val);
                    setCategoryLabel(CATEGORIES.find((c) => c.value === val)?.label || '');
                  }}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-2xl px-4 py-3.5 text-white text-xs focus:outline-none focus:border-modo-gold transition"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              {/* Area */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-neutral-300 uppercase">2. Luas Area / Bangunan (m²)</label>
                  <span className="text-modo-gold font-bold text-sm">{area} m²</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="2000"
                  step="10"
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-modo-gold bg-neutral-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
                  <span>20 m²</span>
                  <span>1.000 m²</span>
                  <span>2.000 m²</span>
                </div>
              </div>

              {/* Grade */}
              <div>
                <label className="block text-xs font-bold text-neutral-300 uppercase mb-2">3. Kualitas Spesifikasi Material</label>
                <div className="grid grid-cols-3 gap-3">
                  {GRADES.map((g) => (
                    <button
                      key={g.label}
                      type="button"
                      onClick={() => setGrade(g.multiplier)}
                      className={`border font-bold text-xs py-2.5 rounded-full transition ${
                        grade === g.multiplier
                          ? 'border-modo-gold bg-modo-gold/20 text-modo-gold'
                          : 'border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="bg-neutral-900/90 rounded-2xl p-6 border border-neutral-800 space-y-6">
              <div>
                <span className="text-xs text-neutral-400 uppercase font-semibold block mb-1">Estimasi Kisaran Biaya RAB</span>
                <div className="text-3xl sm:text-4xl font-black text-modo-gold font-mono tracking-tight my-2">
                  {result}
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed mt-2">
                  *Anggaran acuan awal. Biaya resmi akan disesuaikan dengan Gambar Kerja (DED) & Rencana Anggaran Biaya final dari tim teknis.
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-white hover:bg-neutral-200 text-modo-dark font-bold py-3.5 px-6 rounded-full text-center block text-xs shadow-lg transition"
                >
                  <i className="fa-brands fa-whatsapp text-green-600 me-2 text-sm"></i> Kirim Estimasi ini ke WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

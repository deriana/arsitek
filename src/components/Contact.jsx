import { useState } from 'react';
import { companyProfile } from '../data/companyData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', location: '', service: 'Design & Build (Rumah / Villa)', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Halo Sekawan Steel Design,\nSaya ${form.name} (${form.phone})\nLokasi: ${form.location || '-'}\nLayanan: ${form.service}\nCatatan: ${form.message || '-'}`
    );
    window.open(`https://wa.me/${companyProfile.phone1_raw}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-modo-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-semibold text-modo-gold uppercase tracking-wider block">Kontak Layanan</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Konsultasikan Proyek Anda</h2>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Tim teknis Sekawan Steel Design siap mendiskusikan kebutuhan arsitektur, fabrikasi baja, maupun renovasi lokasi Anda.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-4">
                <i className="fa-solid fa-location-dot text-modo-gold text-lg mt-0.5"></i>
                <div>
                  <h4 className="font-bold text-white mb-1">Alamat Kantor & Workshop</h4>
                  <p className="text-neutral-400">{companyProfile.address}</p>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-4">
                <i className="fa-solid fa-phone text-modo-gold text-lg mt-0.5"></i>
                <div>
                  <h4 className="font-bold text-white mb-1">Telepon / WhatsApp</h4>
                  <div className="space-y-1 text-neutral-300">
                    <p><i className="fa-brands fa-whatsapp text-green-500 me-1"></i> {companyProfile.phone1}</p>
                    <p><i className="fa-brands fa-whatsapp text-green-500 me-1"></i> {companyProfile.phone2}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-start gap-4">
                <i className="fa-solid fa-envelope text-modo-gold text-lg mt-0.5"></i>
                <div>
                  <h4 className="font-bold text-white mb-1">Email Resmi</h4>
                  <p className="text-neutral-300">{companyProfile.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900 p-8 rounded-3xl border border-neutral-800 space-y-6 shadow-2xl">
              <h3 className="text-xl font-bold text-white">Kirim Pesan & Request Survei</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Bpk. Hendra"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-modo-dark border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-modo-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">Nomor WhatsApp / HP *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 08123456789"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-modo-dark border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-modo-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">Lokasi Proyek</label>
                    <input
                      type="text"
                      placeholder="Contoh: Cianjur / Cikarang / Jakarta"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full bg-modo-dark border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-modo-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">Kategori Layanan</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-modo-dark border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-modo-gold"
                    >
                      <option>Design & Build (Rumah / Villa)</option>
                      <option>Konstruksi Baja (Pabrik / Gudang)</option>
                      <option>Pekerjaan MEP / Elektrikal</option>
                      <option>Interior & Custom Fit-Out</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">Deskripsi Singkat Proyek</label>
                  <textarea
                    rows={4}
                    placeholder="Ceritakan kebutuhan proyek Anda secara singkat..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-modo-dark border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-modo-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-neutral-200 text-modo-dark font-bold py-4 rounded-full text-xs shadow-lg transition flex items-center justify-center gap-2"
                >
                  <i className="fa-brands fa-whatsapp text-green-600 text-sm"></i>
                  Kirim via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { projects } from '../data/companyData';
import { companyProfile } from '../data/companyData';

const FILTERS = [
  { key: 'all', label: 'Semua Proyek' },
  { key: 'kon', label: 'Konstruksi & Baja' },
  { key: 'in', label: 'Interior & Fit-out' },
  { key: 'mek', label: 'MEP & Elektrikal' },
  { key: 'dr', label: 'Desain Rumah & Commercial' },
];

const STATS = [
  { value: '450+', label: 'Proyek Pembangunan Selesai' },
  { value: '12+', label: 'Tahun Pengalaman Kerja' },
  { value: '45 Hari', label: 'Rata-rata Durasi Konstruksi' },
  { value: '5 Tahun', label: 'Garansi Rangka Struktur' },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? projects.slice(0, 6)
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-white border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase font-semibold tracking-wider text-modo-gold block">Portofolio</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-modo-dark">Hasil Kerja & Rekam Jejak Proyek</h2>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-10 text-xs font-medium">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`px-5 py-2.5 rounded-full transition ${
                activeFilter === f.key
                  ? 'bg-modo-dark text-white font-bold'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="bg-modo-bg rounded-3xl overflow-hidden p-4 border border-neutral-200 shadow-sm group"
            >
              <div className="relative h-64 rounded-2xl overflow-hidden mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-modo-dark/90 text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/10">
                  {project.badge}
                </div>
              </div>

              <div className="portfolio-details px-2 space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="font-bold text-modo-gold uppercase">
                    <i className="fa-solid fa-location-dot me-1"></i> {project.location}
                  </span>
                </div>
                <h3 className="text-base font-bold text-modo-dark group-hover:text-modo-gold transition">{project.title}</h3>
                <p className="text-xs text-neutral-600 line-clamp-2">{project.description}</p>

                <div className="pt-2 border-t border-neutral-200 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500 font-medium">Pengalaman Teruji</span>
                  <a
                    href={`https://wa.me/${companyProfile.phone1_raw}?text=Halo%20Sekawan%20Steel%20Design,%20saya%20tertarik%20dengan%20proyek%20${encodeURIComponent(project.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="circle-btn bg-white border border-neutral-300 text-modo-dark group-hover:bg-modo-dark group-hover:text-white group-hover:border-modo-dark transition"
                  >
                    <i className="fa-solid fa-plus text-xs"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div style={{
          marginTop: '4rem',
          backgroundColor: '#121417',
          color: '#fff',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
          border: '1px solid #262626',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '0',
          }} className="stats-grid">
            {STATS.map((stat, i) => (
              <div key={stat.label} style={{
                textAlign: 'center',
                padding: '1.5rem 1rem',
                borderRight: i % 2 === 0 ? '1px solid #262626' : 'none',
                borderBottom: i < 2 ? '1px solid #262626' : 'none',
              }} className="stat-item">
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: '0.65rem', color: '#a3a3a3', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <style>{`
            @media (min-width: 1024px) {
              .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
              .stat-item {
                border-bottom: none !important;
              }
              .stat-item:nth-child(1) { border-right: 1px solid #262626 !important; }
              .stat-item:nth-child(2) { border-right: 1px solid #262626 !important; }
              .stat-item:nth-child(3) { border-right: 1px solid #262626 !important; }
              .stat-item:nth-child(4) { border-right: none !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}

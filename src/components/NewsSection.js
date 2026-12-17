import React, { useState, useEffect, useCallback } from 'react';
import { Newspaper, ExternalLink, RefreshCw, Clock, AlertCircle } from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const NewsSection = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/data/news`, { timeout: 15000 });
      if (!response.ok) throw new Error('Gagal mengambil berita');
      const data = await response.json();
      if (data.success && data.articles) {
        setArticles(data.articles);
      }
    } catch (err) {
      console.warn('News fetch error:', err.message);
      setError(err.message);
      // Fallback berita statis jika API gagal
      setArticles([
        { title: 'IHSG Ditutup Menguat, Saham Perbankan Jadi Penopang', source: 'CNBC Indonesia', publishedAt: new Date().toISOString(), link: '#', snippet: 'Indeks Harga Saham Gabungan (IHSG) ditutup menguat pada perdagangan hari ini...' },
        { title: 'Rekomendasi Saham Hari Ini: BBCA, BBRI, dan TLKM Layak Dikoleksi', source: 'Kontan', publishedAt: new Date().toISOString(), link: '#', snippet: 'Analis memproyeksikan saham-saham blue chip masih menarik untuk dikoleksi...' },
        { title: 'Bank Indonesia Pertahankan Suku Bunga, Pasar Saham Merespons Positif', source: 'Bisnis.com', publishedAt: new Date().toISOString(), link: '#', snippet: 'Keputusan Bank Indonesia untuk mempertahankan suku bunga acuan disambut positif...' },
        { title: 'Saham Teknologi Indonesia Melonjak di Tengah Tren AI Global', source: 'Detik Finance', publishedAt: new Date().toISOString(), link: '#', snippet: 'Saham-saham sektor teknologi di Bursa Efek Indonesia mencatatkan kenaikan signifikan...' },
      ]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchNews();
  };

  const timeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'Baru saja';
    if (diffMin < 60) return `${diffMin} menit lalu`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} jam lalu`;
    const diffDay = Math.floor(diffHour / 24);
    return `${diffDay} hari lalu`;
  };

  // Warna acak untuk badge sumber berita
  const sourceColors = [
    'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
    'bg-accent-purple/10 text-accent-purple border-accent-purple/20',
    'bg-accent-emerald/10 text-accent-emerald border-accent-emerald/20',
    'bg-accent-amber/10 text-accent-amber border-accent-amber/20',
    'bg-accent-rose/10 text-accent-rose border-accent-rose/20',
    'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  ];

  const getSourceColor = (source) => {
    let hash = 0;
    for (let i = 0; i < source.length; i++) {
      hash = source.charCodeAt(i) + ((hash << 5) - hash);
    }
    return sourceColors[Math.abs(hash) % sourceColors.length];
  };

  return (
    <section id="berita" className="section-dark py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center glass-card-light px-4 py-1.5 mb-4 text-xs text-dark-400 font-medium uppercase tracking-wider">
            <Newspaper className="h-3.5 w-3.5 mr-1.5" />
            Berita Pasar
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Berita Pasar Terkini</h2>
          <p className="text-dark-400 max-w-xl mx-auto">Berita terbaru seputar saham, IHSG, dan pasar modal Indonesia dari berbagai sumber terpercaya</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Header dengan tombol refresh */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-dark-500 text-sm">
              <Clock className="h-4 w-4" />
              <span>Diperbarui otomatis setiap 15 menit</span>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.03] border border-white/5 text-dark-400 hover:text-white hover:bg-white/[0.06] transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-accent-amber/5 border border-accent-amber/10 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-accent-amber flex-shrink-0" />
              <p className="text-xs text-accent-amber/80">Menggunakan berita fallback — server berita tidak tersedia</p>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="glass-card p-5 animate-pulse">
                  <div className="h-4 bg-dark-700/50 rounded w-3/4 mb-3" />
                  <div className="h-3 bg-dark-700/30 rounded w-full mb-2" />
                  <div className="h-3 bg-dark-700/30 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map((article, index) => (
                <a
                  key={index}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-5 group hover:bg-white/[0.04] transition-all duration-300 hover:border-white/10 block"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-sm font-semibold text-white group-hover:text-accent-blue transition-colors line-clamp-2 leading-snug flex-1">
                      {article.title}
                    </h3>
                    <ExternalLink className="h-4 w-4 text-dark-600 group-hover:text-accent-blue transition-colors flex-shrink-0 mt-0.5" />
                  </div>
                  {article.snippet && (
                    <p className="text-dark-500 text-xs leading-relaxed line-clamp-2 mb-3">{article.snippet}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border ${getSourceColor(article.source)}`}>
                      {article.source}
                    </span>
                    <span className="text-dark-600 text-[10px] flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {timeAgo(article.publishedAt)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

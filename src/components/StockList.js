import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, Search, ArrowUpDown } from 'lucide-react';
import { motion } from 'framer-motion';

const StockList = ({ stocks, user, onBuyStock }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    setSortConfig(prev => ({ key, direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' }));
  };

  const filteredAndSorted = useMemo(() => {
    let result = stocks.filter(s => s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (sortConfig.key) {
      result = [...result].sort((a, b) => {
        const valA = a[sortConfig.key]; const valB = b[sortConfig.key];
        if (typeof valA === 'string') return sortConfig.direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
      });
    }
    return result;
  }, [stocks, searchQuery, sortConfig]);

  const SortHeader = ({ label, sortKey, align }) => (
    <th className={`px-6 py-4 text-xs font-lambo text-lambo-steel-mid uppercase tracking-lambo cursor-pointer hover:text-lambo-pearl transition-colors select-none ${align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'}`} onClick={() => handleSort(sortKey)}>
      <span className="inline-flex items-center gap-2">{label}<ArrowUpDown size={12} className={sortConfig.key === sortKey ? 'text-lambo-giallo' : 'text-lambo-graphite-border'} /></span>
    </th>
  );

  return (
    <section id="simulasi" className="bg-lambo-carbony py-12 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Heading Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title-block flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-lambo-graphite-border pb-8"
        >
          <h2 className="font-lambo text-[40px] md:text-[54px] uppercase text-lambo-pearl tracking-lambo leading-[1.13] mb-4 md:mb-0">
            SIMULASI<br />TRADING
          </h2>
          <div className="relative w-full md:w-64 mt-6 md:mt-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-lambo-steel-mid" />
            <input 
              type="text" 
              placeholder="CARI SAHAM..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              className="w-full bg-transparent border border-lambo-graphite-border text-lambo-pearl font-lambo text-sm tracking-lambo uppercase py-3 pl-12 outline-none focus:border-lambo-giallo transition-colors rounded-none" 
            />
          </div>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop Table */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:block border border-lambo-graphite-border"
          >
            <div className="overflow-x-auto">
              <table className="w-full bg-lambo-carbon-deep">
                <thead>
                  <tr className="border-b border-lambo-graphite-border bg-lambo-carbony">
                    <SortHeader label="Kode" sortKey="symbol" />
                    <SortHeader label="Perusahaan" sortKey="name" />
                    <SortHeader label="Harga (IDR)" sortKey="price" align="right" />
                    <SortHeader label="Perubahan" sortKey="change" align="right" />
                    <th className="px-6 py-4 text-center text-xs font-lambo text-lambo-steel-mid uppercase tracking-lambo">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-lambo-graphite-border">
                  {filteredAndSorted.map((stock, index) => (
                    <motion.tr 
                      key={stock.symbol} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="hover:bg-lambo-carbony transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <span className="font-lambo font-bold text-lambo-pearl text-xl tracking-lambo">{stock.symbol}</span>
                      </td>
                      <td className="px-6 py-5 text-lambo-steel-mid text-sm font-lambo uppercase tracking-lambo">{stock.name}</td>
                      <td className="px-6 py-5 text-right font-mono text-lambo-pearl text-sm">{stock.price.toLocaleString()}</td>
                      <td className="px-6 py-5 text-right">
                        <span className={`inline-flex items-center gap-1 font-lambo text-sm tracking-lambo ${stock.change >= 0 ? 'text-[#10b981]' : 'text-[#f43f5e]'}`}>
                          {stock.change >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}{Math.abs(stock.change)}%
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                        {user ? (
                          <button onClick={() => onBuyStock?.(stock)} className="btn-outline-lambo border-lambo-graphite-border text-xs py-1.5 px-6 font-lambo tracking-lambo uppercase hover:bg-lambo-pearl hover:text-lambo-carbony">
                            Beli
                          </button>
                        ) : (
                          <span className="text-lambo-steel-mid font-lambo text-xs tracking-lambo uppercase">LOGIN</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
          
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {filteredAndSorted.map((stock, index) => (
              <motion.div 
                key={stock.symbol}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-lambo-carbon-deep border border-lambo-graphite-border p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-lambo font-bold text-lambo-pearl text-xl tracking-lambo">{stock.symbol}</div>
                    <div className="text-lambo-steel-mid font-lambo text-xs tracking-lambo uppercase">{stock.name}</div>
                  </div>
                  <span className={`inline-flex items-center gap-1 font-lambo text-sm tracking-lambo ${stock.change >= 0 ? 'text-[#10b981]' : 'text-[#f43f5e]'}`}>
                    {stock.change >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}{Math.abs(stock.change)}%
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-lambo-graphite-border">
                  <span className="font-mono text-lambo-pearl text-base">{stock.price.toLocaleString()}</span>
                  {user ? (
                    <button onClick={() => onBuyStock?.(stock)} className="btn-outline-lambo border-lambo-graphite-border text-xs py-1.5 px-6 font-lambo tracking-lambo uppercase hover:bg-lambo-pearl hover:text-lambo-carbony">
                      Beli
                    </button>
                  ) : (
                    <span className="text-lambo-steel-mid font-lambo text-xs tracking-lambo uppercase">LOGIN</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {filteredAndSorted.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border border-lambo-graphite-border mt-4"
            >
              <p className="text-lambo-steel-mid font-lambo tracking-lambo uppercase">TIDAK ADA SAHAM "{searchQuery}"</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StockList;

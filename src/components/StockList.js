import React from 'react';
import { ArrowUp, ArrowDown, Lock } from 'lucide-react';

const StockList = ({ stocks, user, onBuyStock }) => (
  <section id="simulasi" className="section-dark py-20">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4 animate-fade-in">
        Simulasi Trading
      </h2>
      <p className="text-lg text-dark-400 text-center mb-12 animate-fade-in animation-delay-100">
        Berlatih trading tanpa risiko kehilangan uang
      </p>

      <div className="glass-card overflow-hidden animate-fade-in animation-delay-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-dark-800/50">
                <th className="px-6 py-4 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Kode</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-dark-400 uppercase tracking-wider">Nama</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-dark-400 uppercase tracking-wider">Harga</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-dark-400 uppercase tracking-wider">Perubahan</th>
                <th className="px-6 py-4 text-center text-xs font-medium text-dark-400 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stocks.map((stock) => (
                <tr key={stock.symbol} className="hover:bg-white/[0.03] transition-colors duration-200">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center text-xs font-bold text-white">
                        {stock.symbol.substring(0, 2)}
                      </div>
                      <span className="font-semibold text-white">{stock.symbol}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-dark-400">{stock.name}</td>
                  <td className="px-6 py-5 text-right font-mono text-white font-medium">
                    Rp {stock.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <span className={`inline-flex items-center gap-1 font-semibold text-sm ${stock.change >= 0 ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                      {stock.change >= 0
                        ? <ArrowUp size={14} />
                        : <ArrowDown size={14} />}
                      {Math.abs(stock.change)}%
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    {user ? (
                      <button
                        onClick={() => onBuyStock && onBuyStock(stock)}
                        className="px-5 py-2 rounded-lg text-sm font-medium bg-accent-blue/10 text-accent-blue hover:bg-accent-blue hover:text-white transition-all duration-300"
                      >
                        Beli
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-dark-500 text-sm">
                        <Lock size={14} />
                        Login dulu
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
);

export default StockList;

import React, { useState, useEffect, useCallback } from 'react';
import { Wallet, TrendingUp, TrendingDown, ArrowLeft, Package, Clock, ArrowUp, ArrowDown, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import apiService from '../services/api';

const COLORS = ['#3b82f6', '#a855f7', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#6366f1'];

const Dashboard = ({ user, onBack, onShowNotification }) => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPortfolio = useCallback(async () => {
    try {
      const data = await apiService.getPortfolio();
      setPortfolio(data);
    } catch (error) {
      console.error('Failed to fetch portfolio:', error);
      // Fallback data
      setPortfolio({
        balance: 100000000,
        totalInvested: 0,
        totalAssets: 100000000,
        holdings: [],
        recentTransactions: [],
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPortfolio();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 mx-auto mb-4 text-accent-blue" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-dark-400 text-sm">Memuat portofolio...</p>
        </div>
      </div>
    );
  }

  const pieData = portfolio?.holdings?.length
    ? portfolio.holdings.map(h => ({ name: h.symbol, value: h.totalInvested }))
    : [{ name: 'Kas', value: portfolio?.balance || 100000000 }];

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-white/10 shadow-xl" style={{ background: 'rgba(15, 23, 42, 0.95)' }}>
          <p className="text-white text-sm font-semibold">{payload[0].name}</p>
          <p className="text-dark-400 text-xs font-mono">Rp {payload[0].value?.toLocaleString('id-ID')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-20 pb-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors" aria-label="Kembali">
              <ArrowLeft className="h-5 w-5 text-dark-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Portofolio Saya</h1>
              <p className="text-dark-500 text-sm">Halo, {user?.name || 'Investor'}! 👋</p>
            </div>
          </div>
          <button onClick={handleRefresh} className={`p-2.5 rounded-lg bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-all ${refreshing ? 'animate-spin' : ''}`} aria-label="Refresh">
            <RefreshCw className="h-4 w-4 text-dark-400" />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent-blue/10"><Wallet className="h-5 w-5 text-accent-blue" /></div>
              <span className="text-dark-400 text-sm">Saldo Kas</span>
            </div>
            <div className="text-2xl font-bold text-white font-mono">Rp {(portfolio?.balance || 0).toLocaleString('id-ID')}</div>
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent-purple/10"><Package className="h-5 w-5 text-accent-purple" /></div>
              <span className="text-dark-400 text-sm">Total Investasi</span>
            </div>
            <div className="text-2xl font-bold text-white font-mono">Rp {(portfolio?.totalInvested || 0).toLocaleString('id-ID')}</div>
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent-emerald/10"><TrendingUp className="h-5 w-5 text-accent-emerald" /></div>
              <span className="text-dark-400 text-sm">Total Aset</span>
            </div>
            <div className="text-2xl font-bold text-accent-emerald font-mono">Rp {(portfolio?.totalAssets || 0).toLocaleString('id-ID')}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Holdings Table */}
          <div className="lg:col-span-2">
            <div className="glass-card p-5">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Package className="h-5 w-5 text-accent-purple" />
                Saham yang Dimiliki
              </h3>
              {portfolio?.holdings?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="px-4 py-3 text-left text-xs font-medium text-dark-500 uppercase">Saham</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-dark-500 uppercase">Lembar</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-dark-500 uppercase">Harga Avg</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-dark-500 uppercase">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.03]">
                      {portfolio.holdings.map((h) => (
                        <tr key={h.symbol} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue/15 to-accent-purple/15 flex items-center justify-center text-[10px] font-bold text-dark-300">{h.symbol.substring(0, 2)}</div>
                              <div>
                                <div className="font-semibold text-white text-sm">{h.symbol}</div>
                                <div className="text-dark-500 text-xs">{h.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-white text-sm">{h.shares.toLocaleString('id-ID')}</td>
                          <td className="px-4 py-3 text-right font-mono text-dark-300 text-sm">Rp {h.avgBuyPrice.toLocaleString('id-ID')}</td>
                          <td className="px-4 py-3 text-right font-mono text-white text-sm font-medium">Rp {h.totalInvested.toLocaleString('id-ID')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="h-10 w-10 text-dark-700 mx-auto mb-3" />
                  <p className="text-dark-500 text-sm">Belum ada saham yang dibeli</p>
                  <p className="text-dark-600 text-xs mt-1">Kembali ke beranda dan mulai trading simulasi!</p>
                </div>
              )}
            </div>
          </div>

          {/* Pie Chart */}
          <div>
            <div className="glass-card p-5">
              <h3 className="text-lg font-semibold text-white mb-4">Komposisi Aset</h3>
              <div style={{ width: '100%', height: 220 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => (
                        <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-2 mt-2 justify-center">
                {pieData.map((entry, index) => (
                  <div key={entry.name} className="flex items-center gap-1.5 text-xs text-dark-400">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    {entry.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Riwayat Transaksi */}
        <div className="glass-card p-5 mt-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-accent-amber" />
            Riwayat Transaksi
          </h3>
          {portfolio?.recentTransactions?.length > 0 ? (
            <div className="space-y-2">
              {portfolio.recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${tx.type === 'BUY' ? 'bg-accent-emerald/10' : 'bg-accent-rose/10'}`}>
                      {tx.type === 'BUY' ? <ArrowDown className="h-4 w-4 text-accent-emerald" /> : <ArrowUp className="h-4 w-4 text-accent-rose" />}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{tx.type === 'BUY' ? 'Beli' : 'Jual'} {tx.symbol}</div>
                      <div className="text-dark-500 text-xs">{tx.shares} lembar @ Rp {tx.price.toLocaleString('id-ID')}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-mono font-medium ${tx.type === 'BUY' ? 'text-accent-rose' : 'text-accent-emerald'}`}>
                      {tx.type === 'BUY' ? '-' : '+'}Rp {tx.totalAmount.toLocaleString('id-ID')}
                    </div>
                    <div className="text-dark-600 text-xs">{new Date(tx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="h-8 w-8 text-dark-700 mx-auto mb-2" />
              <p className="text-dark-500 text-sm">Belum ada riwayat transaksi</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

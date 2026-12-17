import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp } from 'lucide-react';

const StockChart = ({ symbol, predictions }) => {
  // Generate mock historical data for chart visualization
  const chartData = useMemo(() => {
    if (!predictions || !predictions.predicted_price) return [];

    const basePrice = predictions.predicted_price;
    const data = [];
    const days = 30;

    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayLabel = date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });

      // Simulate historical prices with some variance
      const variance = (Math.sin(i * 0.5) * 0.03 + (Math.random() - 0.5) * 0.02);
      const historicalPrice = Math.round(basePrice * (1 - (i * 0.002) + variance));

      data.push({
        date: dayLabel,
        price: i === 0 ? basePrice : historicalPrice,
        predicted: i <= 5 ? basePrice + Math.round((5 - i) * basePrice * 0.003) : null,
      });
    }

    return data;
  }, [predictions]);

  if (!chartData.length) return null;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-white/10 shadow-xl" style={{ background: 'rgba(15, 23, 42, 0.95)' }}>
          <p className="text-dark-400 text-xs mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-mono font-medium" style={{ color: entry.color }}>
              {entry.name}: Rp {entry.value?.toLocaleString('id-ID')}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const minPrice = Math.min(...chartData.map(d => d.price)) * 0.98;
  const maxPrice = Math.max(...chartData.map(d => Math.max(d.price, d.predicted || 0))) * 1.02;

  return (
    <div className="mt-8 animate-scale-in">
      <div className="glass-card-light p-5">
        <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent-blue" />
          Grafik Pergerakan — {symbol}
        </h4>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="date"
                tick={{ fill: '#64748b', fontSize: 10 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 10 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
                domain={[minPrice, maxPrice]}
                tickFormatter={(val) => `${(val / 1000).toFixed(1)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#colorPrice)"
                name="Harga"
                dot={false}
                activeDot={{ r: 4, fill: '#3b82f6', stroke: '#1e293b', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="#a855f7"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#colorPredicted)"
                name="Prediksi"
                dot={false}
                activeDot={{ r: 4, fill: '#a855f7', stroke: '#1e293b', strokeWidth: 2 }}
                connectNulls={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-3">
          <div className="flex items-center gap-2 text-xs text-dark-400">
            <div className="w-3 h-0.5 bg-accent-blue rounded-full" />
            Harga Historis
          </div>
          <div className="flex items-center gap-2 text-xs text-dark-400">
            <div className="w-3 h-0.5 bg-accent-purple rounded-full" style={{ borderTop: '1px dashed' }} />
            Prediksi AI
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockChart;

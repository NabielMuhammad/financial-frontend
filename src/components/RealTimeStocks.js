import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { TrendingUp, TrendingDown, Activity, RefreshCw, AlertCircle, Wifi, WifiOff } from 'lucide-react';

const API_WS_URL = process.env.REACT_APP_WS_URL || 'http://localhost:5000';

const RealTimeStocks = () => {
  const socketRef = useRef(null);
  const intervalRef = useRef(null);
  const lastRequestRef = useRef(0);
  const isRequestingRef = useRef(false);

  const [predictions, setPredictions] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [lastUpdate, setLastUpdate] = useState(null);
  const [autoUpdateEnabled, setAutoUpdateEnabled] = useState(true);
  const [updateInterval, setUpdateInterval] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rateLimitWarning, setRateLimitWarning] = useState(null);

  const requestPredictions = () => {
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestRef.current;
    const MIN_INTERVAL = 5000;

    if (isRequestingRef.current) {
      setError('Request sedang diproses. Mohon tunggu...');
      setTimeout(() => setError(null), 3000);
      return false;
    }

    if (timeSinceLastRequest < MIN_INTERVAL) {
      const waitTime = Math.ceil((MIN_INTERVAL - timeSinceLastRequest) / 1000);
      setRateLimitWarning(`Mohon tunggu ${waitTime} detik sebelum request berikutnya`);
      setTimeout(() => setRateLimitWarning(null), MIN_INTERVAL - timeSinceLastRequest);
      return false;
    }

    if (!socketRef.current || connectionStatus !== 'connected') {
      setError('Tidak terhubung ke server');
      setTimeout(() => setError(null), 3000);
      return false;
    }

    setIsLoading(true);
    setError(null);
    setRateLimitWarning(null);
    lastRequestRef.current = now;
    isRequestingRef.current = true;
    socketRef.current.emit('request_predictions');
    return true;
  };

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (autoUpdateEnabled && connectionStatus === 'connected') {
      intervalRef.current = setInterval(() => {
        requestPredictions();
      }, updateInterval * 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoUpdateEnabled, connectionStatus, updateInterval]);

  useEffect(() => {
    const newSocket = io(API_WS_URL, {
      transports: ['websocket', 'polling'],
      timeout: 20000,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
      maxReconnectionAttempts: 10,
    });

    newSocket.on('connect', () => {
      setConnectionStatus('connected');
      setError(null);
      setTimeout(() => {
        if (autoUpdateEnabled) requestPredictions();
      }, 2000);
    });

    newSocket.on('disconnect', () => {
      setConnectionStatus('disconnected');
      setIsLoading(false);
      isRequestingRef.current = false;
    });

    newSocket.on('connect_error', () => {
      setConnectionStatus('error');
      setError('Koneksi gagal');
      setIsLoading(false);
      isRequestingRef.current = false;
    });

    newSocket.on('reconnect', () => {
      setConnectionStatus('connected');
      setError(null);
    });

    newSocket.on('reconnect_attempt', () => {
      setConnectionStatus('reconnecting');
    });

    newSocket.on('predictions_loading', () => {
      setIsLoading(true);
      setError(null);
    });

    newSocket.on('predictions_complete', (data) => {
      setIsLoading(false);
      isRequestingRef.current = false;
      if (data.success && data.success.length > 0) {
        setPredictions(data.success);
        setLastUpdate(new Date());
        setError(null);
      } else {
        setError('Tidak ada prediksi yang diterima');
      }
    });

    newSocket.on('predictions_error', (data) => {
      setIsLoading(false);
      isRequestingRef.current = false;
      setError(data.message || 'Prediksi gagal');
      if (data.error === 'Rate limited') {
        setRateLimitWarning(data.message);
      }
    });

    newSocket.on('predictions_update', (data) => {
      setIsLoading(false);
      isRequestingRef.current = false;
      if (data && Array.isArray(data)) {
        setPredictions(data);
        setLastUpdate(new Date());
      }
    });

    newSocket.on('single_prediction_complete', () => {});
    newSocket.on('prediction_progress', () => {});

    socketRef.current = newSocket;

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
      isRequestingRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleManualUpdate = () => {
    requestPredictions();
  };

  const getStatusConfig = () => {
    switch (connectionStatus) {
      case 'connected':
        return { color: 'text-accent-emerald', bg: 'bg-accent-emerald', icon: <Wifi className="h-4 w-4" />, text: 'Terhubung' };
      case 'disconnected':
        return { color: 'text-dark-500', bg: 'bg-dark-500', icon: <WifiOff className="h-4 w-4" />, text: 'Terputus' };
      case 'error':
        return { color: 'text-accent-rose', bg: 'bg-accent-rose', icon: <AlertCircle className="h-4 w-4" />, text: 'Error' };
      case 'reconnecting':
        return { color: 'text-accent-amber', bg: 'bg-accent-amber', icon: <RefreshCw className="h-4 w-4 animate-spin" />, text: 'Reconnecting...' };
      default:
        return { color: 'text-dark-500', bg: 'bg-dark-500', icon: <Activity className="h-4 w-4" />, text: 'Connecting...' };
    }
  };

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const calculateChange = (current, predicted) => {
    if (!current || !predicted) return { percent: 0, amount: 0 };
    const amount = predicted - current;
    const percent = (amount / current) * 100;
    return { percent: percent.toFixed(2), amount: amount.toFixed(0) };
  };

  const status = getStatusConfig();

  return (
    <section id="realtime" className="section-dark py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fade-in">
            Real-Time AI Predictions
          </h2>
          <p className="text-lg text-dark-400 mb-6 animate-fade-in animation-delay-100">
            Prediksi harga saham Indonesia secara real-time
          </p>

          {/* Status Bar */}
          <div className="inline-flex items-center gap-3 glass-card-light px-5 py-2.5 mb-6">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${status.bg} ${connectionStatus === 'connected' ? 'animate-pulse' : ''}`} />
              <span className={`font-medium text-sm ${status.color}`}>{status.text}</span>
            </div>
            {lastUpdate && (
              <>
                <div className="w-px h-4 bg-dark-700" />
                <span className="text-dark-500 text-sm">
                  Update: {lastUpdate.toLocaleTimeString()}
                </span>
              </>
            )}
          </div>

          {/* Alerts */}
          {error && (
            <div className="max-w-md mx-auto mb-4 p-3 rounded-lg bg-accent-rose/10 border border-accent-rose/20 text-accent-rose text-sm flex items-center gap-2 animate-fade-in">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {rateLimitWarning && (
            <div className="max-w-md mx-auto mb-4 p-3 rounded-lg bg-accent-amber/10 border border-accent-amber/20 text-accent-amber text-sm flex items-center gap-2 animate-fade-in">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{rateLimitWarning}</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoUpdateEnabled}
                onChange={() => setAutoUpdateEnabled(!autoUpdateEnabled)}
                className="w-4 h-4 rounded bg-dark-700 border-dark-600 text-accent-blue focus:ring-accent-blue/30"
              />
              <span className="text-sm text-dark-300">Auto Update</span>
            </label>

            <select
              value={updateInterval}
              onChange={(e) => setUpdateInterval(Number(e.target.value))}
              disabled={!autoUpdateEnabled}
              className="input-glow text-sm py-1.5 px-3 disabled:opacity-50"
            >
              <option value={10}>10 detik</option>
              <option value={30}>30 detik</option>
              <option value={60}>1 menit</option>
              <option value={300}>5 menit</option>
            </select>

            <button
              onClick={handleManualUpdate}
              disabled={connectionStatus !== 'connected' || isLoading}
              className="btn-glow text-sm px-5 py-2 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Loading...' : 'Update Sekarang'}
            </button>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center mb-8 animate-fade-in">
            <div className="glass-card p-10 max-w-md mx-auto">
              <RefreshCw className="h-12 w-12 mx-auto mb-4 text-accent-blue animate-spin" />
              <h3 className="text-lg font-semibold text-white mb-2">Menganalisis Market...</h3>
              <p className="text-dark-400 text-sm">AI sedang memproses data real-time untuk 8 saham unggulan</p>
            </div>
          </div>
        )}

        {/* Predictions Display */}
        {predictions.length === 0 && !isLoading ? (
          <div className="text-center animate-fade-in">
            <div className="glass-card p-12 max-w-md mx-auto">
              <Activity className={`h-16 w-16 mx-auto mb-4 ${connectionStatus === 'connected' ? 'text-accent-blue' : 'text-dark-600'}`} />
              <h3 className="text-xl font-semibold text-white mb-2">
                {connectionStatus === 'connected' ? 'Siap Menganalisis' : 'Menghubungkan ke Server'}
              </h3>
              <p className="text-dark-400 text-sm">
                {connectionStatus === 'connected'
                  ? `Klik "Update Sekarang" untuk memulai analisis AI${autoUpdateEnabled ? ` atau tunggu update otomatis` : ''}`
                  : 'Mencoba menghubungkan ke server AI...'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {predictions.map((prediction, index) => {
              if (!prediction || prediction.error) {
                return (
                  <div key={index} className="glass-card p-5 border-l-2 border-accent-rose animate-fade-in">
                    <h3 className="text-lg font-bold text-white mb-2">{prediction?.symbol || 'Unknown'}</h3>
                    <p className="text-accent-rose text-sm">{prediction?.error || 'Data error'}</p>
                  </div>
                );
              }

              const change = calculateChange(prediction.current_price, prediction.predicted_price);
              const isPositive = parseFloat(change.percent) >= 0;

              return (
                <div
                  key={index}
                  className={`glass-card p-5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 animate-fade-in animation-delay-${Math.min((index + 1) * 100, 500)}`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center text-xs font-bold text-white">
                        {prediction.symbol?.substring(0, 2)}
                      </div>
                      <span className="text-white font-bold">{prediction.symbol}</span>
                    </div>
                    <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                      {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      {change.percent}%
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-dark-500 text-sm">Harga Saat Ini</span>
                      <span className="font-medium text-white text-sm font-mono">{formatPrice(prediction.current_price)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-dark-500 text-sm">Prediksi AI</span>
                      <span className={`font-medium text-sm font-mono ${isPositive ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                        {formatPrice(prediction.predicted_price)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-dark-500 text-sm">Trend</span>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        prediction.trend === 'BULLISH' ? 'bg-accent-emerald/10 text-accent-emerald' :
                        prediction.trend === 'BEARISH' ? 'bg-accent-rose/10 text-accent-rose' :
                        'bg-dark-700 text-dark-300'
                      }`}>
                        {prediction.trend}
                      </span>
                    </div>

                    {prediction.confidence && (
                      <div className="flex justify-between items-center">
                        <span className="text-dark-500 text-sm">Confidence</span>
                        <span className="font-medium text-accent-blue text-sm">{Math.round(prediction.confidence)}%</span>
                      </div>
                    )}

                    {prediction.timestamp && (
                      <div className="text-xs text-dark-600 text-center pt-3 border-t border-white/5">
                        {new Date(prediction.timestamp).toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        {autoUpdateEnabled && connectionStatus === 'connected' && predictions.length > 0 && (
          <div className="text-center mt-8">
            <p className="text-sm text-dark-600">
              Auto update aktif • Interval: {updateInterval}s • Rate limit: 1 req / 5s
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RealTimeStocks;
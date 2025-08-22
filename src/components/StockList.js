import { ArrowUp, ArrowDown } from 'lucide-react';

const StockList = ({ stocks, user, onBuyStock }) => (
  <section id="simulasi" className="py-20 bg-gray-50">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-gray-800 text-center mb-4">Simulasi Trading</h2>
      <p className="text-xl text-gray-600 text-center mb-12">Berlatih trading tanpa risiko kehilangan uang</p>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Kode</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Nama</th>
                <th className="px-6 py-4 text-right font-semibold text-gray-800">Harga</th>
                <th className="px-6 py-4 text-right font-semibold text-gray-800">Perubahan</th>
                <th className="px-6 py-4 text-center font-semibold text-gray-800">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {stocks.map((stock) => (
                <tr key={stock.symbol} className="hover:bg-gray-50 transition duration-200">
                  <td className="px-6 py-4 font-medium text-gray-800">{stock.symbol}</td>
                  <td className="px-6 py-4 text-gray-600">{stock.name}</td>
                  <td className="px-6 py-4 text-right font-semibold">Rp {stock.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`flex items-center justify-end font-semibold ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stock.change >= 0 ? <ArrowUp size={16} className="mr-1"/> : <ArrowDown size={16} className="mr-1"/>}
                      {stock.change}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      disabled={!user} 
                      onClick={() => onBuyStock && onBuyStock(stock)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-700 transition duration-200"
                    >
                      {user ? 'Beli' : 'Login untuk Trading'}
                    </button>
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

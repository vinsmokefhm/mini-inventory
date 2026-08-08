import { formatRupiah, formatDate } from '../utils/formatters';

export default function InventoryTable({ data, onEdit, onDelete, onSell }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200 rounded-tl-lg">Tanggal</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200">Nama Unit</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200">Rincian Modal (HPP)</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200">Harga Jual</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200">Keuntungan</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200">Status</th>
            <th className="bg-slate-50 p-4 font-semibold text-slate-500 text-sm border-b border-slate-200 rounded-tr-lg">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr><td colSpan="7" className="p-8 text-center italic text-slate-400">Tidak ada data di gudang.</td></tr>
          ) : (
            data.map((item) => {
              const isSold = item.status === 'Terjual';
              const hpp = item.hargaBeli + (item.biayaPerbaikan || 0) + (item.biayaSurat || 0);
              const pendapatan = isSold ? item.hargaTerjual : item.estimasiJual;
              const profit = pendapatan - hpp;
              const margin = ((profit / hpp) * 100).toFixed(1);

              return (
                <tr key={item.id} className={`border-b border-slate-100 ${isSold ? 'bg-slate-50 opacity-80' : 'hover:bg-slate-50 transition-colors'}`}>
                  <td className="p-4 text-sm align-top">{formatDate(item.tanggalMasuk)}</td>
                  <td className="p-4 text-sm align-top font-bold text-slate-800">{item.unit}</td>
                  <td className="p-4 text-sm align-top flex flex-col gap-1 text-slate-500">
                    <span>Tebus: {formatRupiah(item.hargaBeli)}</span>
                    <span>Servis: {formatRupiah(item.biayaPerbaikan || 0)}</span>
                    <span>Surat: {formatRupiah(item.biayaSurat || 0)}</span>
                    <strong className="text-slate-800 mt-1 pt-1 border-t border-slate-200 border-dashed">Total: {formatRupiah(hpp)}</strong>
                  </td>
                  <td className="p-4 text-sm align-top">
                    {isSold 
                      ? <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded">{formatRupiah(item.hargaTerjual)} (Deal)</span> 
                      : <span>{formatRupiah(item.estimasiJual)} <span className="text-slate-400 text-xs">(Est)</span></span>
                    }
                  </td>
                  <td className="p-4 text-sm align-top">
                    <span className={`font-bold ${profit > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {profit > 0 ? '+' : ''}{formatRupiah(profit)} <br/>
                      <small className="text-xs">({margin}%)</small>
                    </span>
                  </td>
                  <td className="p-4 text-sm align-top">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${isSold ? 'bg-slate-200 text-slate-600' : 'bg-blue-100 text-blue-800'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm align-top">
                    {!isSold && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        <button onClick={() => onSell(item.id)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors">Deal!</button>
                        <button onClick={() => onEdit(item)} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors">Edit</button>
                      </div>
                    )}
                    <button onClick={() => onDelete(item.id)} className="w-full bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors mt-1">Hapus</button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
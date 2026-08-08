import { formatRupiah } from '../utils/formatters';

export default function DashboardStats({ inventory }) {
  const stokTersedia = inventory.filter(item => item.status === 'Tersedia');
  const stokTerjual = inventory.filter(item => item.status === 'Terjual');

  const hitungModal = (item) => item.hargaBeli + (item.biayaPerbaikan || 0) + (item.biayaSurat || 0);

  const totalModal = stokTersedia.reduce((sum, item) => sum + hitungModal(item), 0);
  const potensiProfit = stokTersedia.reduce((sum, item) => sum + (item.estimasiJual - hitungModal(item)), 0);
  const profitTerealisasi = stokTerjual.reduce((sum, item) => sum + (item.hargaTerjual - hitungModal(item)), 0);

  const Card = ({ icon, title, value, colorClass, borderColor }) => (
    <div className={`flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm border-l-4 ${borderColor} hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default`}>
      <div className="text-4xl opacity-80">{icon}</div>
      <div>
        <h3 className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-1">{title}</h3>
        <p className={`text-2xl font-bold ${colorClass}`}>{value}</p>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card icon="🏍️" title="Unit Tersedia" value={`${stokTersedia.length} Unit`} colorClass="text-slate-800" borderColor="border-blue-600" />
      <Card icon="💰" title="Modal Tertahan" value={formatRupiah(totalModal)} colorClass="text-slate-800" borderColor="border-amber-500" />
      <Card icon="📈" title="Potensi Profit" value={formatRupiah(potensiProfit)} colorClass="text-slate-800" borderColor="border-sky-500" />
      <Card icon="✅" title="Profit Terealisasi" value={formatRupiah(profitTerealisasi)} colorClass="text-emerald-600" borderColor="border-emerald-600" />
    </div>
  );
}
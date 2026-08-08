import { useState, useEffect, useMemo } from 'react';
import DashboardStats from './components/DashboardStats';
import InventoryForm from './components/InventoryForm';
import InventoryTable from './components/InventoryTable';

function App() {
  const [inventory, setInventory] = useState(() => {
    const savedData = localStorage.getItem('pro_inventory_data_v2');
    return savedData ? JSON.parse(savedData) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    localStorage.setItem('pro_inventory_data_v2', JSON.stringify(inventory));
  }, [inventory]);

  const filteredInventory = useMemo(() => {
    return inventory
      .filter(item => item.unit.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => new Date(b.tanggalMasuk) - new Date(a.tanggalMasuk));
  }, [inventory, searchQuery]);

  const handleAddOrUpdate = (formData) => {
    if (editingItem) {
      setInventory(inventory.map(item => item.id === editingItem.id ? { ...item, ...formData } : item));
      setEditingItem(null);
    } else {
      const newItem = { ...formData, id: Date.now(), tanggalMasuk: new Date().toISOString(), status: 'Tersedia' };
      setInventory([...inventory, newItem]);
    }
  };

  const handleDelete = (id) => {
    if(window.confirm('Yakin ingin menghapus data ini dari sistem?')) {
      setInventory(inventory.filter(item => item.id !== id));
    }
  };

  const handleSell = (id) => {
    const itemToSell = inventory.find(i => i.id === id);
    const hargaDeal = prompt(`Masukkan harga DEAL / TERJUAL final untuk ${itemToSell.unit}:`, itemToSell.estimasiJual);
    if (hargaDeal !== null && hargaDeal.trim() !== '') {
      setInventory(inventory.map(item => item.id === id ? { ...item, status: 'Terjual', hargaTerjual: Number(hargaDeal) } : item));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Pro Inventory Tracker V2</h1>
          <p className="text-lg text-slate-500">Manajemen Aset Fisik, Rekondisi & Margin Profit</p>
        </header>

        <DashboardStats inventory={inventory} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 xl:col-span-3">
            <InventoryForm onSubmit={handleAddOrUpdate} editingItem={editingItem} onCancelEdit={() => setEditingItem(null)} />
          </aside>

          <section className="lg:col-span-8 xl:col-span-9 bg-white p-6 rounded-xl shadow-sm">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <h2 className="text-xl font-bold text-slate-800">Daftar Unit di Gudang</h2>
              <input 
                type="text" 
                placeholder="Cari unit..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 p-3 border border-slate-200 rounded-full text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-sm"
              />
            </div>
            
            <InventoryTable data={filteredInventory} onEdit={setEditingItem} onDelete={handleDelete} onSell={handleSell} />
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
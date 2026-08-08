import { useState, useEffect } from 'react';

export default function InventoryForm({ onSubmit, editingItem, onCancelEdit }) {
  const initialState = { unit: '', hargaBeli: '', biayaPerbaikan: '', biayaSurat: '', estimasiJual: '' };
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    editingItem ? setForm(editingItem) : setForm(initialState);
  }, [editingItem]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.unit || !form.hargaBeli || !form.estimasiJual) return;
    
    onSubmit({
      ...form,
      hargaBeli: Number(form.hargaBeli),
      biayaPerbaikan: Number(form.biayaPerbaikan) || 0,
      biayaSurat: Number(form.biayaSurat) || 0,
      estimasiJual: Number(form.estimasiJual)
    });
    setForm(initialState);
  };

  const InputField = ({ label, name, type = "number", required = false }) => (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-slate-600">{label}</label>
      <input 
        type={type} name={name} value={form[name]} onChange={handleChange} required={required}
        className="w-full p-3 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
      />
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm sticky top-6">
      <h2 className="text-xl font-bold text-slate-800 mb-6 pb-3 border-b border-slate-100">
        {editingItem ? '⚙️ Edit Data Unit' : '➕ Tambah Unit Baru'}
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <InputField label="Nama Unit" name="unit" type="text" required />
        <InputField label="Harga Tebus Dasar (Rp)" name="hargaBeli" required />
        <InputField label="Biaya Rekondisi/Servis (Rp)" name="biayaPerbaikan" />
        <InputField label="Biaya Pajak/Urus Surat (Rp)" name="biayaSurat" />
        <InputField label="Estimasi Harga Jual (Rp)" name="estimasiJual" required />
        
        <div className="flex gap-3 mt-2">
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors active:scale-95">
            {editingItem ? 'Simpan Perubahan' : 'Simpan ke Gudang'}
          </button>
          {editingItem && (
            <button type="button" onClick={onCancelEdit} className="bg-slate-500 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors active:scale-95">
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
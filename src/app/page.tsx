'use client';

import { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, X, Search } from 'lucide-react';
import type { Employee } from '@/lib/excel';

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState({ Nomor: '', Nama: '', Umur: '', Alamat: '' });

  const filteredEmployees = employees.filter((emp) =>
    emp.Nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/names');
      const data = await res.json();
      if (data.data) {
        setEmployees(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const openModal = (employee?: Employee) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData({
        Nomor: String(employee.Nomor),
        Nama: employee.Nama,
        Umur: String(employee.Umur),
        Alamat: employee.Alamat,
      });
    } else {
      setEditingEmployee(null);
      setFormData({ Nomor: '', Nama: '', Umur: '', Alamat: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await fetch(`/api/names/${editingEmployee.Nama}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch('/api/names', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, Nomor: formData.Nomor || undefined }), // if empty string, leave it undefined so backend generates 
        });
      }
      closeModal();
      fetchEmployees();
    } catch (error) {
      console.error('Failed to save', error);
    }
  };

  const handleDelete = async (nama: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    try {
      await fetch(`/api/names/${nama}`, { method: 'DELETE' });
      fetchEmployees();
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <h1 className="text-2xl font-semibold text-gray-800">Name List</h1>
          <div className="flex flex-col sm:flex-row w-full sm:w-auto items-center gap-3">
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 transition-shadow disabled:bg-gray-50"
              />
            </div>
            <button
              onClick={() => openModal()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md w-full sm:w-auto flex items-center justify-center gap-2 transition-colors font-medium shadow-sm"
            >
              <Plus size={18} />
              Add New
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 text-sm">
                  <th className="p-4 font-semibold">Nomor</th>
                  <th className="p-4 font-semibold">Nama</th>
                  <th className="p-4 font-semibold">Umur</th>
                  <th className="p-4 font-semibold">Alamat</th>
                  <th className="p-4 font-semibold w-24 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      Loading records...
                    </td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No records found. Click "Add New" to get started.
                    </td>
                  </tr>
                ) : filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No matches found for "{searchQuery}".
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((emp) => (
                    <tr key={emp.Nama} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 text-gray-700 font-medium">{emp.Nomor}</td>
                      <td className="p-4 text-gray-900">{emp.Nama}</td>
                      <td className="p-4 text-gray-700">{emp.Umur}</td>
                      <td className="p-4 text-gray-700">{emp.Alamat}</td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => openModal(emp)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                            title="Edit"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(emp.Nama)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
            <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50/50">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingEmployee ? 'Edit Record' : 'Add New Record'}
              </h2>
              <button 
                onClick={closeModal} 
                className="text-gray-400 hover:text-gray-600 transition-colors bg-white hover:bg-gray-100 p-1 rounded-full shadow-sm"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 cursor-pointer" htmlFor="nomor">
                  Nomor <span className="text-gray-400 font-normal">(Optional if auto-generated)</span>
                </label>
                <input
                  id="nomor"
                  type="text"
                  value={formData.Nomor}
                  onChange={(e) => setFormData({ ...formData, Nomor: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 transition-shadow disabled:bg-gray-50 disabled:text-gray-500"
                  disabled={!!editingEmployee}
                  placeholder="e.g. 1"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 cursor-pointer" htmlFor="nama">
                  Nama
                </label>
                <input
                  id="nama"
                  required
                  type="text"
                  value={formData.Nama}
                  onChange={(e) => setFormData({ ...formData, Nama: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 transition-shadow"
                  placeholder="e.g. John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 cursor-pointer" htmlFor="umur">
                  Umur
                </label>
                <input
                  id="umur"
                  required
                  type="number"
                  value={formData.Umur}
                  onChange={(e) => setFormData({ ...formData, Umur: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 transition-shadow"
                  placeholder="e.g. 30"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 cursor-pointer" htmlFor="alamat">
                  Alamat
                </label>
                <textarea
                  id="alamat"
                  required
                  rows={3}
                  value={formData.Alamat}
                  onChange={(e) => setFormData({ ...formData, Alamat: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 resize-none transition-shadow"
                  placeholder="e.g. 123 Main St..."
                />
              </div>

              <div className="pt-5 border-t border-gray-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg font-medium transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-all shadow-sm"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

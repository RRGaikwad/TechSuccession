import { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Service } from '../../data/portfolioData';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';

const ManageServices = () => {
  const { services, updateService, addService, deleteService } = usePortfolio();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Service | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const startEditing = (service: Service) => {
    setEditingId(service.id);
    setEditForm({ ...service });
    setIsAdding(false);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm(null);
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!editForm?.title || !editForm?.price) {
      alert('Title and Price are required');
      return;
    }
    if (editForm) {
      if (isAdding) {
        addService(editForm);
      } else {
        updateService(editForm);
      }
      cancelEditing();
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      deleteService(id);
    }
  };

  const startAdding = () => {
    const newService: Service = {
      id: Date.now().toString(),
      iconName: 'Globe',
      title: '',
      description: '',
      features: [],
      price: '',
      color: 'from-emerald-600 to-teal-500',
      shadowColor: 'hover:shadow-brand/15',
    };
    setEditForm(newService);
    setIsAdding(true);
    setEditingId(newService.id);
  };

  const inputClass =
    'w-full bg-canvas border border-border-warm rounded-lg px-3 py-2 text-ink text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15';

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-ink font-heading">Manage Services</h1>
        <button
          onClick={startAdding}
          className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-brand/20 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      <div className="space-y-4">
        {services.map((service) => (
          <div key={service.id} className="card-surface p-6 rounded-2xl">
            {editingId === service.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Title</label>
                    <input
                      type="text"
                      value={editForm?.title}
                      onChange={(e) => setEditForm({ ...editForm!, title: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Price</label>
                    <input
                      type="text"
                      value={editForm?.price}
                      onChange={(e) => setEditForm({ ...editForm!, price: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Icon Name (e.g., Globe, Bot)</label>
                    <input
                      type="text"
                      value={editForm?.iconName}
                      onChange={(e) => setEditForm({ ...editForm!, iconName: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Features (comma separated)</label>
                    <input
                      type="text"
                      value={editForm?.features.join(', ')}
                      onChange={(e) => setEditForm({ ...editForm!, features: e.target.value.split(',').map(f => f.trim()).filter(f => f !== '') })}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Description</label>
                  <textarea
                    value={editForm?.description}
                    onChange={(e) => setEditForm({ ...editForm!, description: e.target.value })}
                    className={`${inputClass} h-20`}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button onClick={cancelEditing} className="p-2 text-ink-muted hover:text-ink transition-colors cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                  <button onClick={handleSave} className="p-2 text-brand hover:text-brand-hover transition-colors cursor-pointer">
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-ink font-bold">{service.title}</h3>
                  <p className="text-ink-muted text-sm">{service.description}</p>
                  <span className="text-brand font-bold text-sm">{service.price}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => startEditing(service)}
                    className="p-2 text-ink-muted hover:text-brand hover:bg-sand rounded-lg transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="p-2 text-ink-muted hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageServices;

import { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { PricingPlan } from '../../data/portfolioData';
import { Plus, Edit2, Trash2, X, Check, Star } from 'lucide-react';

const ManagePricing = () => {
  const { pricingPlans, updatePricingPlan, addPricingPlan, deletePricingPlan } = usePortfolio();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<PricingPlan | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const startEditing = (plan: PricingPlan) => {
    setEditingId(plan.id);
    setEditForm({ ...plan });
    setIsAdding(false);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm(null);
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!editForm?.name || !editForm?.price) {
      alert('Name and Price are required');
      return;
    }
    if (editForm) {
      if (isAdding) {
        addPricingPlan(editForm);
      } else {
        updatePricingPlan(editForm);
      }
      cancelEditing();
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this pricing plan?')) {
      deletePricingPlan(id);
    }
  };

  const startAdding = () => {
    const newPlan: PricingPlan = {
      id: Date.now().toString(),
      name: '',
      price: '',
      period: 'one-time',
      description: '',
      features: [],
      popular: false,
      color: 'from-emerald-600 to-teal-500',
    };
    setEditForm(newPlan);
    setIsAdding(true);
    setEditingId(newPlan.id);
  };

  const inputClass =
    'w-full bg-canvas border border-border-warm rounded-lg px-3 py-2 text-ink text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15';

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-ink font-heading">Manage Pricing Plans</h1>
        <button
          onClick={startAdding}
          className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-brand/20 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Add Plan
        </button>
      </div>

      <div className="space-y-4">
        {isAdding && editForm && (
          <div className="card-surface p-6 rounded-2xl border-2 border-brand/30">
            <h2 className="text-ink font-bold font-heading mb-4">New Pricing Plan</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Plan Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. Business Website"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Price</label>
                  <input
                    type="text"
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. ₹7,999"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Period</label>
                  <input
                    type="text"
                    value={editForm.period}
                    onChange={(e) => setEditForm({ ...editForm, period: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. one-time"
                  />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="new-popular"
                    checked={editForm.popular}
                    onChange={(e) => setEditForm({ ...editForm, popular: e.target.checked })}
                    className="w-4 h-4 rounded border-border-warm accent-brand cursor-pointer"
                  />
                  <label htmlFor="new-popular" className="text-sm font-medium text-ink cursor-pointer">Mark as Popular</label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">Description</label>
                <input
                  type="text"
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className={inputClass}
                  placeholder="Short description of the plan"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">Features (comma separated)</label>
                <textarea
                  value={editForm.features.join(', ')}
                  onChange={(e) => setEditForm({ ...editForm, features: e.target.value.split(',').map(f => f.trim()).filter(f => f !== '') })}
                  className={`${inputClass} h-20`}
                  placeholder="Feature 1, Feature 2, ..."
                />
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={cancelEditing} className="px-4 py-2 text-ink-muted hover:text-ink transition-colors cursor-pointer">
                  Cancel
                </button>
                <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-brand hover:bg-brand-hover text-white rounded-xl transition-colors font-bold cursor-pointer">
                  <Check className="w-5 h-5" /> Save Plan
                </button>
              </div>
            </div>
          </div>
        )}

        {pricingPlans.map((plan) => (
          <div key={plan.id} className={`card-surface p-6 rounded-2xl ${plan.popular ? 'ring-2 ring-brand/40' : ''}`}>
            {editingId === plan.id && !isAdding ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Plan Name</label>
                    <input
                      type="text"
                      value={editForm?.name}
                      onChange={(e) => setEditForm({ ...editForm!, name: e.target.value })}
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
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Period</label>
                    <input
                      type="text"
                      value={editForm?.period}
                      onChange={(e) => setEditForm({ ...editForm!, period: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id={`popular-${plan.id}`}
                      checked={editForm?.popular}
                      onChange={(e) => setEditForm({ ...editForm!, popular: e.target.checked })}
                      className="w-4 h-4 rounded border-border-warm accent-brand cursor-pointer"
                    />
                    <label htmlFor={`popular-${plan.id}`} className="text-sm font-medium text-ink cursor-pointer">Mark as Popular</label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Features (comma separated)</label>
                  <textarea
                    value={editForm?.features.join(', ')}
                    onChange={(e) => setEditForm({ ...editForm!, features: e.target.value.split(',').map(f => f.trim()).filter(f => f !== '') })}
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
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-ink font-bold">{plan.name}</h3>
                    {plan.popular && <Star className="w-4 h-4 text-amber-warm fill-amber-warm" />}
                  </div>
                  <p className="text-ink-muted text-sm">{plan.description}</p>
                  <span className="text-brand font-bold text-sm">{plan.price} / {plan.period}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => startEditing(plan)}
                    className="p-2 text-ink-muted hover:text-brand hover:bg-sand rounded-lg transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(plan.id)}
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

export default ManagePricing;

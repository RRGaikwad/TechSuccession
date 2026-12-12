import { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Testimonial } from '../../data/portfolioData';
import { Edit2, X, Check, Plus, Trash2 } from 'lucide-react';

const ManageTestimonials = () => {
  const { testimonials, updateTestimonial, addTestimonial, deleteTestimonial } = usePortfolio();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Testimonial | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const startEditing = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setEditForm({ ...testimonial });
    setIsAdding(false);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm(null);
    setIsAdding(false);
  };

  const handleSave = () => {
    if (!editForm?.name || !editForm?.content) {
      alert('Name and Content are required');
      return;
    }
    if (editForm) {
      if (isAdding) {
        addTestimonial(editForm);
      } else {
        updateTestimonial(editForm);
      }
      cancelEditing();
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      deleteTestimonial(id);
    }
  };

  const startAdding = () => {
    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      name: '',
      role: '',
      content: '',
      rating: 5,
      avatar: '',
    };
    setEditForm(newTestimonial);
    setIsAdding(true);
    setEditingId(newTestimonial.id);
  };

  const inputClass =
    'w-full bg-canvas border border-border-warm rounded-lg px-3 py-2 text-ink text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15';

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-ink font-heading">Manage Testimonials</h1>
        <button
          onClick={startAdding}
          className="flex items-center gap-2 bg-brand hover:bg-brand-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-brand/20 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Add Testimonial
        </button>
      </div>

      <div className="space-y-4">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="card-surface p-6 rounded-2xl">
            {editingId === testimonial.id ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Name</label>
                    <input
                      type="text"
                      value={editForm?.name}
                      onChange={(e) => setEditForm({ ...editForm!, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Role</label>
                    <input
                      type="text"
                      value={editForm?.role}
                      onChange={(e) => setEditForm({ ...editForm!, role: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Avatar Initials (e.g., JD)</label>
                    <input
                      type="text"
                      value={editForm?.avatar}
                      onChange={(e) => setEditForm({ ...editForm!, avatar: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted mb-1">Rating (1-5)</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={editForm?.rating}
                      onChange={(e) => setEditForm({ ...editForm!, rating: parseInt(e.target.value) })}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-muted mb-1">Content</label>
                  <textarea
                    value={editForm?.content}
                    onChange={(e) => setEditForm({ ...editForm!, content: e.target.value })}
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
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold">
                      {testimonial.avatar}
                    </div>
                    <h3 className="text-ink font-bold">{testimonial.name}</h3>
                  </div>
                  <p className="text-ink-muted text-sm italic">"{testimonial.content}"</p>
                  <span className="text-xs text-ink-subtle">{testimonial.role}</span>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => startEditing(testimonial)}
                    className="p-2 text-ink-muted hover:text-brand hover:bg-sand rounded-lg transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(testimonial.id)}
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

export default ManageTestimonials;

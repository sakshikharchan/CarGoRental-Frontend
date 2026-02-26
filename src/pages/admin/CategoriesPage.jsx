import React, { useEffect, useState } from 'react';
import { categoriesAPI } from '../../services/api';
import { Loading, EmptyState, Alert, Modal } from '../../components/common/UIComponents';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetch = async () => {
    setLoading(true);
    try {
      const r = await categoriesAPI.getAll();
      if (r.success) setCategories(r.data || []);
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, []);

  const openAdd = () => { setEditId(null); setForm({ name: '', description: '' }); setShowModal(true); };
  const openEdit = (c) => { setEditId(c.id); setForm({ name: c.name || '', description: c.description || '' }); setShowModal(true); };

  const handleSave = async () => {
    setSaving(true); setError('');
    try {
      const r = editId ? await categoriesAPI.update(editId, form) : await categoriesAPI.create(form);
      if (r.success) { setSuccess(editId ? 'Category updated!' : 'Category added!'); setShowModal(false); fetch(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      const r = await categoriesAPI.delete(id);
      if (r.success) { setSuccess('Deleted.'); fetch(); }
      else setError(r.message);
    } catch (e) { setError(e.message); }
  };

  const CAT_ICONS = ['🚘', '🏎', '🚐', '🚌', '🛻', '🚙', '🏍', '⚡', '🌿', '🎯'];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Manage vehicle categories</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Add Category</button>
      </div>
      {success && <Alert type="success">{success}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? <Loading /> : categories.length === 0 ? (
        <EmptyState icon="🏷" title="No categories yet" desc="Create categories to organize your fleet" />
      ) : (
        <div className="grid-3">
          {categories.map((c, i) => (
            <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                {CAT_ICONS[i % CAT_ICONS.length]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', marginBottom: 4 }}>{c.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.description || 'No description'}</div>
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                <button className="btn-icon" onClick={() => openEdit(c)} title="Edit">✏️</button>
                <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(c.id)} title="Delete">🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <Modal title={editId ? 'Edit Category' : 'Add Category'} onClose={() => setShowModal(false)}>
          <div className="form-group">
            <label className="form-label">Category Name *</label>
            <input className="form-input" placeholder="e.g. SUV, Luxury, Economy" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" placeholder="Describe this category..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} />
          </div>
          {error && <Alert type="error">{error}</Alert>}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className="btn-cg-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn-cg-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : editId ? 'Update' : 'Add'}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

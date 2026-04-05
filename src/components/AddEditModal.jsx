import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';

const EMPTY_FORM = {
  date: '', description: '', category: 'Food', type: 'expense', amount: '',
};

export default function AddEditModal({ editData, onClose }) {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (editData) {
      setForm({ ...editData, amount: String(editData.amount) });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editData]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.date)        errs.date        = 'Date is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount';
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (editData) {
      updateTransaction(editData.id, form);
    } else {
      addTransaction(form);
    }
    onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={editData ? 'Edit Transaction' : 'Add Transaction'}>
        <div className="modal-header">
          <h2 className="modal-title">{editData ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Date */}
        <div className="form-group">
          <label className="form-label">Date</label>
          <input type="date" className="form-input" value={form.date} onChange={set('date')} />
          {errors.date && <p className="error-msg">{errors.date}</p>}
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            type="text" className="form-input"
            placeholder="e.g. Monthly salary"
            value={form.description} onChange={set('description')}
          />
          {errors.description && <p className="error-msg">{errors.description}</p>}
        </div>

        {/* Amount */}
        <div className="form-group">
          <label className="form-label">Amount ($)</label>
          <input
            type="number" className="form-input" min="0" step="0.01"
            placeholder="0.00"
            value={form.amount} onChange={set('amount')}
          />
          {errors.amount && <p className="error-msg">{errors.amount}</p>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Type */}
        <div className="form-group">
          <label className="form-label">Type</label>
          <select className="form-select" value={form.type} onChange={set('type')}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={handleSave}>
            {editData ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}

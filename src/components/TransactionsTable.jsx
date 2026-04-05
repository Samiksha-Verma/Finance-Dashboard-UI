import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers';
import EmptyState from './EmptyState';
import AddEditModal from './AddEditModal';

const SortIcon = ({ field, sortField, sortDir }) => {
  if (sortField !== field) return <span style={{ opacity: 0.35 }}>↕</span>;
  return <span>{sortDir === 'asc' ? '↑' : '↓'}</span>;
};

export default function TransactionsTable() {
  const {
    filteredTransactions, isAdmin,
    search, setSearch,
    filter, setFilter,
    sortField, sortDir, toggleSort,
    deleteTransaction,
  } = useApp();

  const [editData, setEditData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const openAdd  = () => { setEditData(null); setShowModal(true); };
  const openEdit = (tx) => { setEditData(tx); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditData(null); };

  const handleDelete = (tx) => {
    if (window.confirm(`Delete "${tx.description}"?`)) {
      deleteTransaction(tx.id);
    }
  };

  const cols = [
    { field: 'date',        label: 'Date'        },
    { field: 'description', label: 'Description' },
    { field: 'category',    label: 'Category'    },
    { field: 'type',        label: 'Type'        },
    { field: 'amount',      label: 'Amount', right: true },
  ];

  return (
    <>
      <div className="card">
        {/* Controls row */}
        <div className="txn-header">
          <h3 className="card-title" style={{ margin: 0 }}>Transactions</h3>
          <div className="txn-controls">
            {/* Search */}
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                className="search-input"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search transactions"
              />
            </div>

            {/* Filter */}
            {['all', 'income', 'expense'].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}

            {/* Export */}
            <button className="export-btn" onClick={() => exportToCSV(filteredTransactions)}>
              ⬇ Export CSV
            </button>

            {/* Add (admin only) */}
            {isAdmin && (
              <button className="add-btn" onClick={openAdd}>
                + Add
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="table-wrap">
          <table aria-label="Transactions table">
            <thead>
              <tr>
                {cols.map(({ field, label, right }) => (
                  <th
                    key={field}
                    className={right ? 'right' : ''}
                    onClick={() => toggleSort(field)}
                    title={`Sort by ${label}`}
                  >
                    {label}&nbsp;
                    <SortIcon field={field} sortField={sortField} sortDir={sortDir} />
                  </th>
                ))}
                {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5}>
                    <EmptyState
                      icon="📭"
                      title="No transactions found"
                      subtitle={search ? 'Try a different search term.' : 'Add your first transaction.'}
                    />
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td style={{ color: 'var(--text-3)', whiteSpace: 'nowrap' }}>
                      {formatDate(tx.date)}
                    </td>
                    <td className="bold">{tx.description}</td>
                    <td><span className="badge">{tx.category}</span></td>
                    <td>
                      <span className={`type-tag ${tx.type}`}>
                        {tx.type === 'income' ? '↗' : '↙'}&nbsp;
                        {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                      </span>
                    </td>
                    <td className={`right amount-cell ${tx.type}`}>
                      {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                    </td>
                    {isAdmin && (
                      <td className="center" style={{ whiteSpace: 'nowrap' }}>
                        <button
                          className="action-btn"
                          onClick={() => openEdit(tx)}
                          title="Edit"
                          aria-label={`Edit ${tx.description}`}
                        >
                          ✏️
                        </button>
                        <button
                          className="action-btn"
                          onClick={() => handleDelete(tx)}
                          title="Delete"
                          aria-label={`Delete ${tx.description}`}
                        >
                          🗑️
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Row count */}
        {filteredTransactions.length > 0 && (
          <p style={{ marginTop: 14, color: 'var(--text-4)', fontSize: 12, textAlign: 'right' }}>
            Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Modal */}
      {showModal && <AddEditModal editData={editData} onClose={closeModal} />}
    </>
  );
}

// import React, { useEffect, useState } from 'react';
// import { carsAPI, categoriesAPI, vendorsAPI } from '../../services/api';
// import { Loading, EmptyState, Alert, AvailBadge, Modal, Pagination } from '../../components/common/UIComponents';
// import { useAuth } from '../../context/AuthContext';

// const BASE_URL = 'http://localhost:8080/api';
// const getToken = () => localStorage.getItem('accessToken');
// const authHeaders = () => ({
//   'Content-Type': 'application/json',
//   ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
// });

// // GET /api/vendor/profile → returns vendors row (v.*), so .id = vendors.id
// // This is VENDOR-accessible (unlike GET /api/vendors which is ADMIN-only)
// const fetchMyVendorProfile = () =>
//   fetch(`${BASE_URL}/vendor/profile`, { headers: authHeaders() }).then(r => r.json());

// const EMPTY_FORM = {
//   brand: '', model: '', year: '', registrationNo: '', color: '',
//   seats: '', dailyRate: '', categoryId: '', fuelType: '', transmission: '',
//   imageUrl: '', vendorId: ''
// };

// export default function CarsPage({ vendorId: vendorUserId }) {
//   // vendorUserId = users.id from JWT (NOT vendors.id — different tables!)
//   // resolvedVendorId = vendors.id — the actual FK cars.vendor_id references
//   const { isAdmin } = useAuth();

//   const [cars, setCars] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [vendors, setVendors] = useState([]);
//   const [resolvedVendorId, setResolvedVendorId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [page, setPage] = useState(0);
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState(EMPTY_FORM);
//   const [saving, setSaving] = useState(false);
//   const [search, setSearch] = useState('');
//   const [editId, setEditId] = useState(null);

//   // ── Resolve vendors.id for vendor role ────────────────────────────────────
//   // BUG FIXED: carsAPI.getByVendor(vendorUserId) was passing users.id=4 but
//   // the DB query does WHERE vendor_id=? and vendors.id=1 → 0 results.
//   // FIX: Call GET /api/vendor/profile (vendor-accessible) which returns v.*
//   // so response.data.id = vendors.id ✅
//   useEffect(() => {
//     if (isAdmin()) return;
//     fetchMyVendorProfile()
//       .then(res => {
//         const row = res?.data || res;
//         if (row?.id) setResolvedVendorId(Number(row.id));
//       })
//       .catch(() => { });
//   }, []);

//   const fetchData = async () => {
//     setLoading(true); setError('');
//     try {
//       let res;
//       if (!isAdmin()) {
//         if (!resolvedVendorId) { setLoading(false); return; } // wait for profile to load
//         // ✅ Use resolvedVendorId (vendors.id), NOT vendorUserId (users.id)
//         res = await carsAPI.getByVendor(resolvedVendorId, page);
//       } else {
//         res = await carsAPI.getAll(page);
//       }
//       if (res.success) setCars(res.data || []);
//       else setError(res.message || 'Failed to load cars');

//       const catRes = await categoriesAPI.getAll();
//       if (catRes.success) setCategories(catRes.data || []);

//       // Admin: load vendor dropdown
//       if (isAdmin()) {
//         const vendorRes = await vendorsAPI.getAll(0, 100);
//         if (vendorRes.success) setVendors(vendorRes.data || []);
//       }
//     } catch (e) { setError(e.message); }
//     finally { setLoading(false); }
//   };

//   // Refetch when resolvedVendorId becomes available (vendor role)
//   useEffect(() => { fetchData(); }, [page, resolvedVendorId]);

//   useEffect(() => {
//     if (success) { const t = setTimeout(() => setSuccess(''), 4000); return () => clearTimeout(t); }
//   }, [success]);

//   const openAdd = () => {
//     setEditId(null);
//     setForm({ ...EMPTY_FORM, vendorId: isAdmin() ? '' : (resolvedVendorId || '') });
//     setError('');
//     setShowModal(true);
//   };

//   const openEdit = (car) => {
//     setEditId(car.id);
//     setForm({
//       brand: car.brand || '', model: car.model || '', year: car.year || '',
//       registrationNo: car.registrationNo || '', color: car.color || '',
//       seats: car.seats || '', dailyRate: car.dailyRate || '',
//       categoryId: car.categoryId || '', fuelType: car.fuelType || '',
//       transmission: car.transmission || '', imageUrl: car.imageUrl || '',
//       vendorId: car.vendorId || resolvedVendorId || ''
//     });
//     setError('');
//     setShowModal(true);
//   };

//   const handleSave = async () => {
//     if (!form.brand.trim()) { setError('Brand is required'); return; }
//     if (!form.model.trim()) { setError('Model is required'); return; }
//     if (!form.dailyRate) { setError('Daily Rate is required'); return; }

//     // Admin picks from dropdown; vendor uses resolvedVendorId
//     const finalVendorId = Number(form.vendorId || resolvedVendorId || 0);
//     if (!finalVendorId) {
//       setError(isAdmin()
//         ? 'Please select a vendor from the dropdown.'
//         : 'Could not load your vendor account. Please reload the page.');
//       return;
//     }

//     setSaving(true); setError('');
//     try {
//       const payload = {
//         vendorId: finalVendorId,
//         brand: form.brand.trim(),
//         model: form.model.trim(),
//         year: form.year ? Number(form.year) : null,
//         registrationNo: form.registrationNo.trim(),
//         color: form.color.trim(),
//         seats: form.seats ? Number(form.seats) : null,
//         dailyRate: Number(form.dailyRate),
//         categoryId: form.categoryId ? Number(form.categoryId) : null,
//         fuelType: form.fuelType || null,
//         transmission: form.transmission || null,
//         imageUrl: form.imageUrl.trim() || null,
//         isAvailable: true,
//       };
//       const res = editId ? await carsAPI.update(editId, payload) : await carsAPI.add(payload);
//       if (res.success) {
//         setSuccess(editId ? 'Car updated successfully!' : 'Car added successfully!');
//         setShowModal(false);
//         fetchData();
//       } else {
//         setError(res.message || 'Operation failed.');
//       }
//     } catch (e) { setError(e.message || 'Connection error'); }
//     finally { setSaving(false); }
//   };

//   const toggleAvail = async (car) => {
//     try {
//       const res = await carsAPI.toggleAvailability(car.id, !car.available);
//       if (res.success) { setSuccess('Availability updated.'); fetchData(); }
//       else setError(res.message);
//     } catch (e) { setError(e.message); }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Delete this car? This cannot be undone.')) return;
//     try {
//       const res = await carsAPI.delete(id);
//       if (res.success) { setSuccess('Car deleted.'); fetchData(); }
//       else setError(res.message);
//     } catch (e) { setError(e.message); }
//   };

//   const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
//   const filtered = cars.filter(c =>
//     !search || `${c.brand} ${c.model} ${c.registrationNo}`.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="page-container">
//       <div className="page-header">
//         <div>
//           <h1 className="page-title">{vendorUserId ? 'My Cars' : 'Car Management'}</h1>
//           <p className="page-subtitle">Manage your fleet — {cars.length} vehicles total</p>
//         </div>
//         <button className="btn-primary" onClick={openAdd}
//           disabled={!isAdmin() && !resolvedVendorId}>
//           + Add Car
//         </button>
//       </div>

//       {success && <Alert type="success">{success}</Alert>}
//       {error && !showModal && <Alert type="error">{error}</Alert>}

//       {!isAdmin() && !resolvedVendorId && !loading && (
//         <Alert type="error">Could not load your vendor profile. Please reload the page.</Alert>
//       )}

//       {loading ? <Loading /> : (
//         <div className="table-container">
//           <div className="table-header">
//             <div className="table-title">Fleet</div>
//             <div className="search-bar" style={{ flex: 1, justifyContent: 'flex-end', maxWidth: 360 }}>
//               <div className="search-input-wrap">
//                 <span className="search-icon">🔍</span>
//                 <input className="form-input" placeholder="Search by brand, model, plate..."
//                   value={search} onChange={e => setSearch(e.target.value)} />
//               </div>
//             </div>
//           </div>

//           {filtered.length === 0 ? (
//             <EmptyState icon="🚘" title="No cars found" desc="Add your first car to start building your fleet" />
//           ) : (
//             <table>
//               <thead>
//                 <tr>
//                   <th>Vehicle</th><th>Plate</th><th>Category</th>
//                   <th>Fuel / Trans</th><th>Seats</th><th>Daily Rate</th>
//                   <th>Status</th><th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filtered.map(car => (
//                   <tr key={car.id}>
//                     <td>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                         {car.imageUrl ? (
//                           <img src={car.imageUrl} alt={car.brand}
//                             style={{ width: 52, height: 38, objectFit: 'cover', borderRadius: 6, flexShrink: 0, border: '1px solid var(--border)' }}
//                             onError={e => e.target.style.display = 'none'} />
//                         ) : (
//                           <div style={{ width: 52, height: 38, background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🚘</div>
//                         )}
//                         <div>
//                           <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
//                           <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{car.year}{car.color ? ` · ${car.color}` : ''}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, background: 'var(--bg2)', padding: '3px 8px', borderRadius: 5 }}>{car.registrationNo || '—'}</span></td>
//                     <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{car.categoryName || categories.find(c => c.id === car.categoryId)?.name || '—'}</td>
//                     <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{[car.fuelType, car.transmission].filter(Boolean).join(' / ') || '—'}</td>
//                     <td>{car.seats || '—'}</td>
//                     <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}/day</td>
//                     <td>
//                       <button onClick={() => toggleAvail(car)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
//                         <AvailBadge available={car.available} />
//                       </button>
//                     </td>
//                     <td>
//                       <div style={{ display: 'flex', gap: 6 }}>
//                         <button className="btn-icon" onClick={() => openEdit(car)} title="Edit">✏️</button>
//                         <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(car.id)} title="Delete">🗑</button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//           <Pagination page={page} onPageChange={setPage} hasMore={cars.length === 10} />
//         </div>
//       )}

//       {showModal && (
//         <Modal title={editId ? 'Edit Car' : 'Add New Car'} onClose={() => { setShowModal(false); setError(''); }} size="600px">

//           {/* ADMIN: Vendor dropdown */}
//           {isAdmin() && (
//             <div className="form-group" style={{ marginBottom: 16 }}>
//               <label className="form-label">Vendor <span style={{ color: 'var(--danger)' }}>*</span></label>
//               <select className="form-select" value={form.vendorId} onChange={set('vendorId')}>
//                 <option value="">— Select a vendor —</option>
//                 {vendors.map(v => (
//                   <option key={v.id} value={v.id}>
//                     {v.companyName}{v.userFullName ? ` (${v.userFullName})` : ''}
//                   </option>
//                 ))}
//               </select>
//               {vendors.length === 0 && <div style={{ fontSize: 12, color: 'orange', marginTop: 4 }}>⚠️ No approved vendors found.</div>}
//             </div>
//           )}

//           {/* VENDOR: Show info */}
//           {!isAdmin() && (
//             <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 14px', marginBottom: 16, fontSize: 13, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
//               <span>🏢</span>
//               <span>{resolvedVendorId ? `Adding to your fleet (Vendor ID: ${resolvedVendorId})` : '⏳ Loading...'}</span>
//             </div>
//           )}

//           <div className="form-row">
//             <div className="form-group">
//               <label className="form-label">Brand <span style={{ color: 'var(--danger)' }}>*</span></label>
//               <input className="form-input" placeholder="e.g. Toyota" value={form.brand} onChange={set('brand')} />
//             </div>
//             <div className="form-group">
//               <label className="form-label">Model <span style={{ color: 'var(--danger)' }}>*</span></label>
//               <input className="form-input" placeholder="e.g. Innova Crysta" value={form.model} onChange={set('model')} />
//             </div>
//           </div>
//           <div className="form-row">
//             <div className="form-group">
//               <label className="form-label">Year</label>
//               <input className="form-input" type="number" placeholder="2024" value={form.year} onChange={set('year')} min="1990" max="2030" />
//             </div>
//             <div className="form-group">
//               <label className="form-label">Registration No.</label>
//               <input className="form-input" placeholder="MH-01-AA-1234" value={form.registrationNo} onChange={set('registrationNo')} />
//             </div>
//           </div>
//           <div className="form-row">
//             <div className="form-group">
//               <label className="form-label">Color</label>
//               <input className="form-input" placeholder="e.g. White" value={form.color} onChange={set('color')} />
//             </div>
//             <div className="form-group">
//               <label className="form-label">Seats</label>
//               <input className="form-input" type="number" placeholder="5" value={form.seats} onChange={set('seats')} min="1" max="20" />
//             </div>
//           </div>
//           <div className="form-row">
//             <div className="form-group">
//               <label className="form-label">Fuel Type</label>
//               <select className="form-select" value={form.fuelType} onChange={set('fuelType')}>
//                 <option value="">Select fuel type</option>
//                 <option value="PETROL">Petrol</option>
//                 <option value="DIESEL">Diesel</option>
//                 <option value="ELECTRIC">Electric</option>
//                 <option value="HYBRID">Hybrid</option>
//                 <option value="CNG">CNG</option>
//               </select>
//             </div>
//             <div className="form-group">
//               <label className="form-label">Transmission</label>
//               <select className="form-select" value={form.transmission} onChange={set('transmission')}>
//                 <option value="">Select transmission</option>
//                 <option value="MANUAL">Manual</option>
//                 <option value="AUTOMATIC">Automatic</option>
//               </select>
//             </div>
//           </div>
//           <div className="form-row">
//             <div className="form-group">
//               <label className="form-label">Daily Rate (₹) <span style={{ color: 'var(--danger)' }}>*</span></label>
//               <input className="form-input" type="number" placeholder="2000" value={form.dailyRate} onChange={set('dailyRate')} min="0" />
//             </div>
//             <div className="form-group">
//               <label className="form-label">Category</label>
//               <select className="form-select" value={form.categoryId} onChange={set('categoryId')}>
//                 <option value="">Select category</option>
//                 {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//               </select>
//             </div>
//           </div>
//           <div className="form-group">
//             <label className="form-label">Image URL</label>
//             <input className="form-input" placeholder="https://example.com/car.jpg" value={form.imageUrl} onChange={set('imageUrl')} />
//             {form.imageUrl && (
//               <img src={form.imageUrl} alt="preview"
//                 style={{ marginTop: 8, width: '100%', maxHeight: 130, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }}
//                 onError={e => e.target.style.display = 'none'} />
//             )}
//           </div>

//           {error && <Alert type="error">{error}</Alert>}

//           <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
//             <button className="btn-cg-secondary" onClick={() => { setShowModal(false); setError(''); }}>Cancel</button>
//             <button className="btn-cg-primary" onClick={handleSave}
//               disabled={saving || (!isAdmin() && !resolvedVendorId)}>
//               {saving ? 'Saving...' : editId ? 'Update Car' : 'Add Car'}
//             </button>
//           </div>
//         </Modal>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { carsAPI, categoriesAPI, vendorsAPI } from '../../services/api';
import { Loading, EmptyState, Alert, AvailBadge, Modal, Pagination } from '../../components/common/UIComponents';
import { useAuth } from '../../context/AuthContext';

const BASE_URL = 'http://localhost:8080/api';
const getToken = () => localStorage.getItem('accessToken');
const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

// GET /api/vendor/profile → returns vendors row (v.*), so .id = vendors.id
// This is VENDOR-accessible (unlike GET /api/vendors which is ADMIN-only)
const fetchMyVendorProfile = () =>
  fetch(`${BASE_URL}/vendor/profile`, { headers: authHeaders() }).then(r => r.json());

const EMPTY_FORM = {
  brand: '', model: '', year: '', registrationNo: '', color: '',
  seats: '', dailyRate: '', categoryId: '', fuelType: '', transmission: '',
  imageUrl: '', vendorId: ''
};

export default function CarsPage({ vendorId: vendorUserId }) {
  // vendorUserId = users.id from JWT (NOT vendors.id — different tables!)
  // resolvedVendorId = vendors.id — the actual FK cars.vendor_id references
  const { isAdmin } = useAuth();

  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [resolvedVendorId, setResolvedVendorId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  // ── Resolve vendors.id for vendor role ────────────────────────────────────
  // BUG FIXED: carsAPI.getByVendor(vendorUserId) was passing users.id=4 but
  // the DB query does WHERE vendor_id=? and vendors.id=1 → 0 results.
  // FIX: Call GET /api/vendor/profile (vendor-accessible) which returns v.*
  // so response.data.id = vendors.id ✅
  useEffect(() => {
    if (isAdmin()) return;
    fetchMyVendorProfile()
      .then(res => {
        const row = res?.data || res;
        if (row?.id) setResolvedVendorId(Number(row.id));
      })
      .catch(() => { });
  }, []);

  const fetchData = async () => {
    setLoading(true); setError('');
    try {
      let res;
      if (!isAdmin()) {
        if (!resolvedVendorId) { setLoading(false); return; } // wait for profile to load
        // ✅ Use resolvedVendorId (vendors.id), NOT vendorUserId (users.id)
        res = await carsAPI.getByVendor(resolvedVendorId, page);
      } else {
        res = await carsAPI.getAll(page);
      }
      if (res.success) setCars(res.data || []);
      else setError(res.message || 'Failed to load cars');

      const catRes = await categoriesAPI.getAll();
      if (catRes.success) setCategories(catRes.data || []);

      // Admin: load vendor dropdown
      if (isAdmin()) {
        const vendorRes = await vendorsAPI.getAll(0, 100);
        if (vendorRes.success) setVendors(vendorRes.data || []);
      }
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  // Refetch when resolvedVendorId becomes available (vendor role)
  useEffect(() => { fetchData(); }, [page, resolvedVendorId]);

  useEffect(() => {
    if (success) { const t = setTimeout(() => setSuccess(''), 4000); return () => clearTimeout(t); }
  }, [success]);

  const openAdd = () => {
    setEditId(null);
    setForm({ ...EMPTY_FORM, vendorId: isAdmin() ? '' : (resolvedVendorId || '') });
    setError('');
    setShowModal(true);
  };

  const openEdit = (car) => {
    setEditId(car.id);
    setForm({
      brand: car.brand || '', model: car.model || '', year: car.year || '',
      registrationNo: car.registrationNo || '', color: car.color || '',
      seats: car.seats || '', dailyRate: car.dailyRate || '',
      categoryId: car.categoryId || '', fuelType: car.fuelType || '',
      transmission: car.transmission || '', imageUrl: car.imageUrl || '',
      vendorId: car.vendorId || car.vendor_id || resolvedVendorId || ''
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.brand.trim()) { setError('Brand is required'); return; }
    if (!form.model.trim()) { setError('Model is required'); return; }
    if (!form.dailyRate) { setError('Daily Rate is required'); return; }

    // Admin picks from dropdown; vendor uses resolvedVendorId
    const finalVendorId = Number(form.vendorId || resolvedVendorId || 0);
    if (!finalVendorId) {
      setError(isAdmin()
        ? 'Please select a vendor from the dropdown.'
        : 'Could not load your vendor account. Please reload the page.');
      return;
    }

    setSaving(true); setError('');
    try {
      const payload = {
        vendorId: finalVendorId,
        brand: form.brand.trim(),
        model: form.model.trim(),
        year: form.year ? Number(form.year) : null,
        registrationNo: form.registrationNo.trim(),
        color: form.color.trim(),
        seats: form.seats ? Number(form.seats) : null,
        dailyRate: Number(form.dailyRate),
        categoryId: form.categoryId ? Number(form.categoryId) : null,
        fuelType: form.fuelType || null,
        transmission: form.transmission || null,
        imageUrl: form.imageUrl.trim() || null,
        isAvailable: true,
      };
      const res = editId ? await carsAPI.update(editId, payload) : await carsAPI.add(payload);
      if (res.success) {
        setSuccess(editId ? 'Car updated successfully!' : 'Car added successfully!');
        setShowModal(false);
        fetchData();
      } else {
        setError(res.message || 'Operation failed.');
      }
    } catch (e) { setError(e.message || 'Connection error'); }
    finally { setSaving(false); }
  };

  const toggleAvail = async (car) => {
    try {
      // FIX: backend may return isAvailable or available — handle both
      const currentAvail = car.isAvailable !== undefined ? car.isAvailable : car.available;
      const res = await carsAPI.toggleAvailability(car.id, !currentAvail);
      if (res.success) { setSuccess('Availability updated.'); fetchData(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car? This cannot be undone.')) return;
    try {
      const res = await carsAPI.delete(id);
      if (res.success) { setSuccess('Car deleted.'); fetchData(); }
      else setError(res.message);
    } catch (e) { setError(e.message); }
  };

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const filtered = cars.filter(c =>
    !search || `${c.brand} ${c.model} ${c.registrationNo}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">{vendorUserId ? 'My Cars' : 'Car Management'}</h1>
          <p className="page-subtitle">Manage your fleet — {cars.length} vehicles total</p>
        </div>
        <button className="btn-primary" onClick={openAdd}
          disabled={!isAdmin() && !resolvedVendorId}>
          + Add Car
        </button>
      </div>

      {success && <Alert type="success">{success}</Alert>}
      {error && !showModal && <Alert type="error">{error}</Alert>}

      {!isAdmin() && !resolvedVendorId && !loading && (
        <Alert type="error">Could not load your vendor profile. Please reload the page.</Alert>
      )}

      {loading ? <Loading /> : (
        <div className="table-container">
          <div className="table-header">
            <div className="table-title">Fleet</div>
            <div className="search-bar" style={{ flex: 1, justifyContent: 'flex-end', maxWidth: 360 }}>
              <div className="search-input-wrap">
                <span className="search-icon">🔍</span>
                <input className="form-input" placeholder="Search by brand, model, plate..."
                  value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon="🚘" title="No cars found" desc="Add your first car to start building your fleet" />
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Vehicle</th><th>Plate</th><th>Category</th>
                  <th>Fuel / Trans</th><th>Seats</th><th>Daily Rate</th>
                  <th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(car => (
                  <tr key={car.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {car.imageUrl ? (
                          <img src={car.imageUrl} alt={car.brand}
                            style={{ width: 52, height: 38, objectFit: 'cover', borderRadius: 6, flexShrink: 0, border: '1px solid var(--border)' }}
                            onError={e => e.target.style.display = 'none'} />
                        ) : (
                          <div style={{ width: 52, height: 38, background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🚘</div>
                        )}
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{car.brand} {car.model}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{car.year}{car.color ? ` · ${car.color}` : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, background: 'var(--bg2)', padding: '3px 8px', borderRadius: 5 }}>{car.registrationNo || '—'}</span></td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{car.categoryName || categories.find(c => c.id === car.categoryId)?.name || '—'}</td>
                    <td style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{[car.fuelType, car.transmission].filter(Boolean).join(' / ') || '—'}</td>
                    <td>{car.seats || '—'}</td>
                    <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{Number(car.dailyRate || 0).toLocaleString('en-IN')}/day</td>
                    <td>
                      <button onClick={() => toggleAvail(car)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                        <AvailBadge available={car.isAvailable !== undefined ? car.isAvailable : car.available} />
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-icon" onClick={() => openEdit(car)} title="Edit">✏️</button>
                        <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(car.id)} title="Delete">🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Pagination page={page} onPageChange={setPage} hasMore={cars.length === 10} />
        </div>
      )}

      {showModal && (
        <Modal title={editId ? 'Edit Car' : 'Add New Car'} onClose={() => { setShowModal(false); setError(''); }} size="600px">

          {/* ADMIN: Vendor dropdown */}
          {isAdmin() && (
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Vendor <span style={{ color: 'var(--danger)' }}>*</span></label>
              <select className="form-select" value={form.vendorId} onChange={set('vendorId')}>
                <option value="">— Select a vendor —</option>
                {vendors.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.company_name || v.companyName || `Vendor #${v.id}`}
                    {(v.full_name || v.userFullName) ? ` (${v.full_name || v.userFullName})` : ''}
                  </option>
                ))}
              </select>
              {vendors.length === 0 && <div style={{ fontSize: 12, color: 'orange', marginTop: 4 }}>⚠️ No approved vendors found.</div>}
            </div>
          )}

          {/* VENDOR: Show info */}
          {!isAdmin() && (
            <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 14px', marginBottom: 16, fontSize: 13, color: 'var(--text-muted)', display: 'flex', gap: 8 }}>
              <span>🏢</span>
              <span>{resolvedVendorId ? `Adding to your fleet (Vendor ID: ${resolvedVendorId})` : '⏳ Loading...'}</span>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Brand <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input className="form-input" placeholder="e.g. Toyota" value={form.brand} onChange={set('brand')} />
            </div>
            <div className="form-group">
              <label className="form-label">Model <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input className="form-input" placeholder="e.g. Innova Crysta" value={form.model} onChange={set('model')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Year</label>
              <input className="form-input" type="number" placeholder="2024" value={form.year} onChange={set('year')} min="1990" max="2030" />
            </div>
            <div className="form-group">
              <label className="form-label">Registration No.</label>
              <input className="form-input" placeholder="MH-01-AA-1234" value={form.registrationNo} onChange={set('registrationNo')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Color</label>
              <input className="form-input" placeholder="e.g. White" value={form.color} onChange={set('color')} />
            </div>
            <div className="form-group">
              <label className="form-label">Seats</label>
              <input className="form-input" type="number" placeholder="5" value={form.seats} onChange={set('seats')} min="1" max="20" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Fuel Type</label>
              <select className="form-select" value={form.fuelType} onChange={set('fuelType')}>
                <option value="">Select fuel type</option>
                <option value="PETROL">Petrol</option>
                <option value="DIESEL">Diesel</option>
                <option value="ELECTRIC">Electric</option>
                <option value="HYBRID">Hybrid</option>
                <option value="CNG">CNG</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Transmission</label>
              <select className="form-select" value={form.transmission} onChange={set('transmission')}>
                <option value="">Select transmission</option>
                <option value="MANUAL">Manual</option>
                <option value="AUTOMATIC">Automatic</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Daily Rate (₹) <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input className="form-input" type="number" placeholder="2000" value={form.dailyRate} onChange={set('dailyRate')} min="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.categoryId} onChange={set('categoryId')}>
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input className="form-input" placeholder="https://example.com/car.jpg" value={form.imageUrl} onChange={set('imageUrl')} />
            {form.imageUrl && (
              <img src={form.imageUrl} alt="preview"
                style={{ marginTop: 8, width: '100%', maxHeight: 130, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }}
                onError={e => e.target.style.display = 'none'} />
            )}
          </div>

          {error && <Alert type="error">{error}</Alert>}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
            <button className="btn-cg-secondary" onClick={() => { setShowModal(false); setError(''); }}>Cancel</button>
            <button className="btn-cg-primary" onClick={handleSave}
              disabled={saving || (!isAdmin() && !resolvedVendorId)}>
              {saving ? 'Saving...' : editId ? 'Update Car' : 'Add Car'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
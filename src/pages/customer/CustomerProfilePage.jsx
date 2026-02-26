// // import React, { useEffect, useState } from 'react';
// // import { Alert, Loading } from '../../components/common/UIComponents';

// // const BASE_URL = 'http://localhost:8080/api';
// // const getToken = () => localStorage.getItem('accessToken');
// // const authHeaders = () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` });

// // export default function CustomerProfilePage() {
// //     const [profile, setProfile] = useState(null);
// //     const [license, setLicense] = useState(null);
// //     const [loading, setLoading] = useState(true);
// //     const [saving, setSaving] = useState(false);
// //     const [error, setError] = useState('');
// //     const [success, setSuccess] = useState('');
// //     const [activeTab, setActiveTab] = useState('profile');
// //     const [form, setForm] = useState({ fullName: '', phone: '', address: '' });
// //     const [licenseForm, setLicenseForm] = useState({
// //         licenseNumber: '', licenseType: '', issuingState: '',
// //         issueDate: '', expiryDate: '', documentUrl: ''
// //     });

// //     useEffect(() => {
// //         Promise.all([
// //             fetch(`${BASE_URL}/customer/profile`, { headers: authHeaders() }).then(r => r.json()),
// //             fetch(`${BASE_URL}/customer/license/status`, { headers: authHeaders() }).then(r => r.json()),
// //         ]).then(([pRes, lRes]) => {
// //             if (pRes.success !== false) {
// //                 setProfile(pRes.data);
// //                 setForm({ fullName: pRes.data.fullName || '', phone: pRes.data.phone || '', address: pRes.data.address || '' });
// //             }
// //             if (lRes.success !== false) {
// //                 setLicense(lRes.data);
// //                 if (lRes.data && lRes.data.status !== 'NOT_SUBMITTED') {
// //                     setLicenseForm({
// //                         licenseNumber: lRes.data.licenseNumber || '',
// //                         licenseType: lRes.data.licenseType || '',
// //                         issuingState: lRes.data.issuingState || '',
// //                         issueDate: lRes.data.issueDate || '',
// //                         expiryDate: lRes.data.expiryDate || '',
// //                         documentUrl: lRes.data.documentUrl || '',
// //                     });
// //                 }
// //             }
// //         }).catch(e => setError(e.message))
// //             .finally(() => setLoading(false));
// //     }, []);

// //     const handleSaveProfile = async () => {
// //         setSaving(true); setError(''); setSuccess('');
// //         try {
// //             const res = await fetch(`${BASE_URL}/customer/profile`, {
// //                 method: 'PUT', headers: authHeaders(), body: JSON.stringify(form)
// //             }).then(r => r.json());
// //             if (res.success !== false) setSuccess('Profile updated successfully!');
// //             else setError(res.message || 'Update failed');
// //         } catch (e) { setError(e.message); }
// //         finally { setSaving(false); }
// //     };

// //     const handleSubmitLicense = async () => {
// //         setSaving(true); setError(''); setSuccess('');
// //         try {
// //             const res = await fetch(`${BASE_URL}/customer/license/submit`, {
// //                 method: 'POST', headers: authHeaders(), body: JSON.stringify(licenseForm)
// //             }).then(r => r.json());
// //             if (res.success !== false) {
// //                 setSuccess('License submitted for verification!');
// //                 setLicense({ ...licenseForm, status: 'PENDING' });
// //             } else setError(res.message || 'Submission failed');
// //         } catch (e) { setError(e.message); }
// //         finally { setSaving(false); }
// //     };

// //     if (loading) return <Loading />;

// //     const statusColor = { VERIFIED: '#16a34a', PENDING: '#d97706', REJECTED: '#dc2626', NOT_SUBMITTED: '#6b7280' };
// //     const licenseStatus = license?.status || 'NOT_SUBMITTED';

// //     return (
// //         <div className="page-container">
// //             <div className="page-header">
// //                 <div>
// //                     <h1 className="page-title">My Profile</h1>
// //                     <p className="page-subtitle">Manage your account and license verification</p>
// //                 </div>
// //             </div>

// //             {success && <Alert type="success">{success}</Alert>}
// //             {error && <Alert type="error">{error}</Alert>}

// //             {/* Tab Bar */}
// //             <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg2)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
// //                 {['profile', 'license'].map(tab => (
// //                     <button key={tab} onClick={() => setActiveTab(tab)}
// //                         style={{
// //                             padding: '8px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
// //                             fontWeight: 700, fontSize: 13, fontFamily: 'var(--font)',
// //                             background: activeTab === tab ? 'var(--card-bg)' : 'transparent',
// //                             color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)',
// //                             boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none'
// //                         }}>
// //                         {tab === 'profile' ? '👤 Profile' : '📄 License'}
// //                     </button>
// //                 ))}
// //             </div>

// //             {activeTab === 'profile' && (
// //                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
// //                     {/* Profile Form */}
// //                     <div className="table-container" style={{ padding: 24 }}>
// //                         <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', fontSize: 16 }}>Personal Information</h3>
// //                         {[
// //                             { label: 'Full Name', key: 'fullName', placeholder: 'Your full name' },
// //                             { label: 'Phone', key: 'phone', placeholder: '+91 XXXXX XXXXX' },
// //                             { label: 'Address', key: 'address', placeholder: 'Your address' },
// //                         ].map(({ label, key, placeholder }) => (
// //                             <div key={key} className="form-group" style={{ marginBottom: 14 }}>
// //                                 <label className="form-label">{label}</label>
// //                                 {key === 'address' ? (
// //                                     <textarea className="form-input" rows={3} placeholder={placeholder}
// //                                         value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
// //                                         style={{ resize: 'vertical' }} />
// //                                 ) : (
// //                                     <input className="form-input" placeholder={placeholder}
// //                                         value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
// //                                 )}
// //                             </div>
// //                         ))}
// //                         <button className="btn-primary" onClick={handleSaveProfile} disabled={saving}>
// //                             {saving ? 'Saving...' : 'Save Changes'}
// //                         </button>
// //                     </div>

// //                     {/* Stats */}
// //                     <div className="table-container" style={{ padding: 24 }}>
// //                         <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', fontSize: 16 }}>Account Stats</h3>
// //                         {[
// //                             ['Email', profile?.email],
// //                             ['Total Bookings', profile?.totalBookings || 0],
// //                             ['Completed', profile?.completedBookings || 0],
// //                             ['Cancelled', profile?.cancelledBookings || 0],
// //                             ['Reviews Written', profile?.totalReviews || 0],
// //                             ['License Status', licenseStatus],
// //                             ['Member Since', profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-IN') : '—'],
// //                         ].map(([label, value]) => (
// //                             <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
// //                                 <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{label}</span>
// //                                 <span style={{ fontWeight: 700, color: label === 'License Status' ? statusColor[licenseStatus] : 'var(--text-primary)' }}>{String(value)}</span>
// //                             </div>
// //                         ))}
// //                     </div>
// //                 </div>
// //             )}

// //             {activeTab === 'license' && (
// //                 <div className="table-container" style={{ padding: 24, maxWidth: 600 }}>
// //                     {/* Status Banner */}
// //                     <div style={{
// //                         padding: '12px 16px', borderRadius: 10, marginBottom: 24,
// //                         background: `${statusColor[licenseStatus]}15`,
// //                         border: `1px solid ${statusColor[licenseStatus]}30`
// //                     }}>
// //                         <span style={{ fontWeight: 700, color: statusColor[licenseStatus] }}>
// //                             License Status: {licenseStatus}
// //                         </span>
// //                         {licenseStatus === 'REJECTED' && license?.rejectionReason && (
// //                             <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>Reason: {license.rejectionReason}</div>
// //                         )}
// //                     </div>

// //                     <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', fontSize: 16 }}>
// //                         {licenseStatus === 'NOT_SUBMITTED' ? 'Submit Driving License' : 'Update License Details'}
// //                     </h3>

// //                     {[
// //                         { label: 'License Number', key: 'licenseNumber', placeholder: 'e.g. MH0120231234567' },
// //                         { label: 'License Type', key: 'licenseType', placeholder: 'e.g. LMV, MCWG' },
// //                         { label: 'Issuing State', key: 'issuingState', placeholder: 'e.g. Maharashtra' },
// //                         { label: 'Issue Date', key: 'issueDate', type: 'date' },
// //                         { label: 'Expiry Date', key: 'expiryDate', type: 'date' },
// //                         { label: 'Document URL', key: 'documentUrl', placeholder: 'Link to license scan/photo' },
// //                     ].map(({ label, key, placeholder, type = 'text' }) => (
// //                         <div key={key} className="form-group" style={{ marginBottom: 14 }}>
// //                             <label className="form-label">{label}</label>
// //                             <input className="form-input" type={type} placeholder={placeholder}
// //                                 value={licenseForm[key]} onChange={e => setLicenseForm(f => ({ ...f, [key]: e.target.value }))} />
// //                         </div>
// //                     ))}

// //                     <button className="btn-primary" onClick={handleSubmitLicense} disabled={saving || licenseStatus === 'VERIFIED'}>
// //                         {licenseStatus === 'VERIFIED' ? '✅ License Verified' : saving ? 'Submitting...' : 'Submit for Verification'}
// //                     </button>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }

// import React, { useEffect, useState } from 'react';
// import { Alert, Loading } from '../../components/common/UIComponents';
// import { customerAPI } from '../../services/api';

// export default function CustomerProfilePage({ onNavigate }) {
//     const [profile, setProfile] = useState(null);
//     const [license, setLicense] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const [activeTab, setActiveTab] = useState('profile');
//     const [form, setForm] = useState({ fullName: '', phone: '', address: '' });
//     const [licenseForm, setLicenseForm] = useState({
//         licenseNumber: '', licenseType: '', issuingState: '',
//         issueDate: '', expiryDate: '', documentUrl: ''
//     });

//     useEffect(() => {
//         Promise.all([
//             customerAPI.getProfile(),
//             customerAPI.getLicenseStatus(),
//         ]).then(([pRes, lRes]) => {
//             if (pRes.success !== false) {
//                 setProfile(pRes.data);
//                 setForm({
//                     fullName: pRes.data.fullName || '',
//                     phone: pRes.data.phone || '',
//                     address: pRes.data.address || '',
//                 });
//             }
//             if (lRes.success !== false) {
//                 setLicense(lRes.data);
//                 if (lRes.data && lRes.data.status !== 'NOT_SUBMITTED') {
//                     setLicenseForm({
//                         licenseNumber: lRes.data.licenseNumber || '',
//                         licenseType: lRes.data.licenseType || '',
//                         issuingState: lRes.data.issuingState || '',
//                         issueDate: lRes.data.issueDate || '',
//                         expiryDate: lRes.data.expiryDate || '',
//                         documentUrl: lRes.data.documentUrl || '',
//                     });
//                 }
//             }
//         }).catch(e => setError(e.message))
//             .finally(() => setLoading(false));
//     }, []);

//     const handleSaveProfile = async () => {
//         setSaving(true); setError(''); setSuccess('');
//         try {
//             const res = await customerAPI.updateProfile(form);
//             if (res.success !== false) setSuccess('Profile updated successfully!');
//             else setError(res.message || 'Update failed');
//         } catch (e) { setError(e.message); }
//         finally { setSaving(false); }
//     };

//     const handleSubmitLicense = async () => {
//         setSaving(true); setError(''); setSuccess('');
//         try {
//             const res = await customerAPI.submitLicense(licenseForm);
//             if (res.success !== false) {
//                 setSuccess('License submitted for verification!');
//                 setLicense({ ...licenseForm, status: 'PENDING' });
//             } else setError(res.message || 'Submission failed');
//         } catch (e) { setError(e.message); }
//         finally { setSaving(false); }
//     };

//     if (loading) return <Loading />;

//     const licenseStatus = license?.status || 'NOT_SUBMITTED';

//     const STATUS_CONFIG = {
//         VERIFIED: { color: '#059669', bg: '#d1fae5', border: '#a7f3d0', icon: '✅', label: 'Verified' },
//         PENDING: { color: '#d97706', bg: '#fef3c7', border: '#fde68a', icon: '⏳', label: 'Pending Review' },
//         REJECTED: { color: '#dc2626', bg: '#fee2e2', border: '#fecaca', icon: '❌', label: 'Rejected' },
//         NOT_SUBMITTED: { color: '#64748b', bg: '#f1f5f9', border: '#e2e8f0', icon: '📄', label: 'Not Submitted' },
//     };
//     const statusCfg = STATUS_CONFIG[licenseStatus] || STATUS_CONFIG.NOT_SUBMITTED;

//     const TABS = [
//         { id: 'profile', icon: '👤', label: 'Profile' },
//         { id: 'license', icon: '📄', label: 'License' },
//         { id: 'stats', icon: '📊', label: 'My Stats' },
//     ];

//     const initials = profile?.fullName
//         ? profile.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
//         : 'U';

//     return (
//         <div className="page-container">
//             {/* ── Page Header ── */}
//             <div className="page-header">
//                 <div>
//                     <h1 className="page-title">My Profile</h1>
//                     <p className="page-subtitle">Manage your account, personal info & license verification</p>
//                 </div>
//                 <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>
//                     🚘 Browse Cars
//                 </button>
//             </div>

//             {success && <Alert type="success">{success}</Alert>}
//             {error && <Alert type="error">{error}</Alert>}

//             {/* ── Hero Card ── */}
//             <div style={{
//                 background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
//                 borderRadius: 20, padding: '28px 32px', marginBottom: 28,
//                 display: 'flex', alignItems: 'center', gap: 24,
//                 position: 'relative', overflow: 'hidden',
//                 boxShadow: '0 8px 32px rgba(37,99,235,0.25)',
//             }}>
//                 {/* Background circles */}
//                 <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
//                 <div style={{ position: 'absolute', bottom: -50, right: 120, width: 160, height: 160, background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }} />

//                 {/* Avatar */}
//                 <div style={{
//                     width: 80, height: 80, borderRadius: 22,
//                     background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
//                     display: 'flex', alignItems: 'center', justifyContent: 'center',
//                     fontSize: 28, fontWeight: 900, color: '#fff',
//                     fontFamily: 'var(--font-display)', flexShrink: 0,
//                     border: '3px solid rgba(255,255,255,0.2)',
//                     boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
//                     position: 'relative', zIndex: 1,
//                 }}>
//                     {initials}
//                 </div>

//                 {/* Info */}
//                 <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
//                     <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px', marginBottom: 4 }}>
//                         {profile?.fullName || 'Customer'}
//                     </div>
//                     <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 12 }}>
//                         {profile?.email} {profile?.phone ? `• ${profile.phone}` : ''}
//                     </div>
//                     <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
//                         <span style={{
//                             display: 'inline-flex', alignItems: 'center', gap: 6,
//                             background: `${statusCfg.color}25`, border: `1px solid ${statusCfg.color}40`,
//                             color: '#fff', borderRadius: 999, padding: '4px 14px',
//                             fontSize: 12, fontWeight: 700,
//                         }}>
//                             {statusCfg.icon} License: {statusCfg.label}
//                         </span>
//                         <span style={{
//                             display: 'inline-flex', alignItems: 'center', gap: 6,
//                             background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
//                             color: 'rgba(255,255,255,0.9)', borderRadius: 999, padding: '4px 14px',
//                             fontSize: 12, fontWeight: 700,
//                         }}>
//                             📋 {profile?.totalBookings || 0} Bookings
//                         </span>
//                         {profile?.createdAt && (
//                             <span style={{
//                                 display: 'inline-flex', alignItems: 'center', gap: 6,
//                                 background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
//                                 color: 'rgba(255,255,255,0.9)', borderRadius: 999, padding: '4px 14px',
//                                 fontSize: 12, fontWeight: 700,
//                             }}>
//                                 🗓 Member since {new Date(profile.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
//                             </span>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             {/* ── Tab Bar ── */}
//             <div style={{
//                 display: 'flex', gap: 4, marginBottom: 24,
//                 background: 'var(--bg2)', borderRadius: 14, padding: 5,
//                 width: 'fit-content', border: '1px solid var(--border)',
//             }}>
//                 {TABS.map(tab => (
//                     <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
//                         display: 'flex', alignItems: 'center', gap: 7,
//                         padding: '9px 22px', borderRadius: 10, border: 'none', cursor: 'pointer',
//                         fontWeight: 700, fontSize: 13.5, fontFamily: 'var(--font)',
//                         background: activeTab === tab.id ? 'var(--card-bg)' : 'transparent',
//                         color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
//                         boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
//                         transition: 'all 0.15s',
//                     }}>
//                         <span>{tab.icon}</span> {tab.label}
//                     </button>
//                 ))}
//             </div>

//             {/* ══ TAB: PROFILE ══════════════════════════════════════════════════════ */}
//             {activeTab === 'profile' && (
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
//                     {/* Personal Info Form */}
//                     <div className="table-container" style={{ padding: 28 }}>
//                         <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
//                             <div style={{
//                                 width: 38, height: 38, borderRadius: 10,
//                                 background: 'var(--primary-light)', display: 'flex',
//                                 alignItems: 'center', justifyContent: 'center', fontSize: 18,
//                             }}>👤</div>
//                             <div>
//                                 <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Personal Information</div>
//                                 <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Update your name, phone & address</div>
//                             </div>
//                         </div>

//                         {[
//                             { label: 'Full Name', key: 'fullName', placeholder: 'Your full name', icon: '👤' },
//                             { label: 'Phone Number', key: 'phone', placeholder: '+91 XXXXX XXXXX', icon: '📱' },
//                             { label: 'Address', key: 'address', placeholder: 'Your full address', icon: '📍', multiline: true },
//                         ].map(({ label, key, placeholder, icon, multiline }) => (
//                             <div key={key} style={{ marginBottom: 18 }}>
//                                 <label style={{
//                                     display: 'flex', alignItems: 'center', gap: 6,
//                                     fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)',
//                                     marginBottom: 7, letterSpacing: '0.2px',
//                                 }}>
//                                     <span>{icon}</span> {label}
//                                 </label>
//                                 {multiline ? (
//                                     <textarea className="form-input" rows={3} placeholder={placeholder}
//                                         value={form[key]}
//                                         onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
//                                         style={{ resize: 'vertical', fontFamily: 'var(--font)' }} />
//                                 ) : (
//                                     <input className="form-input" placeholder={placeholder}
//                                         value={form[key]}
//                                         onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
//                                 )}
//                             </div>
//                         ))}

//                         <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
//                             <button className="btn-primary" onClick={handleSaveProfile} disabled={saving}
//                                 style={{ flex: 1 }}>
//                                 {saving ? '⏳ Saving...' : '💾 Save Changes'}
//                             </button>
//                         </div>
//                     </div>

//                     {/* Quick Actions Sidebar */}
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//                         {/* License alert if not verified */}
//                         {licenseStatus !== 'VERIFIED' && (
//                             <div style={{
//                                 background: `${statusCfg.bg}`,
//                                 border: `1px solid ${statusCfg.border}`,
//                                 borderRadius: 14, padding: 18,
//                             }}>
//                                 <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
//                                     <span style={{ fontSize: 24 }}>{statusCfg.icon}</span>
//                                     <div>
//                                         <div style={{ fontWeight: 700, color: statusCfg.color, fontSize: 14 }}>
//                                             License {statusCfg.label}
//                                         </div>
//                                         <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
//                                             {licenseStatus === 'NOT_SUBMITTED' ? 'Submit to unlock all booking features' :
//                                                 licenseStatus === 'PENDING' ? 'Under review — usually 24-48 hrs' :
//                                                     licenseStatus === 'REJECTED' ? (license?.rejectionReason || 'Please resubmit with correct details') : ''}
//                                         </div>
//                                     </div>
//                                 </div>
//                                 {licenseStatus !== 'PENDING' && (
//                                     <button onClick={() => setActiveTab('license')}
//                                         style={{
//                                             width: '100%', padding: '9px 0', borderRadius: 9,
//                                             background: statusCfg.color, color: '#fff', border: 'none',
//                                             fontWeight: 700, fontSize: 13, cursor: 'pointer',
//                                             fontFamily: 'var(--font)',
//                                         }}>
//                                         {licenseStatus === 'NOT_SUBMITTED' ? '+ Submit License' : '↺ Resubmit License'}
//                                     </button>
//                                 )}
//                             </div>
//                         )}

//                         {/* Quick links */}
//                         <div className="table-container" style={{ padding: 20 }}>
//                             <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
//                                 Quick Links
//                             </div>
//                             {[
//                                 { icon: '🚘', label: 'Browse Cars', page: 'browse-cars', color: '#2563eb' },
//                                 { icon: '📋', label: 'My Bookings', page: 'my-bookings', color: '#059669' },
//                                 { icon: '🔍', label: 'Track Booking', page: 'track-booking', color: '#d97706' },
//                                 { icon: '🔔', label: 'Notifications', page: 'notifications', color: '#7c3aed' },
//                             ].map(({ icon, label, page, color }) => (
//                                 <button key={page} onClick={() => onNavigate?.(page)}
//                                     style={{
//                                         display: 'flex', alignItems: 'center', gap: 12,
//                                         width: '100%', padding: '10px 12px', marginBottom: 6,
//                                         border: `1px solid ${color}18`, borderRadius: 10,
//                                         background: `${color}08`, cursor: 'pointer',
//                                         fontFamily: 'var(--font)', transition: 'all 0.15s',
//                                     }}
//                                     onMouseEnter={e => e.currentTarget.style.background = `${color}14`}
//                                     onMouseLeave={e => e.currentTarget.style.background = `${color}08`}
//                                 >
//                                     <span style={{ fontSize: 18 }}>{icon}</span>
//                                     <span style={{ fontSize: 13.5, fontWeight: 600, color }}>{label}</span>
//                                     <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>→</span>
//                                 </button>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* ══ TAB: LICENSE ══════════════════════════════════════════════════════ */}
//             {activeTab === 'license' && (
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
//                     {/* License Form */}
//                     <div className="table-container" style={{ padding: 28 }}>
//                         <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
//                             <div style={{
//                                 width: 38, height: 38, borderRadius: 10,
//                                 background: `${statusCfg.color}15`,
//                                 display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
//                             }}>{statusCfg.icon}</div>
//                             <div>
//                                 <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
//                                     {licenseStatus === 'NOT_SUBMITTED' ? 'Submit Driving License' : 'License Details'}
//                                 </div>
//                                 <div style={{ fontSize: 12, color: statusCfg.color, fontWeight: 600 }}>
//                                     Status: {statusCfg.label}
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Rejection notice */}
//                         {licenseStatus === 'REJECTED' && license?.rejectionReason && (
//                             <div style={{
//                                 background: '#fee2e2', border: '1px solid #fecaca',
//                                 borderRadius: 10, padding: '12px 16px', marginBottom: 20,
//                                 fontSize: 13, color: '#dc2626', fontWeight: 500,
//                             }}>
//                                 ❌ <strong>Rejected:</strong> {license.rejectionReason}
//                             </div>
//                         )}

//                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
//                             {[
//                                 { label: 'License Number', key: 'licenseNumber', placeholder: 'e.g. MH0120231234567', span: 2 },
//                                 { label: 'License Type', key: 'licenseType', placeholder: 'e.g. LMV, MCWG' },
//                                 { label: 'Issuing State', key: 'issuingState', placeholder: 'e.g. Maharashtra' },
//                                 { label: 'Issue Date', key: 'issueDate', type: 'date' },
//                                 { label: 'Expiry Date', key: 'expiryDate', type: 'date' },
//                                 { label: 'Document URL', key: 'documentUrl', placeholder: 'Link to scan/photo', span: 2 },
//                             ].map(({ label, key, placeholder, type = 'text', span }) => (
//                                 <div key={key} style={{ gridColumn: span === 2 ? '1 / -1' : undefined }}>
//                                     <label className="form-label">{label}</label>
//                                     <input className="form-input" type={type} placeholder={placeholder}
//                                         value={licenseForm[key]}
//                                         onChange={e => setLicenseForm(f => ({ ...f, [key]: e.target.value }))}
//                                         disabled={licenseStatus === 'VERIFIED'} />
//                                 </div>
//                             ))}
//                         </div>

//                         <div style={{ marginTop: 24 }}>
//                             <button className="btn-primary"
//                                 onClick={handleSubmitLicense}
//                                 disabled={saving || licenseStatus === 'VERIFIED'}
//                                 style={{ minWidth: 200 }}>
//                                 {licenseStatus === 'VERIFIED' ? '✅ License Verified' :
//                                     saving ? '⏳ Submitting...' :
//                                         licenseStatus === 'REJECTED' ? '↺ Resubmit License' :
//                                             '📤 Submit for Verification'}
//                             </button>
//                             {licenseStatus === 'VERIFIED' && (
//                                 <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>
//                                     Your license has been verified. Contact support to update details.
//                                 </p>
//                             )}
//                         </div>
//                     </div>

//                     {/* Info Panel */}
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//                         {/* Status card */}
//                         <div style={{
//                             background: statusCfg.bg,
//                             border: `1px solid ${statusCfg.border}`,
//                             borderRadius: 14, padding: 20,
//                         }}>
//                             <div style={{ fontSize: 32, marginBottom: 8 }}>{statusCfg.icon}</div>
//                             <div style={{ fontWeight: 800, color: statusCfg.color, fontSize: 16, marginBottom: 6 }}>{statusCfg.label}</div>
//                             <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
//                                 {licenseStatus === 'NOT_SUBMITTED' && 'Submit your license to access all features including car bookings with a driver.'}
//                                 {licenseStatus === 'PENDING' && 'Your license is being reviewed. This typically takes 24–48 hours.'}
//                                 {licenseStatus === 'VERIFIED' && 'Your identity has been verified. You can book any car on the platform.'}
//                                 {licenseStatus === 'REJECTED' && 'Please fix the issues mentioned and resubmit your license details.'}
//                             </div>
//                         </div>

//                         {/* Tips */}
//                         <div className="table-container" style={{ padding: 20 }}>
//                             <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
//                                 📋 Tips
//                             </div>
//                             {[
//                                 'Upload a clear photo of both sides of your license',
//                                 'Ensure the license is not expired',
//                                 'License number must match exactly as printed',
//                                 'Verification is usually done within 1 business day',
//                             ].map((tip, i) => (
//                                 <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
//                                     <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>✓</span>
//                                     {tip}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* ══ TAB: STATS ════════════════════════════════════════════════════════ */}
//             {activeTab === 'stats' && (
//                 <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
//                     {[
//                         { icon: '📋', label: 'Total Bookings', value: profile?.totalBookings || 0, color: '#2563eb' },
//                         { icon: '✅', label: 'Completed', value: profile?.completedBookings || 0, color: '#059669' },
//                         { icon: '❌', label: 'Cancelled', value: profile?.cancelledBookings || 0, color: '#dc2626' },
//                         { icon: '⭐', label: 'Reviews Written', value: profile?.totalReviews || 0, color: '#d97706' },
//                         { icon: '📄', label: 'License Status', value: statusCfg.label, color: statusCfg.color },
//                         {
//                             icon: '📅', label: 'Member Since',
//                             value: profile?.createdAt
//                                 ? new Date(profile.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
//                                 : '—',
//                             color: '#7c3aed'
//                         },
//                     ].map(({ icon, label, value, color }) => (
//                         <div key={label} style={{
//                             background: 'var(--card-bg)', border: '1px solid var(--border)',
//                             borderRadius: 16, padding: 24,
//                             borderTop: `3px solid ${color}`,
//                             boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s',
//                         }}>
//                             <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
//                             <div style={{
//                                 fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800,
//                                 color: 'var(--text-primary)', marginBottom: 4, letterSpacing: '-0.5px',
//                             }}>{value}</div>
//                             <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
//                         </div>
//                     ))}

//                     {/* Email card full width */}
//                     <div style={{
//                         gridColumn: '1 / -1', background: 'var(--card-bg)',
//                         border: '1px solid var(--border)', borderRadius: 16, padding: 24,
//                         display: 'flex', alignItems: 'center', gap: 16,
//                         boxShadow: 'var(--shadow-sm)',
//                     }}>
//                         <div style={{
//                             width: 48, height: 48, borderRadius: 12,
//                             background: 'var(--primary-light)',
//                             display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
//                         }}>📧</div>
//                         <div>
//                             <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Email Address</div>
//                             <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{profile?.email || '—'}</div>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

import React, { useEffect, useState } from 'react';
import { Alert, Loading } from '../../components/common/UIComponents';
import { customerAPI } from '../../services/api';

// ✅ FIX: JdbcTemplate returns snake_case. This helper reads both formats.
const g = (obj, camel, snake) => obj?.[camel] ?? obj?.[snake];

export default function CustomerProfilePage({ onNavigate }) {
    const [profile, setProfile] = useState(null);
    const [license, setLicense] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [activeTab, setActiveTab] = useState('profile');
    const [form, setForm] = useState({ fullName: '', phone: '', address: '' });
    const [licenseForm, setLicenseForm] = useState({
        licenseNumber: '', licenseType: '', issuingState: '',
        issueDate: '', expiryDate: '', documentUrl: '',
    });

    useEffect(() => {
        Promise.all([
            customerAPI.getProfile(),
            customerAPI.getLicenseStatus(),
        ]).then(([pRes, lRes]) => {
            if (pRes.success !== false) {
                const p = pRes.data;
                setProfile(p);
                // ✅ FIX: backend returns full_name, not fullName
                setForm({
                    fullName: g(p, 'fullName', 'full_name') || '',
                    phone: p?.phone || '',
                    address: p?.address || '',
                });
            }
            if (lRes.success !== false) {
                const l = lRes.data;
                setLicense(l);
                if (l && l.status !== 'NOT_SUBMITTED') {
                    setLicenseForm({
                        licenseNumber: g(l, 'licenseNumber', 'license_number') || '',
                        licenseType: g(l, 'licenseType', 'license_type') || '',
                        issuingState: g(l, 'issuingState', 'issuing_state') || '',
                        issueDate: g(l, 'issueDate', 'issue_date') || '',
                        expiryDate: g(l, 'expiryDate', 'expiry_date') || '',
                        documentUrl: g(l, 'documentUrl', 'document_url') || '',
                    });
                }
            }
        }).catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const handleSaveProfile = async () => {
        setSaving(true); setError(''); setSuccess('');
        try {
            const res = await customerAPI.updateProfile(form);
            if (res.success !== false) setSuccess('Profile updated successfully!');
            else setError(res.message || 'Update failed');
        } catch (e) { setError(e.message); }
        finally { setSaving(false); }
    };

    const handleSubmitLicense = async () => {
        setSaving(true); setError(''); setSuccess('');
        try {
            const res = await customerAPI.submitLicense(licenseForm);
            if (res.success !== false) {
                setSuccess('License submitted for verification!');
                setLicense({ ...licenseForm, status: 'PENDING' });
            } else setError(res.message || 'Submission failed');
        } catch (e) { setError(e.message); }
        finally { setSaving(false); }
    };

    if (loading) return <Loading />;

    // ✅ FIX: backend column is 'licenseStatus' alias in the JOIN — check both
    const licenseStatus = g(license, 'status', 'status') || g(profile, 'licenseStatus', 'license_status') || 'NOT_SUBMITTED';

    const STATUS_CONFIG = {
        VERIFIED: { color: '#059669', bg: '#d1fae5', border: '#a7f3d0', icon: '✅', label: 'Verified' },
        PENDING: { color: '#d97706', bg: '#fef3c7', border: '#fde68a', icon: '⏳', label: 'Pending Review' },
        REJECTED: { color: '#dc2626', bg: '#fee2e2', border: '#fecaca', icon: '❌', label: 'Rejected' },
        NOT_SUBMITTED: { color: '#64748b', bg: '#f1f5f9', border: '#e2e8f0', icon: '📄', label: 'Not Submitted' },
    };
    const statusCfg = STATUS_CONFIG[licenseStatus] || STATUS_CONFIG.NOT_SUBMITTED;

    const TABS = [
        { id: 'profile', icon: '👤', label: 'Profile' },
        { id: 'license', icon: '📄', label: 'License' },
        { id: 'stats', icon: '📊', label: 'My Stats' },
    ];

    // ✅ FIX: full_name from backend
    const fullName = g(profile, 'fullName', 'full_name') || 'Customer';
    const initials = fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    // Stats — backend returns camelCase aliases in SELECT (e.g. totalBookings)
    const totalBookings = profile?.totalBookings || 0;
    const completedBookings = profile?.completedBookings || 0;
    const cancelledBookings = profile?.cancelledBookings || 0;
    const totalReviews = profile?.totalReviews || 0;
    const createdAt = g(profile, 'createdAt', 'created_at');
    const email = profile?.email;
    const phone = profile?.phone;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">My Profile</h1>
                    <p className="page-subtitle">Manage your account, personal info &amp; license</p>
                </div>
                <button className="btn-primary" onClick={() => onNavigate?.('browse-cars')}>🚘 Browse Cars</button>
            </div>

            {success && <Alert type="success">{success}</Alert>}
            {error && <Alert type="error">{error}</Alert>}

            {/* ── Hero Card ── */}
            <div style={{
                background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)',
                borderRadius: 20, padding: '28px 32px', marginBottom: 28,
                display: 'flex', alignItems: 'center', gap: 24,
                position: 'relative', overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(37,99,235,0.25)',
            }}>
                <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
                <div style={{ position: 'absolute', bottom: -50, right: 120, width: 160, height: 160, background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }} />

                {/* Avatar */}
                <div style={{
                    width: 80, height: 80, borderRadius: 22,
                    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 28, fontWeight: 900, color: '#fff',
                    fontFamily: 'var(--font-display)', flexShrink: 0,
                    border: '3px solid rgba(255,255,255,0.2)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                    position: 'relative', zIndex: 1,
                }}>{initials}</div>

                <div style={{ position: 'relative', zIndex: 1, flex: 1 }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px', marginBottom: 4 }}>
                        {fullName}
                    </div>
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginBottom: 12 }}>
                        {email}{phone ? ` • ${phone}` : ''}
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            background: `${statusCfg.color}25`, border: `1px solid ${statusCfg.color}40`,
                            color: '#fff', borderRadius: 999, padding: '4px 14px', fontSize: 12, fontWeight: 700,
                        }}>
                            {statusCfg.icon} License: {statusCfg.label}
                        </span>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                            color: 'rgba(255,255,255,0.9)', borderRadius: 999, padding: '4px 14px', fontSize: 12, fontWeight: 700,
                        }}>
                            📋 {totalBookings} Bookings
                        </span>
                        {createdAt && (
                            <span style={{
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                                color: 'rgba(255,255,255,0.9)', borderRadius: 999, padding: '4px 14px', fontSize: 12, fontWeight: 700,
                            }}>
                                🗓 Member since {new Date(createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Tab Bar ── */}
            <div style={{
                display: 'flex', gap: 4, marginBottom: 24,
                background: 'var(--bg2)', borderRadius: 14, padding: 5,
                width: 'fit-content', border: '1px solid var(--border)',
            }}>
                {TABS.map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                        display: 'flex', alignItems: 'center', gap: 7,
                        padding: '9px 22px', borderRadius: 10, border: 'none', cursor: 'pointer',
                        fontWeight: 700, fontSize: 13.5, fontFamily: 'var(--font)',
                        background: activeTab === tab.id ? 'var(--card-bg)' : 'transparent',
                        color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
                        boxShadow: activeTab === tab.id ? 'var(--shadow-sm)' : 'none',
                        transition: 'all 0.15s',
                    }}>
                        <span>{tab.icon}</span> {tab.label}
                    </button>
                ))}
            </div>

            {/* ══ PROFILE TAB ══════════════════════════════════════════════════ */}
            {activeTab === 'profile' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
                    <div className="table-container" style={{ padding: 28 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👤</div>
                            <div>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Personal Information</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Update your name, phone &amp; address</div>
                            </div>
                        </div>
                        {[
                            { label: 'Full Name', key: 'fullName', placeholder: 'Your full name', icon: '👤' },
                            { label: 'Phone Number', key: 'phone', placeholder: '+91 XXXXX XXXXX', icon: '📱' },
                            { label: 'Address', key: 'address', placeholder: 'Your full address', icon: '📍', multiline: true },
                        ].map(({ label, key, placeholder, icon, multiline }) => (
                            <div key={key} style={{ marginBottom: 18 }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 7 }}>
                                    <span>{icon}</span> {label}
                                </label>
                                {multiline
                                    ? <textarea className="form-input" rows={3} placeholder={placeholder} value={form[key]}
                                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                                        style={{ resize: 'vertical', fontFamily: 'var(--font)' }} />
                                    : <input className="form-input" placeholder={placeholder} value={form[key]}
                                        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                                }
                            </div>
                        ))}
                        <button className="btn-primary" onClick={handleSaveProfile} disabled={saving} style={{ width: '100%' }}>
                            {saving ? '⏳ Saving...' : '💾 Save Changes'}
                        </button>
                    </div>

                    {/* Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        {licenseStatus !== 'VERIFIED' && (
                            <div style={{ background: statusCfg.bg, border: `1px solid ${statusCfg.border}`, borderRadius: 14, padding: 18 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                    <span style={{ fontSize: 24 }}>{statusCfg.icon}</span>
                                    <div>
                                        <div style={{ fontWeight: 700, color: statusCfg.color, fontSize: 14 }}>License {statusCfg.label}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                                            {licenseStatus === 'NOT_SUBMITTED' && 'Submit to unlock all booking features'}
                                            {licenseStatus === 'PENDING' && 'Under review — usually 24–48 hrs'}
                                            {licenseStatus === 'REJECTED' && (g(license, 'rejectionReason', 'rejection_reason') || 'Please resubmit with correct details')}
                                        </div>
                                    </div>
                                </div>
                                {licenseStatus !== 'PENDING' && (
                                    <button onClick={() => setActiveTab('license')} style={{
                                        width: '100%', padding: '9px 0', borderRadius: 9,
                                        background: statusCfg.color, color: '#fff', border: 'none',
                                        fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)',
                                    }}>
                                        {licenseStatus === 'NOT_SUBMITTED' ? '+ Submit License' : '↺ Resubmit License'}
                                    </button>
                                )}
                            </div>
                        )}

                        <div className="table-container" style={{ padding: 20 }}>
                            <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                                Quick Links
                            </div>
                            {[
                                { icon: '🚘', label: 'Browse Cars', page: 'browse-cars', color: '#2563eb' },
                                { icon: '📋', label: 'My Bookings', page: 'my-bookings', color: '#059669' },
                                { icon: '🔍', label: 'Track Booking', page: 'track-booking', color: '#d97706' },
                                { icon: '🔔', label: 'Notifications', page: 'notifications', color: '#7c3aed' },
                            ].map(({ icon, label, page, color }) => (
                                <button key={page} onClick={() => onNavigate?.(page)} style={{
                                    display: 'flex', alignItems: 'center', gap: 12,
                                    width: '100%', padding: '10px 12px', marginBottom: 6,
                                    border: `1px solid ${color}18`, borderRadius: 10,
                                    background: `${color}08`, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.15s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = `${color}14`}
                                    onMouseLeave={e => e.currentTarget.style.background = `${color}08`}
                                >
                                    <span style={{ fontSize: 18 }}>{icon}</span>
                                    <span style={{ fontSize: 13.5, fontWeight: 600, color }}>{label}</span>
                                    <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>→</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ══ LICENSE TAB ══════════════════════════════════════════════════ */}
            {activeTab === 'license' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
                    <div className="table-container" style={{ padding: 28 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                            <div style={{ width: 38, height: 38, borderRadius: 10, background: `${statusCfg.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{statusCfg.icon}</div>
                            <div>
                                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                                    {licenseStatus === 'NOT_SUBMITTED' ? 'Submit Driving License' : 'License Details'}
                                </div>
                                <div style={{ fontSize: 12, color: statusCfg.color, fontWeight: 600 }}>Status: {statusCfg.label}</div>
                            </div>
                        </div>

                        {licenseStatus === 'REJECTED' && g(license, 'rejectionReason', 'rejection_reason') && (
                            <div style={{ background: '#fee2e2', border: '1px solid #fecaca', borderRadius: 10, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: '#dc2626' }}>
                                ❌ <strong>Rejected:</strong> {g(license, 'rejectionReason', 'rejection_reason')}
                            </div>
                        )}

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                            {[
                                { label: 'License Number', key: 'licenseNumber', placeholder: 'e.g. MH0120231234567', span: 2 },
                                { label: 'License Type', key: 'licenseType', placeholder: 'e.g. LMV, MCWG' },
                                { label: 'Issuing State', key: 'issuingState', placeholder: 'e.g. Maharashtra' },
                                { label: 'Issue Date', key: 'issueDate', type: 'date' },
                                { label: 'Expiry Date', key: 'expiryDate', type: 'date' },
                                { label: 'Document URL', key: 'documentUrl', placeholder: 'Link to scan/photo', span: 2 },
                            ].map(({ label, key, placeholder, type = 'text', span }) => (
                                <div key={key} style={{ gridColumn: span === 2 ? '1 / -1' : undefined }}>
                                    <label className="form-label">{label}</label>
                                    <input className="form-input" type={type} placeholder={placeholder}
                                        value={licenseForm[key]}
                                        onChange={e => setLicenseForm(f => ({ ...f, [key]: e.target.value }))}
                                        disabled={licenseStatus === 'VERIFIED'} />
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: 24 }}>
                            <button className="btn-primary" onClick={handleSubmitLicense}
                                disabled={saving || licenseStatus === 'VERIFIED'} style={{ minWidth: 200 }}>
                                {licenseStatus === 'VERIFIED' ? '✅ License Verified'
                                    : saving ? '⏳ Submitting...'
                                        : licenseStatus === 'REJECTED' ? '↺ Resubmit License'
                                            : '📤 Submit for Verification'}
                            </button>
                            {licenseStatus === 'VERIFIED' && (
                                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>
                                    Contact support to update verified license details.
                                </p>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <div style={{ background: statusCfg.bg, border: `1px solid ${statusCfg.border}`, borderRadius: 14, padding: 20 }}>
                            <div style={{ fontSize: 32, marginBottom: 8 }}>{statusCfg.icon}</div>
                            <div style={{ fontWeight: 800, color: statusCfg.color, fontSize: 16, marginBottom: 6 }}>{statusCfg.label}</div>
                            <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                {licenseStatus === 'NOT_SUBMITTED' && 'Submit your license to access all features.'}
                                {licenseStatus === 'PENDING' && 'Your license is being reviewed. Usually 24–48 hours.'}
                                {licenseStatus === 'VERIFIED' && 'You can now book any car on the platform.'}
                                {licenseStatus === 'REJECTED' && 'Fix the issues mentioned and resubmit.'}
                            </div>
                        </div>
                        <div className="table-container" style={{ padding: 20 }}>
                            <div style={{ fontWeight: 700, fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.8px' }}>📋 Tips</div>
                            {[
                                'Upload a clear photo of both sides',
                                'Ensure the license is not expired',
                                'License number must match exactly',
                                'Verification takes ~1 business day',
                            ].map((tip, i) => (
                                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                    <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>✓</span>
                                    {tip}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ══ STATS TAB ════════════════════════════════════════════════════ */}
            {activeTab === 'stats' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {[
                        { icon: '📋', label: 'Total Bookings', value: totalBookings, color: '#2563eb' },
                        { icon: '✅', label: 'Completed', value: completedBookings, color: '#059669' },
                        { icon: '❌', label: 'Cancelled', value: cancelledBookings, color: '#dc2626' },
                        { icon: '⭐', label: 'Reviews Written', value: totalReviews, color: '#d97706' },
                        { icon: '📄', label: 'License Status', value: statusCfg.label, color: statusCfg.color },
                        {
                            icon: '📅', label: 'Member Since',
                            value: createdAt ? new Date(createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—',
                            color: '#7c3aed',
                        },
                    ].map(({ icon, label, value, color }) => (
                        <div key={label} style={{
                            background: 'var(--card-bg)', border: '1px solid var(--border)',
                            borderRadius: 16, padding: 24, borderTop: `3px solid ${color}`,
                            boxShadow: 'var(--shadow-sm)',
                        }}>
                            <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{value}</div>
                            <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>{label}</div>
                        </div>
                    ))}

                    <div style={{
                        gridColumn: '1 / -1', background: 'var(--card-bg)',
                        border: '1px solid var(--border)', borderRadius: 16, padding: 24,
                        display: 'flex', alignItems: 'center', gap: 16, boxShadow: 'var(--shadow-sm)',
                    }}>
                        <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>📧</div>
                        <div>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>Email Address</div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{email || '—'}</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
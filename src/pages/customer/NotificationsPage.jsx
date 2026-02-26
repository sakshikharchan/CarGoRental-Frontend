import React, { useEffect, useState } from 'react';
import { notificationsAPI } from '../../services/api';
import { Loading, Alert, Pagination } from '../../components/common/UIComponents';

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [markingAll, setMarkingAll] = useState(false);

    const fetchNotifs = async () => {
        setLoading(true);
        try {
            const res = await notificationsAPI.getAll(page, 20);
            const list = Array.isArray(res?.data) ? res.data
                : Array.isArray(res?.data?.content) ? res.data.content
                    : Array.isArray(res) ? res : [];
            setNotifications(list);
        } catch (e) { setError(e.message); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchNotifs(); }, [page]);

    const markAllRead = async () => {
        setMarkingAll(true);
        try {
            await notificationsAPI.markAllRead();
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true, is_read: true })));
        } catch (e) { setError(e.message); }
        finally { setMarkingAll(false); }
    };

    const markRead = async (id) => {
        try {
            await notificationsAPI.markRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true, is_read: true } : n));
        } catch (e) { /* silent */ }
    };

    const typeIcon = {
        BOOKING: '📋', PAYMENT: '💳', VENDOR: '🏢', DISPUTE: '⚖️',
        LICENSE: '📄', SYSTEM: '🔔', DEFAULT: '🔔'
    };

    const unreadCount = notifications.filter(n => !n.isRead && !n.is_read).length;

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Notifications</h1>
                    <p className="page-subtitle">{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}</p>
                </div>
                {unreadCount > 0 && (
                    <button className="btn-secondary" onClick={markAllRead} disabled={markingAll}>
                        {markingAll ? 'Marking...' : '✓ Mark All Read'}
                    </button>
                )}
            </div>

            {error && <Alert type="error">{error}</Alert>}

            {loading ? <Loading /> : notifications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 60 }}>
                    <div style={{ fontSize: 64, marginBottom: 12, opacity: 0.3 }}>🔔</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>No notifications yet</div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {notifications.map(n => {
                        const isRead = n.isRead || n.is_read;
                        const icon = typeIcon[n.type] || typeIcon.DEFAULT;
                        return (
                            <div key={n.id}
                                onClick={() => !isRead && markRead(n.id)}
                                style={{
                                    background: isRead ? 'var(--card-bg)' : 'var(--primary-light)',
                                    border: `1px solid ${isRead ? 'var(--border)' : 'rgba(37,99,235,0.2)'}`,
                                    borderRadius: 12, padding: '14px 18px',
                                    display: 'flex', gap: 14, alignItems: 'flex-start',
                                    cursor: isRead ? 'default' : 'pointer',
                                    transition: 'all 0.2s'
                                }}>
                                <span style={{ fontSize: 24, flexShrink: 0 }}>{icon}</span>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                                        <div style={{ fontWeight: isRead ? 600 : 800, fontSize: 14, color: 'var(--text-primary)' }}>
                                            {n.title}
                                        </div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>
                                            {n.createdAt ? new Date(n.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}
                                        </div>
                                    </div>
                                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{n.message}</div>
                                </div>
                                {!isRead && (
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 6 }} />
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
            <div style={{ marginTop: 20 }}>
                <Pagination page={page} onPageChange={setPage} hasMore={notifications.length === 20} />
            </div>
        </div>
    );
}
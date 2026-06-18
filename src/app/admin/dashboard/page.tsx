"use client";

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/layout/AuthContext';
import { useToast } from '@/components/layout/Toast';
import {
  FiUsers, FiShield, FiTrash2, FiPauseCircle, FiPlayCircle,
  FiMail, FiPhone, FiMapPin, FiBriefcase, FiSettings,
  FiAlertTriangle, FiRefreshCw, FiPackage
} from 'react-icons/fi';

interface User {
  id: string;
  name: string;
  email: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  package: 'none' | 'basic' | 'standard' | 'premium';
  packageStatus: 'active' | 'seized';
  cardDetails?: { cardNumber: string } | null;
}

interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  companyName: string;
}

const PACKAGE_COLORS: Record<string, string> = {
  none: 'text-slate-400 bg-slate-800/60 border-slate-700',
  basic: 'text-sky-300 bg-sky-900/40 border-sky-700/50',
  standard: 'text-[#00c2cb] bg-[#00c2cb]/10 border-[#00c2cb]/30',
  premium: 'text-amber-300 bg-amber-900/40 border-amber-700/50',
};

export default function AdminDashboard() {
  const router = useRouter();
  const { isAdmin, isLoading } = useAuth();
  const { showToast } = useToast();

  const [users, setUsers] = useState<User[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    email: '',
    phone: '',
    address: '',
    companyName: '',
  });
  const [contactEditing, setContactEditing] = useState(false);
  const [contactSaving, setContactSaving] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const res = await fetch('/api/admin/users', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch {
      showToast('Failed to load users.', 'error');
    } finally {
      setLoadingUsers(false);
    }
  }, [showToast]);

  const fetchContact = useCallback(async () => {
    try {
      const res = await fetch('/api/contact');
      if (res.ok) {
        const data = await res.json();
        setContactInfo(data.contact);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      showToast('Access denied. Admin privileges required.', 'error');
      router.push('/login');
    }
  }, [isLoading, isAdmin, router, showToast]);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
      fetchContact();
    }
  }, [isAdmin, fetchUsers, fetchContact]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete user "${name}"? This action cannot be undone.`)) return;
    setActionLoading(id + '-delete');
    try {
      const res = await fetch(`/api/admin/users?id=${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast(`User "${name}" deleted successfully.`, 'success');
        fetchUsers();
      } else {
        showToast(data.error || 'Delete failed.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const handlePackageAction = async (id: string, name: string, action: 'seize' | 'unseize') => {
    setActionLoading(id + '-pkg');
    try {
      const res = await fetch(`/api/admin/users/${id}/package`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          action === 'seize'
            ? `Package seized for "${name}".`
            : `Package restored for "${name}".`,
          action === 'seize' ? 'warning' : 'success'
        );
        fetchUsers();
      } else {
        showToast(data.error || 'Action failed.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const handleContactSave = async () => {
    setContactSaving(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo),
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        showToast('Contact information updated successfully!', 'success');
        setContactEditing(false);
      } else {
        showToast(data.error || 'Failed to update contact info.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    } finally {
      setContactSaving(false);
    }
  };

  // Stats
  const totalUsers = users.length;
  const basicCount = users.filter(u => u.package === 'basic').length;
  const standardCount = users.filter(u => u.package === 'standard').length;
  const premiumCount = users.filter(u => u.package === 'premium').length;
  const seizedCount = users.filter(u => u.packageStatus === 'seized').length;

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#071625] min-h-screen">
        <div className="flex items-center gap-3 text-slate-400">
          <span className="w-6 h-6 border-2 border-slate-600 border-t-[#00c2cb] rounded-full animate-spin" />
          Loading dashboard…
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  const inputClass =
    'w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#00c2cb]/60 transition-all text-sm disabled:opacity-50';

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-[#071625] via-[#0B1E30] to-[#0a1e2e]">
      {/* Header Bar */}
      <div className="bg-[#0a1e2e]/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
        <div className="container mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00c2cb] to-[#0097a7] flex items-center justify-center shadow-lg shadow-[#00c2cb]/20">
              <FiShield className="w-4.5 h-4.5 text-[#0B1E30]" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">Admin Dashboard</h1>
              <p className="text-slate-500 text-xs mt-0.5">FrozenIgfMart Control Panel</p>
            </div>
          </div>
          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors"
          >
            <FiRefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 lg:px-6 py-8 flex-1">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Users', value: totalUsers, icon: FiUsers, color: 'text-blue-400', bg: 'bg-blue-900/20 border-blue-700/30' },
            { label: 'Basic Plan', value: basicCount, icon: FiPackage, color: 'text-sky-400', bg: 'bg-sky-900/20 border-sky-700/30' },
            { label: 'Standard Plan', value: standardCount, icon: FiPackage, color: 'text-[#00c2cb]', bg: 'bg-[#00c2cb]/10 border-[#00c2cb]/20' },
            { label: 'Premium Plan', value: premiumCount, icon: FiPackage, color: 'text-amber-400', bg: 'bg-amber-900/20 border-amber-700/30' },
            { label: 'Seized Packages', value: seizedCount, icon: FiAlertTriangle, color: 'text-rose-400', bg: 'bg-rose-900/20 border-rose-700/30' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl border p-4 ${stat.bg}`}>
              <div className={`${stat.color} mb-2`}><stat.icon className="w-5 h-5" /></div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-slate-400 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['users', 'settings'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                activeTab === tab
                  ? 'bg-[#00c2cb] text-[#0B1E30]'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {tab === 'users' ? '👥 Manage Users' : '⚙️ Site Settings'}
            </button>
          ))}
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden">
            {loadingUsers ? (
              <div className="flex items-center justify-center py-20 gap-3 text-slate-400">
                <span className="w-5 h-5 border-2 border-slate-600 border-t-[#00c2cb] rounded-full animate-spin" />
                Loading users…
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-20 text-slate-500">
                <FiUsers className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>No users registered yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/3">
                      <th className="text-left text-slate-400 font-semibold px-5 py-3.5">User</th>
                      <th className="text-left text-slate-400 font-semibold px-4 py-3.5">Email</th>
                      <th className="text-left text-slate-400 font-semibold px-4 py-3.5">Age</th>
                      <th className="text-left text-slate-400 font-semibold px-4 py-3.5">Experience</th>
                      <th className="text-left text-slate-400 font-semibold px-4 py-3.5">Package</th>
                      <th className="text-left text-slate-400 font-semibold px-4 py-3.5">Status</th>
                      <th className="text-right text-slate-400 font-semibold px-5 py-3.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-white/3 transition-colors group">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00c2cb]/30 to-[#0097a7]/20 border border-[#00c2cb]/20 flex items-center justify-center text-[#00c2cb] text-xs font-bold flex-shrink-0">
                              {user.name.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-white font-semibold">{user.name}</div>
                              <div className="text-slate-500 text-xs">{user.fullName}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-slate-400">{user.email}</td>
                        <td className="px-4 py-4 text-slate-300">{user.age || '—'}</td>
                        <td className="px-4 py-4 text-slate-400 max-w-[140px] truncate" title={user.experience}>
                          {user.experience || '—'}
                        </td>
                        <td className="px-4 py-4">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border capitalize ${PACKAGE_COLORS[user.package] || PACKAGE_COLORS.none}`}>
                            {user.package}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          {user.packageStatus === 'seized' ? (
                            <span className="flex items-center gap-1.5 text-xs text-rose-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                              Seized
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              Active
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2 justify-end">
                            {user.package !== 'none' && (
                              user.packageStatus === 'active' ? (
                                <button
                                  id={`seize-${user.id}`}
                                  onClick={() => handlePackageAction(user.id, user.name, 'seize')}
                                  disabled={actionLoading === user.id + '-pkg'}
                                  title="Seize Package"
                                  className="p-1.5 text-amber-400 hover:text-amber-300 hover:bg-amber-900/30 rounded-lg transition-colors disabled:opacity-50"
                                >
                                  <FiPauseCircle className="w-4 h-4" />
                                </button>
                              ) : (
                                <button
                                  id={`unseize-${user.id}`}
                                  onClick={() => handlePackageAction(user.id, user.name, 'unseize')}
                                  disabled={actionLoading === user.id + '-pkg'}
                                  title="Restore Package"
                                  className="p-1.5 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900/30 rounded-lg transition-colors disabled:opacity-50"
                                >
                                  <FiPlayCircle className="w-4 h-4" />
                                </button>
                              )
                            )}
                            <button
                              id={`delete-${user.id}`}
                              onClick={() => handleDelete(user.id, user.name)}
                              disabled={actionLoading === user.id + '-delete'}
                              title="Delete User"
                              className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-900/30 rounded-lg transition-colors disabled:opacity-50"
                            >
                              {actionLoading === user.id + '-delete'
                                ? <span className="w-4 h-4 border border-rose-400 border-t-transparent rounded-full animate-spin inline-block" />
                                : <FiTrash2 className="w-4 h-4" />
                              }
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <FiSettings className="w-5 h-5 text-[#00c2cb]" />
                  <h2 className="text-lg font-bold text-white">Website Contact Information</h2>
                </div>
                {!contactEditing ? (
                  <button
                    onClick={() => setContactEditing(true)}
                    className="text-sm text-[#00c2cb] hover:underline font-semibold"
                  >
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setContactEditing(false); fetchContact(); }}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleContactSave}
                      disabled={contactSaving}
                      className="text-sm bg-[#00c2cb] text-[#0B1E30] font-bold px-4 py-1.5 rounded-lg hover:bg-[#00a4ac] transition-colors disabled:opacity-60"
                    >
                      {contactSaving ? 'Saving…' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    <FiBriefcase className="w-3.5 h-3.5" /> Company Name
                  </label>
                  <input
                    value={contactInfo.companyName}
                    onChange={(e) => setContactInfo({ ...contactInfo, companyName: e.target.value })}
                    disabled={!contactEditing}
                    className={inputClass}
                    placeholder="FrozenIgfMart Ltd."
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    <FiMail className="w-3.5 h-3.5" /> Contact Email
                  </label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    disabled={!contactEditing}
                    className={inputClass}
                    placeholder="info@frozenigfmart.com"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    <FiPhone className="w-3.5 h-3.5" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    disabled={!contactEditing}
                    className={inputClass}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    <FiMapPin className="w-3.5 h-3.5" /> Address
                  </label>
                  <input
                    value={contactInfo.address}
                    onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                    disabled={!contactEditing}
                    className={inputClass}
                    placeholder="123 Global Trade Blvd, New York, USA"
                  />
                </div>
              </div>

              {!contactEditing && (
                <p className="text-slate-600 text-xs mt-4">
                  Click <span className="text-[#00c2cb]">Edit</span> to modify the contact information displayed across the website.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

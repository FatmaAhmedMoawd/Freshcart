import React from 'react';
import { User, MapPin, Settings, Plus, Edit2, Trash2, ChevronRight, Truck, RotateCcw, ShieldCheck, Headphones, Phone, Mail, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MyAccountProps {
  user: any;
  onBack: () => void;
  onUpdateProfile: (user: any) => void;
  onLogout?: () => void;
}

export const MyAccount = ({ user, onBack, onUpdateProfile, onLogout }: MyAccountProps) => {
  const [activeTab, setActiveTab] = React.useState<'addresses' | 'profile' | 'security'>('addresses');
  const [addresses, setAddresses] = React.useState([
    { id: 1, title: 'Sadat City', address: 'Sadat City', phone: user?.phone || '01097514862' }
  ]);
  const [isAddingAddress, setIsAddingAddress] = React.useState(false);
  const [editingAddress, setEditingAddress] = React.useState<any>(null);
  const [newAddress, setNewAddress] = React.useState({ title: '', address: '', phone: '' });
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 5000);
  };

  // Profile Form State
  const [profileData, setProfileData] = React.useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  // Password Change State
  const [passwordData, setPasswordData] = React.useState({
    currentPassword: '',
    password: '',
    rePassword: ''
  });

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAddress.title && newAddress.address && newAddress.phone) {
      setAddresses([...addresses, { ...newAddress, id: Date.now() }]);
      setNewAddress({ title: '', address: '', phone: '' });
      setIsAddingAddress(false);
      showStatus("Success! Your new address was added.");
    }
  };

  const handleUpdateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAddress.title && editingAddress.address && editingAddress.phone) {
      setAddresses(addresses.map(addr => addr.id === editingAddress.id ? editingAddress : addr));
      setEditingAddress(null);
      showStatus("Address updated successfully!");
    }
  };

  const handleDeleteAddress = (id: number) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    showStatus("Address deleted.");
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem('userToken');

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/updateMe/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'token': token || '',
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (response.ok) {
        onUpdateProfile(data.user);
        showStatus("Profile updated successfully!");
      } else {
        showStatus(data.message || "Failed to update profile");
      }
    } catch (err) {
      showStatus("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.rePassword) {
      showStatus("Passwords do not match");
      return;
    }

    setIsLoading(true);
    const token = localStorage.getItem('userToken');

    try {
      const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/changeMyPassword', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'token': token || '',
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          password: passwordData.password,
          rePassword: passwordData.rePassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('userToken', data.token);
        setPasswordData({ currentPassword: '', password: '', rePassword: '' });
        showStatus("Password changed successfully!");
      } else {
        showStatus(data.message || "Failed to change password");
      }
    } catch (err) {
      showStatus("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-12 overflow-x-hidden">
      {/* Header Banner - Cleaned up and removed overlap */}
      <div className="bg-[#10a352] py-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/80">
            <button onClick={onBack} className="hover:text-white transition-colors">Home</button>
            <span>/</span>
            <span className="text-white font-medium">My Account</span>
          </nav>

          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold text-white">My Account</h1>
              <p className="mt-1 text-emerald-50">Manage your addresses and account settings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-16 px-4">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-80">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="p-6">
                <h2 className="mb-4 text-lg font-bold text-[#2b3445]">My Account</h2>
                <div className="space-y-1">
                  <button 
                    onClick={() => {
                      setActiveTab('addresses');
                      setIsAddingAddress(false);
                      setEditingAddress(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl p-4 transition-all ${
                      activeTab === 'addresses' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        activeTab === 'addresses' ? 'bg-[#10a352] text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        <MapPin size={20} />
                      </div>
                      <span className="text-base font-bold">My Addresses</span>
                    </div>
                    <ChevronRight size={18} className={activeTab === 'addresses' ? 'text-[#10a352]' : 'text-gray-300'} />
                  </button>

                  <button 
                    onClick={() => {
                      setActiveTab('profile');
                      setIsAddingAddress(false);
                      setEditingAddress(null);
                    }}
                    className={`mt-1 flex w-full items-center justify-between rounded-xl p-4 transition-all ${
                      activeTab === 'profile' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        activeTab === 'profile' ? 'bg-[#10a352] text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        <Settings size={20} />
                      </div>
                      <span className="text-base font-bold">Settings</span>
                    </div>
                    <ChevronRight size={18} className={activeTab === 'profile' ? 'text-[#10a352]' : 'text-gray-300'} />
                  </button>

                  <button 
                    onClick={() => {
                      setActiveTab('security');
                      setIsAddingAddress(false);
                      setEditingAddress(null);
                    }}
                    className={`mt-1 flex w-full items-center justify-between rounded-xl p-4 transition-all ${
                      activeTab === 'security' 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        activeTab === 'security' ? 'bg-[#10a352] text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        <ShieldCheck size={20} />
                      </div>
                      <span className="text-base font-bold">Security</span>
                    </div>
                    <ChevronRight size={18} className={activeTab === 'security' ? 'text-[#10a352]' : 'text-gray-300'} />
                  </button>

                  <div className="mx-2 my-2 border-t border-gray-100" />

                  <button 
                    onClick={() => onLogout?.()}
                    className="flex w-full items-center justify-between rounded-xl p-4 text-red-600 transition-all hover:bg-red-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                          <polyline points="16 17 21 12 16 7" />
                          <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                      </div>
                      <span className="text-base font-bold">Sign Out</span>
                    </div>
                    <ChevronRight size={18} className="text-red-200" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {statusMessage && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700 border border-emerald-100 flex items-center gap-3 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  {statusMessage}
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              {activeTab === 'addresses' ? (
                <motion.div
                  key="addresses"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-[#2b3445]">My Addresses</h2>
                      <p className="text-sm text-gray-500">Manage your saved delivery addresses</p>
                    </div>
                    {!isAddingAddress && !editingAddress && (
                      <button 
                        onClick={() => setIsAddingAddress(true)}
                        className="flex items-center gap-3 rounded-xl bg-[#10a352] px-6 py-3 font-bold text-white shadow-md transition-all hover:bg-[#0d8a45] active:scale-95"
                      >
                        <Plus size={24} />
                        <div className="flex flex-col items-start leading-tight">
                          <span className="text-[10px] font-normal uppercase tracking-wider">Add</span>
                          <span className="text-sm">Address</span>
                        </div>
                      </button>
                    )}
                  </div>

                  {isAddingAddress || editingAddress ? (
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                      <h3 className="mb-6 text-lg font-bold text-gray-900">
                        {isAddingAddress ? 'Add New Address' : 'Edit Address'}
                      </h3>
                      <form onSubmit={isAddingAddress ? handleAddAddress : handleUpdateAddress} className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Address Title (e.g. Home, Office)</label>
                            <input 
                              type="text" 
                              required
                              value={isAddingAddress ? newAddress.title : editingAddress.title}
                              onChange={(e) => isAddingAddress 
                                ? setNewAddress({...newAddress, title: e.target.value})
                                : setEditingAddress({...editingAddress, title: e.target.value})
                              }
                              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:border-[#10a352] focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                            <input 
                              type="tel" 
                              required
                              value={isAddingAddress ? newAddress.phone : editingAddress.phone}
                              onChange={(e) => isAddingAddress 
                                ? setNewAddress({...newAddress, phone: e.target.value})
                                : setEditingAddress({...editingAddress, phone: e.target.value})
                              }
                              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:border-[#10a352] focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                            />
                          </div>
                          <div className="md:col-span-2 space-y-1.5">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Full Address</label>
                            <textarea 
                              required
                              rows={3}
                              value={isAddingAddress ? newAddress.address : editingAddress.address}
                              onChange={(e) => isAddingAddress 
                                ? setNewAddress({...newAddress, address: e.target.value})
                                : setEditingAddress({...editingAddress, address: e.target.value})
                              }
                              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:border-[#10a352] focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
                            />
                          </div>
                        </div>
                        <div className="flex gap-3 pt-2">
                          <button 
                            type="submit"
                            className="rounded-lg bg-[#10a352] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0d8a45] hover:shadow-md"
                          >
                            {isAddingAddress ? 'Save Address' : 'Update Address'}
                          </button>
                          <button 
                            type="button"
                            onClick={() => {
                              setIsAddingAddress(false);
                              setEditingAddress(null);
                            }}
                            className="rounded-lg bg-gray-100 px-6 py-2.5 text-sm font-bold text-gray-600 transition-all hover:bg-gray-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                      {addresses.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-300">
                            <MapPin size={48} />
                          </div>
                          <h3 className="text-2xl font-bold text-[#2b3445]">No Addresses Yet</h3>
                          <p className="mt-2 max-w-xs text-gray-500">Add your first delivery address to make checkout faster and easier.</p>
                          <button 
                            onClick={() => setIsAddingAddress(true)}
                            className="mt-8 flex items-center gap-2 rounded-xl bg-[#10a352] px-10 py-4 font-bold text-white shadow-lg transition-all hover:bg-[#0d8a45]"
                          >
                            <Plus size={20} />
                            Add Your First Address
                          </button>
                        </div>
                      ) : (
                        addresses.map((addr) => (
                          <div key={addr.id} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-100 hover:shadow-md">
                            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                              <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                                  <MapPin size={24} />
                                </div>
                                <div>
                                  <h3 className="text-lg font-bold text-gray-900">{addr.title}</h3>
                                  <p className="text-sm text-gray-500">{addr.address}</p>
                                  <div className="mt-4 space-y-2">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <Phone size={14} className="text-gray-400" />
                                      <span>{addr.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                      <MapPin size={14} className="text-gray-400" />
                                      <span>{addr.address}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2 self-end sm:self-start">
                                <button 
                                  onClick={() => setEditingAddress(addr)}
                                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-400 transition-all hover:bg-emerald-50 hover:text-emerald-600"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button 
                                  onClick={() => handleDeleteAddress(addr.id)}
                                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-400 transition-all hover:bg-red-50 hover:text-red-500"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </motion.div>
              ) : activeTab === 'profile' ? (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Profile Settings</h2>
                    <p className="text-sm text-gray-500">Update your personal information and contact details</p>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-8 shadow-sm">
                    <form className="space-y-8" onSubmit={handleProfileUpdate}>
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <User size={16} className="text-emerald-500" />
                            Full Name
                          </label>
                          <input 
                            type="text" 
                            value={profileData.name}
                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <Mail size={16} className="text-emerald-500" />
                            Email Address
                          </label>
                          <input 
                            type="email" 
                            disabled
                            value={profileData.email}
                            className="w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-500 cursor-not-allowed"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            <Phone size={16} className="text-emerald-500" />
                            Phone Number
                          </label>
                          <input 
                            type="tel" 
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end border-t border-gray-100 pt-6">
                        <button 
                          type="submit"
                          disabled={isLoading}
                          className="rounded-xl bg-[#10a352] px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0d8a45] hover:shadow-lg active:scale-95 disabled:opacity-50"
                        >
                          {isLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Security Settings</h2>
                    <p className="text-sm text-gray-500">Update your password to keep your account secure</p>
                  </div>

                  <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-8 shadow-sm">
                    <form className="space-y-8" onSubmit={handlePasswordChange}>
                      <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            Current Password
                          </label>
                          <input 
                            type="password" 
                            required
                            value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            New Password
                          </label>
                          <input 
                            type="password" 
                            required
                            value={passwordData.password}
                            onChange={(e) => setPasswordData({ ...passwordData, password: e.target.value })}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                            Confirm New Password
                          </label>
                          <input 
                            type="password" 
                            required
                            value={passwordData.rePassword}
                            onChange={(e) => setPasswordData({ ...passwordData, rePassword: e.target.value })}
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/5"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-end border-t border-gray-100 pt-6">
                        <button 
                          type="submit"
                          disabled={isLoading}
                          className="rounded-xl bg-[#10a352] px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0d8a45] hover:shadow-lg active:scale-95 disabled:opacity-50"
                        >
                          {isLoading ? 'Updating...' : 'Change Password'}
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

    </div>
  );
};

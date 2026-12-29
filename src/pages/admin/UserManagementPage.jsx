import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { DEMO_USERS } from '../../data/users';
import { useToast } from '../../context/ToastContext';
import { Users, Search, ShieldCheck, Mail, MapPin, CheckCircle2, Ban } from 'lucide-react';

export default function UserManagementPage() {
  const { showToast } = useToast();

  const [userList, setUserList] = useState([
    {
      id: 'USR-01',
      name: 'Sunita Soren',
      email: 'sunita.soren@jharkhand.in',
      role: 'Citizen Submitter',
      district: 'Khunti',
      submissions: 3,
      status: 'Active'
    },
    {
      id: 'USR-02',
      name: 'Aman Verma',
      email: 'aman.verma@bitmesra.ac.in',
      role: 'Student Innovator',
      district: 'Ranchi',
      submissions: 4,
      status: 'Active'
    },
    {
      id: 'USR-03',
      name: 'Dr. Rajesh Mukherjee',
      email: 'r.mukherjee@iitism.ac.in',
      role: 'University Faculty Lead',
      district: 'Dhanbad',
      submissions: 6,
      status: 'Active'
    },
    {
      id: 'USR-04',
      name: 'Pooja Sharma, IAS',
      email: 'p.sharma.ias@jharkhand.gov.in',
      role: 'State Evaluator',
      district: 'Ranchi',
      submissions: 34,
      status: 'Active'
    },
    {
      id: 'USR-05',
      name: 'Dr. Arvind Pathak',
      email: 'arvind.pathak@health.jh.gov.in',
      role: 'District Public Health Officer',
      district: 'Giridih',
      submissions: 2,
      status: 'Active'
    },
    {
      id: 'USR-06',
      name: 'Birsa Munda SHG Federation',
      email: 'bm.shg@simdega.in',
      role: 'Grassroots Community Group',
      district: 'Simdega',
      submissions: 5,
      status: 'Active'
    }
  ]);

  const [search, setSearch] = useState('');

  const toggleStatus = (id) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
          : u
      )
    );
    showToast(`Account status updated for ${id}`, 'info');
  };

  const filtered = userList.filter((u) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.district.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-primary">
              State User & Stakeholder Registry
            </h1>
            <p className="text-xs text-on-surface-variant">
              Oversee registered citizens, academic faculty, innovators, and evaluator accounts.
            </p>
          </div>

          {/* Search Toolbar */}
          <div className="glass-card rounded-2xl p-4 border border-outline-variant/30 flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users by name, email, or district..."
                className="w-full text-xs font-medium pl-10 pr-3 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
            <div className="text-xs text-on-surface-variant font-semibold">
              Total Verified Stakeholders: <strong className="text-primary">{userList.length}</strong>
            </div>
          </div>

          {/* Table */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant uppercase tracking-wider font-semibold">
                    <th className="py-3.5 px-4">User Name & Email</th>
                    <th className="py-3.5 px-4">Role Classification</th>
                    <th className="py-3.5 px-4">District</th>
                    <th className="py-3.5 px-4">Activity Log</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {filtered.map((u) => (
                    <tr key={u.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-on-surface block">{u.name}</span>
                        <span className="text-[11px] text-on-surface-variant">{u.email}</span>
                      </td>

                      <td className="py-3.5 px-4 font-semibold text-primary">
                        {u.role}
                      </td>

                      <td className="py-3.5 px-4 font-medium text-on-surface">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-secondary" />
                          <span>{u.district}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-on-surface">
                        {u.submissions} records
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            u.status === 'Active'
                              ? 'bg-primary-fixed/60 text-primary border-primary-fixed'
                              : 'bg-error-container text-error border-error/30'
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => toggleStatus(u.id)}
                          className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                            u.status === 'Active'
                              ? 'text-error hover:bg-error-container/30'
                              : 'text-primary hover:bg-primary-fixed/30'
                          }`}
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

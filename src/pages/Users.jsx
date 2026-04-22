import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, UserPlus, Trash2, Edit2, Check, X, Mail, Shield } from "lucide-react";
import { useApp } from "../context/AppContext";
import { containerVariants, itemVariants, tableRowVariants } from "../utils/animations";

function Users() {
  const { users, setUsers } = useApp();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "User" });

  // Add New User Logic
  const handleAddUser = (e) => {
    e.preventDefault();
    const id = Date.now();
    const avatar = `https://i.pravatar.cc/150?u=${id}`;
    setUsers([...users, { ...newUser, id, avatar }]);
    setShowAddModal(false);
    setNewUser({ name: "", email: "", role: "User" });
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setEditForm(user);
  };

  const saveEdit = () => {
    setUsers(users.map(u => u.id === editingId ? editForm : u));
    setEditingId(null);
  };

  const filteredUsers = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input className="pl-11 pr-4 py-3 border border-gray-100 dark:border-gray-800 rounded-2xl w-full bg-white dark:bg-gray-900 outline-none focus:ring-2 focus:ring-blue-500/20" placeholder="Search team..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-600/20 hover:scale-105 transition-all"
        >
          <UserPlus size={18}/> Add Member
        </button>
      </motion.div>

      {/* USERS TABLE */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[32px] overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
            <tr>
              <th className="p-6 text-[10px] font-bold uppercase text-gray-500">User Details</th>
              <th className="p-6 text-[10px] font-bold uppercase text-gray-500">Role</th>
              <th className="p-6 text-[10px] font-bold uppercase text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            <AnimatePresence>
              {filteredUsers.map((user) => (
                <motion.tr key={user.id} variants={tableRowVariants} layout className="group">
                  <td className="p-6">
                    {editingId === user.id ? (
                      <div className="flex flex-col gap-2">
                        <input className="p-2 border rounded-lg dark:bg-gray-800" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} />
                        <input className="p-2 border rounded-lg dark:bg-gray-800 text-xs" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} />
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <img src={user.avatar} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="p-6">
                    {editingId === user.id ? (
                      <select className="p-2 border rounded-lg dark:bg-gray-800" value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value})}>
                        <option>Admin</option><option>User</option><option>Editor</option>
                      </select>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 text-[10px] font-bold uppercase tracking-widest">{user.role}</span>
                    )}
                  </td>
                  <td className="p-6 text-right">
                    {editingId === user.id ? (
                      <div className="flex justify-end gap-2">
                        <button onClick={saveEdit} className="p-2 bg-emerald-500 text-white rounded-lg"><Check size={16}/></button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-gray-200 text-gray-600 rounded-lg"><X size={16}/></button>
                      </div>
                    ) : (
                      <div className="flex justify-end gap-2">
                        <button onClick={() => startEdit(user)} className="p-2 text-gray-400 hover:text-blue-500"><Edit2 size={16}/></button>
                        <button onClick={() => setUsers(users.filter(u => u.id !== user.id))} className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
                      </div>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </motion.div>

      {/* ADD USER MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white dark:bg-gray-900 p-6 rounded-[32px] w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold mb-4">Add New Member</h2>
              <form onSubmit={handleAddUser} className="space-y-4">
                <input required className="w-full p-3 border rounded-xl dark:bg-gray-800" placeholder="Full Name" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
                <input required type="email" className="w-full p-3 border rounded-xl dark:bg-gray-800" placeholder="Email Address" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                <select className="w-full p-3 border rounded-xl dark:bg-gray-800" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                  <option>User</option><option>Admin</option><option>Editor</option>
                </select>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">Add User</button>
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-gray-100 dark:bg-gray-800 py-3 rounded-xl font-bold text-gray-500">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Users;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FileDown, Trash2, Edit2, Check, X, CreditCard, Activity } from "lucide-react";
import { useApp } from "../context/AppContext";
import { containerVariants, itemVariants, tableRowVariants, buttonClickVariants } from "../utils/animations";

function Transactions() {
  const { transactions, setTransactions } = useApp();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // --- REAL CSV EXPORT LOGIC ---
  const handleExport = () => {
    // 1. CSV Headers define karein
    const headers = "Client,Amount,Status,Date\n";
    
    // 2. Data ko rows mein convert karein
    const rows = transactions
      .map(t => `${t.user},${t.amount},${t.status},${t.date}`)
      .join("\n");
    
    // 3. Blob aur Download link create karein
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Transactions_Report_${new Date().toLocaleDateString()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditForm(t);
  };

  const saveEdit = () => {
    setTransactions(transactions.map(t => t.id === editingId ? editForm : t));
    setEditingId(null);
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
      {/* HEADER CONTROLS */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            className="pl-11 pr-4 py-3 border border-gray-100 dark:border-gray-800 rounded-2xl w-full bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all dark:text-white"
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <motion.button 
          whileHover={buttonClickVariants.hover}
          whileTap={buttonClickVariants.tap}
          onClick={handleExport} // Function call yahan hai
          className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-600/20"
        >
          <FileDown size={18} />
          <span>Export CSV</span>
        </motion.button>
      </motion.div>

      {/* TRANSACTION TABLE */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[32px] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-gray-50 dark:border-gray-800">
              <tr className="bg-gray-50/20 dark:bg-gray-800/20">
                <th className="p-6 font-bold text-[10px] uppercase tracking-widest text-gray-500">Invoice To</th>
                <th className="p-6 font-bold text-[10px] uppercase tracking-widest text-gray-500">Amount</th>
                <th className="p-6 font-bold text-[10px] uppercase tracking-widest text-gray-500">Status</th>
                <th className="p-6 font-bold text-[10px] uppercase tracking-widest text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <motion.tbody variants={containerVariants} className="divide-y divide-gray-50 dark:divide-gray-800">
              <AnimatePresence mode="popLayout">
                {transactions.filter(t => t.user.toLowerCase().includes(search.toLowerCase())).map((t) => (
                  <motion.tr 
                    key={t.id} 
                    variants={tableRowVariants} 
                    exit={{ opacity: 0, x: 20 }}
                    layout
                    className="group transition-colors"
                  >
                    <td className="p-6">
                      {editingId === t.id ? (
                        <input 
                          className="p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none focus:border-emerald-500"
                          value={editForm.user}
                          onChange={(e) => setEditForm({...editForm, user: e.target.value})}
                        />
                      ) : (
                        <div className="flex items-center gap-3.5">
                          <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-500"><CreditCard size={18} /></div>
                          <div>
                            <p className="font-bold text-gray-900 dark:text-white leading-tight">{t.user}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{t.date}</p>
                          </div>
                        </div>
                      )}
                    </td>

                    <td className="p-6 font-mono font-bold text-gray-900 dark:text-white">
                      {editingId === t.id ? (
                        <div className="flex items-center gap-1">
                          <span className="text-gray-400">$</span>
                          <input 
                            type="number"
                            className="w-24 p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-sm outline-none"
                            value={editForm.amount}
                            onChange={(e) => setEditForm({...editForm, amount: e.target.value})}
                          />
                        </div>
                      ) : `$${t.amount}`}
                    </td>

                    <td className="p-6">
                      {editingId === t.id ? (
                        <select 
                          className="p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 text-xs font-bold outline-none"
                          value={editForm.status}
                          onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                        >
                          <option value="Success">Success</option>
                          <option value="Pending">Pending</option>
                        </select>
                      ) : (
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          t.status === "Success" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        }`}>
                          <Activity size={10} /> {t.status}
                        </span>
                      )}
                    </td>

                    <td className="p-6 text-right">
                      <div className="flex justify-end gap-2">
                        {editingId === t.id ? (
                          <>
                            <motion.button whileHover={{ scale: 1.1 }} onClick={saveEdit} className="p-2 bg-emerald-500 text-white rounded-lg shadow-md"><Check size={16}/></motion.button>
                            <motion.button whileHover={{ scale: 1.1 }} onClick={() => setEditingId(null)} className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-lg"><X size={16}/></motion.button>
                          </>
                        ) : (
                          <>
                            <motion.button 
                              whileHover={{ scale: 1.1, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
                              onClick={() => startEdit(t)} 
                              className="p-2 text-gray-400 hover:text-blue-500 rounded-lg transition-colors"
                            >
                              <Edit2 size={16} />
                            </motion.button>
                            <motion.button 
                              whileHover={{ scale: 1.1, backgroundColor: "rgba(239, 68, 68, 0.1)" }}
                              onClick={() => setTransactions(transactions.filter(item => item.id !== t.id))} 
                              className="p-2 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                            >
                              <Trash2 size={16} />
                            </motion.button>
                          </>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </motion.tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Transactions;
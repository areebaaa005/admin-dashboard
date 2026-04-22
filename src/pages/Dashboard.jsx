import { motion } from "framer-motion";
import { DollarSign, Users, Target, Zap, ArrowUpRight } from "lucide-react";
import { containerVariants, itemVariants } from "../utils/animations";

function Dashboard() {
  const stats = [
    { title: "Total Revenue", value: "$45,231", growth: "+12%", icon: DollarSign, color: "text-blue-500", bg: "bg-blue-100/50 dark:bg-blue-900/20" },
    { title: "Active Clients", value: "124", growth: "+5%", icon: Users, color: "text-emerald-500", bg: "bg-emerald-100/50 dark:bg-emerald-900/20" },
    { title: "Projects", value: "12 Active", growth: "Stable", icon: Target, color: "text-orange-500", bg: "bg-orange-100/50 dark:bg-orange-900/20" },
    { title: "Conversion", value: "18.5%", growth: "+2%", icon: Zap, color: "text-purple-500", bg: "bg-purple-100/50 dark:bg-purple-900/20" },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
      <div className="flex justify-between items-end">
        <motion.div variants={itemVariants}>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">Executive Overview</h1>
          <p className="text-sm text-gray-500">Welcome back, here's what's happening today.</p>
        </motion.div>
      </div>

      <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={i} variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}><stat.icon size={22} /></div>
              <span className="flex items-center text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
                {stat.growth} <ArrowUpRight size={12} />
              </span>
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* REVENUE OVERVIEW - IMPROVED VISUAL */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[32px] p-8 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-bold text-lg">Revenue Growth</h2>
          <select className="bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-xs font-bold p-2 outline-none">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
        </div>
        <div className="space-y-6">
          {[ 
            { label: "Ad Campaigns", val: "75%", color: "bg-blue-500" },
            { label: "Direct Sales", val: "45%", color: "bg-emerald-500" },
            { label: "Subscribers", val: "90%", color: "bg-purple-500" }
          ].map((item, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                <span>{item.label}</span>
                <span>{item.val}</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: item.val }} transition={{ duration: 1.5, delay: i*0.2 }} className={`h-full ${item.color}`} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Dashboard;
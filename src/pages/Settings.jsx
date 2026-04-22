import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Animations ke liye
import { 
  User, Bell, Lock, ShieldCheck, Save, Camera, 
  Eye, EyeOff, X, Globe, CheckCircle2 
} from "lucide-react";

function Settings() {
  const fileInputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  // States
  const [profile, setProfile] = useState({
    name: "Ali Khan",
    email: "ali@gmail.com",
    role: "Super Admin",
    avatar: "https://i.pravatar.cc/150?u=admin",
    isPublic: true
  });
  const [passwordForm, setPasswordForm] = useState({ current: "", new: "", confirm: "" });
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });

  // Password Logic
  const isLongEnough = passwordForm.new.length >= 8;
  const hasNumber = /[0-9]/.test(passwordForm.new);
  const hasSpecialChar = /[!@#$%^&*]/.test(passwordForm.new);
  const isFormValid = isLongEnough && hasNumber && hasSpecialChar && passwordForm.new === passwordForm.confirm;

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfile({ ...profile, avatar: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } }
  };

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants}
      className="max-w-4xl mx-auto space-y-6 pb-12 px-4"
    >
      <motion.h1 variants={containerVariants} className="text-2xl font-bold text-gray-800 dark:text-white">
        Account Settings
      </motion.h1>

      {/* PROFILE SECTION */}
      <motion.section 
        variants={containerVariants}
        className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center bg-gray-50/30 dark:bg-gray-800/20">
          <div className="flex items-center gap-3">
            <User className="text-blue-500" size={20} />
            <h2 className="font-bold text-lg">Personal Information</h2>
          </div>
          <motion.span 
            initial={{ scale: 0.8 }} 
            animate={{ scale: 1 }}
            className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${profile.isPublic ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
          >
            {profile.isPublic ? "Public Profile" : "Private"}
          </motion.span>
        </div>
        
        <div className="p-6 space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative group cursor-pointer" 
              onClick={() => fileInputRef.current.click()}
            >
              <img src={profile.avatar} className="w-24 h-24 rounded-3xl object-cover border-4 border-white dark:border-gray-800 shadow-xl transition group-hover:brightness-50" alt="Avatar" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white">
                <Camera size={24} />
              </div>
              <input type="file" hidden ref={fileInputRef} onChange={handlePhotoChange} accept="image/*" />
            </motion.div>
            <div className="text-center sm:text-left">
              <h3 className="font-bold text-xl text-gray-800 dark:text-white">{profile.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{profile.role}</p>
              <button onClick={() => fileInputRef.current.click()} className="text-xs font-bold text-blue-600 hover:underline tracking-widest uppercase">Change Photo</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
              <input className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
              <input className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all dark:text-white" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} />
            </div>
          </div>

          <motion.div 
            whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
            className="flex items-center justify-between p-4 bg-blue-50/30 dark:bg-blue-900/10 rounded-2xl border border-blue-100/50 dark:border-blue-900/30"
          >
            <div className="flex gap-4">
              <Globe className="text-blue-600" size={20} />
              <div>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Profile Privacy</p>
                <p className="text-xs text-gray-500">Enable to show your profile to other members.</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={profile.isPublic} onChange={() => setProfile({...profile, isPublic: !profile.isPublic})} />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
            </label>
          </motion.div>
        </div>
      </motion.section>

      {/* SECURITY SECTION */}
      <motion.section 
        variants={containerVariants}
        className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-2xl"><ShieldCheck size={24} /></div>
          <div>
            <p className="font-bold text-sm text-gray-800 dark:text-gray-200">Account Password</p>
            <p className="text-xs text-gray-500">Keep your account secure with a strong password.</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ x: 5 }}
          onClick={() => setShowPasswordModal(true)} 
          className="px-6 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl font-bold text-sm transition-all dark:text-white"
        >
          Change Password
        </motion.button>
      </motion.section>

      {/* SAVE BUTTON */}
      <motion.div variants={containerVariants} className="flex justify-end">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => { setSaving(true); setTimeout(() => setSaving(false), 1500); }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 transition-all"
        >
          {saving ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={20} /> Save Changes</>}
        </motion.button>
      </motion.div>

      {/* --- PASSWORD MODAL WITH ANIMATION --- */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowPasswordModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-gray-900 w-full max-w-sm rounded-[32px] shadow-2xl border dark:border-gray-800 overflow-hidden z-10"
            >
              <div className="px-6 py-5 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                <h3 className="font-bold text-xl dark:text-white">Security Update</h3>
                <button onClick={() => setShowPasswordModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
              </div>

              <form onSubmit={(e) => {e.preventDefault(); setShowPasswordModal(false);}} className="p-6 space-y-4">
                {['current', 'new', 'confirm'].map((id) => (
                  <div key={id} className="relative">
                    <input 
                      type={showPass[id] ? "text" : "password"}
                      required 
                      placeholder={id === 'current' ? "Current Password" : id === 'new' ? "New Password" : "Confirm Password"}
                      className="w-full p-3.5 pr-12 border border-gray-100 dark:border-gray-700 rounded-2xl dark:bg-gray-800 text-sm outline-none focus:border-blue-500 transition-all dark:text-white"
                      value={passwordForm[id]}
                      onChange={(e) => setPasswordForm({...passwordForm, [id]: e.target.value})}
                    />
                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500" onClick={() => setShowPass({...showPass, [id]: !showPass[id]})}>
                      {showPass[id] ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                ))}

                <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border dark:border-gray-700 space-y-2">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {[
                      { check: isLongEnough, label: "8+ Chars" },
                      { check: hasNumber, label: "Number" },
                      { check: hasSpecialChar, label: "Special" }
                    ].map((req, i) => (
                      <div key={i} className={`flex items-center gap-1.5 text-[10px] font-bold ${req.check ? 'text-emerald-500' : 'text-gray-400'}`}>
                        <CheckCircle2 size={12} className={req.check ? "animate-bounce" : ""} /> {req.label}
                      </div>
                    ))}
                  </div>
                </div>

                <motion.button 
                  whileHover={isFormValid ? { scale: 1.02 } : {}}
                  whileTap={isFormValid ? { scale: 0.98 } : {}}
                  type="submit" 
                  disabled={!isFormValid}
                  className="w-full bg-blue-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:text-gray-400 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                >
                  Update Password
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Settings;
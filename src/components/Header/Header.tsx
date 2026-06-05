'use client'
 
import { axiosPublic } from '@/app/api/constant';
import { motion } from 'framer-motion'
import { Menu, X, Coins, Bell, User, LogOut, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
 
interface HeaderProps {
  count: string;
  onMenuToggle: () => void
  isMobileMenuOpen: boolean
}
 
const Header = ({ onMenuToggle, isMobileMenuOpen }: HeaderProps) => {
  const router = useRouter();
  const [username, setUsername] = useState<string>('');
  const[runningProjects,setRunningProjects]=useState('');
 
  useEffect(() => {
    // Get username from localStorage email
    const email = localStorage.getItem('email');
    if (email) {
            const cleanEmail = email.replace(/['"]/g, '').trim();
      const extractedUsername = cleanEmail.split('@')[0];
      setUsername(extractedUsername);
    }
  }, []);

// async function fetchRunningProjects(){
//       await axiosPublic.get("project/running-projects")
//       .then((response)=>{
//         setRunningProjects(response.data.count);
//       })
//       .catch((error)=>{
//         console.error("Error fetching running projects:", error);
//       })
//   }
 
async function fetchRunningProjects() {
  try {
    const token = localStorage.getItem("token"); // get token from localStorage

    const response = await axiosPublic.get("project/running-projects", {
      headers: {
        Authorization: `Bearer ${token}`, // attach token
      },
    });

    setRunningProjects(response.data.count);
  } catch (error) {
    console.error("Error fetching running projects:", error);
  }
}

  const handleLogout = () => {
    localStorage.clear();
    router.push('/');
  };
 

  useEffect(()=>{
      const interval = setInterval(() => {
          fetchRunningProjects();
      }, 5000); // Fetch every 5 seconds

      return(() => clearInterval(interval)); // Cleanup on unmount
  },[]);
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg"
    >
      <div className="flex items-center justify-between px-6 py-[6px]">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={onMenuToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="lg:hidden p-2 rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </motion.div>
          </motion.button>
         
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => router.push("/Home")}
          >
           
            <div className="sm:block">
              <Image src='/AIA/AIA-logo.png' alt='logo' width={80} height={80}/>
              {/* <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                AIA
              </h1> */}
            </div>
          </motion.div>
        </div>
 
        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Credit Points */}
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-100 via-yellow-100 to-orange-100 px-4 py-2 rounded-full shadow-md border border-yellow-200/50"
          >
            {/* <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Coins className="w-4 h-4 text-amber-600" />
            </motion.div> */}
            <span className="text-xs font-bold text-amber-700">Current Executions : {runningProjects}</span>
          </motion.div>
 
       
 
          {/* User Profile */}
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center space-x-3 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-full cursor-pointer shadow-md border border-blue-200/50 backdrop-blur-sm"
          >
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-700 capitalize">
                {username || 'User'}
              </p>
            </div>
          </motion.div>
 
          {/* Logout Button */}
          <motion.button
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="p-2 rounded-xl hover:bg-red-50 transition-all duration-300 group backdrop-blur-sm border border-red-200/50"
          >
            <LogOut className="w-5 h-5 text-red-600 group-hover:text-red-700 transition-colors" />
          </motion.button>
        </div>
      </div>
 
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-50/50 via-purple-50/50 to-pink-50/50 animate-gradient-x"></div>
    </motion.header>
  )
}
 
export default Header
 
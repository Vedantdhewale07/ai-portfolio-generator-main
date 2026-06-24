import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import {
  FileText,
  Layout,
  Settings,
  LogOut,
  Home,
  Wand2,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../utils/helpers'

const menuItems = [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: Wand2, label: 'Portfolio Builder', path: '/builder' },
  { icon: Layout, label: 'Templates', path: '/templates' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

export const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation()
  const logout = useStore((state) => state.logout)

  const handleLogout = () => {
    logout()
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', damping: 20 }}
        className="fixed md:static left-0 top-0 w-64 h-screen glass border-r border-blue-500/10 z-40 md:z-0 overflow-y-auto"
      >
        <div className="p-6 border-b border-blue-500/10">
          <h2 className="text-xl font-bold text-white">Portfolio</h2>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300',
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  )}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-500/10">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-red-600/10 transition-all duration-300"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </motion.button>
        </div>
      </motion.aside>
    </>
  )
}

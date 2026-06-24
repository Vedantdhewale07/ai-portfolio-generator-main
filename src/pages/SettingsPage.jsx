import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useToast } from '../components/Toast'
import { Moon, Sun, Palette, Download, Share2 } from 'lucide-react'
import { downloadJSON } from '../utils/helpers'

export const SettingsPage = () => {
  const { isDarkMode, toggleDarkMode, portfolio, primaryColor, setPrimaryColor } = useStore()
  const { addToast } = useToast()
  const [colorValue, setColorValue] = useState(primaryColor)

  const handleColorChange = (e) => {
    const color = e.target.value
    setColorValue(color)
    setPrimaryColor(color)
    addToast('Color updated!', 'success')
  }

  const handleDownloadJSON = () => {
    downloadJSON(portfolio, 'portfolio.json')
    addToast('Portfolio downloaded!', 'success')
  }

  const handleDeploy = () => {
    addToast('Deployment feature coming soon!', 'info')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <div className="p-6 sm:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">Settings</h2>
          <p className="text-gray-400">
            Customize your portfolio and account preferences
          </p>
        </motion.div>

        {/* Theme Settings */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Appearance</h3>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-800 transition text-gray-400 hover:text-white"
              >
                {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
              </button>
            </div>
            <p className="text-gray-400 mb-6">
              Dark mode is currently {'active'}
            </p>

            {/* Color Picker */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Primary Color
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={colorValue}
                      onChange={handleColorChange}
                      className="w-12 h-12 rounded-lg cursor-pointer border border-gray-700"
                    />
                    <div
                      className="w-12 h-12 rounded-lg border border-gray-700"
                      style={{ backgroundColor: colorValue }}
                    />
                  </div>
                  <code className="text-sm text-gray-400 font-mono">
                    {colorValue}
                  </code>
                </div>
              </div>

              {/* Font Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Font Family
                </label>
                <select className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500">
                  <option value="sans">Sans Serif (Default)</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Monospace</option>
                </select>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Export & Deploy */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card>
            <h3 className="text-xl font-bold text-white mb-6">Export & Deploy</h3>

            <div className="space-y-4">
              <div className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Download as JSON
                    </h4>
                    <p className="text-sm text-gray-400">
                      Export your portfolio data as JSON for backup
                    </p>
                  </div>
                  <Download size={20} className="text-gray-400" />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadJSON}
                >
                  Download
                </Button>
              </div>

              <div className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Deploy to Vercel
                    </h4>
                    <p className="text-sm text-gray-400">
                      One-click deploy to Vercel for free hosting
                    </p>
                  </div>
                  <Share2 size={20} className="text-gray-400" />
                </div>
                <Button
                  onClick={handleDeploy}
                  size="sm"
                  className="gap-2"
                >
                  Deploy Now
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Account Settings */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card>
            <h3 className="text-xl font-bold text-white mb-6">Account</h3>

            <div className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                disabled
              />

              <div className="pt-4 border-t border-gray-700">
                <Button variant="outline" size="sm">
                  Change Password
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Danger Zone */}
        <motion.div variants={itemVariants}>
          <Card className="border-red-600/20 bg-red-600/5">
            <h3 className="text-xl font-bold text-red-400 mb-4">Danger Zone</h3>
            <p className="text-gray-400 mb-6">
              Irreversible actions. Please be careful.
            </p>

            <Button variant="outline" size="sm" className="border-red-600/50 text-red-400 hover:text-red-300">
              Delete Account
            </Button>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

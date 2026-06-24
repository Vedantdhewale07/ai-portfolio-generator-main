import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Wand2, Layout, Settings, ArrowRight, Plus } from 'lucide-react'

const dashboardCards = [
  {
    title: 'Portfolio Builder',
    description: 'Create and customize your portfolio with AI assistance',
    icon: Wand2,
    link: '/builder',
    color: 'from-blue-600 to-blue-400',
  },
  {
    title: 'Browse Templates',
    description: 'Choose from our collection of beautiful templates',
    icon: Layout,
    link: '/templates',
    color: 'from-purple-600 to-purple-400',
  },
  {
    title: 'Settings',
    description: 'Customize your account and portfolio settings',
    icon: Settings,
    link: '/settings',
    color: 'from-indigo-600 to-indigo-400',
  },
]

export const DashboardPage = () => {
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
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="p-6 sm:p-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Welcome Back!
          </h2>
          <p className="text-gray-400">
            Let's create your stunning portfolio today
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Quick Actions</h3>
            <Link to="/builder">
              <Button variant="ghost" size="sm">
                View All <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dashboardCards.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.link} to={item.link}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Card className="h-full hover:shadow-glow">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} p-2 mb-4`}>
                        <Icon size={28} className="text-white" />
                      </div>
                      <h4 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-400 text-sm mb-4">
                        {item.description}
                      </p>
                      <div className="flex items-center text-blue-400 text-sm font-medium">
                        Get Started <ArrowRight size={14} className="ml-2" />
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <Card>
            <div className="text-center py-12">
              <Wand2 size={48} className="mx-auto mb-4 text-gray-500" />
              <p className="text-gray-400 mb-4">
                No activity yet. Start by creating your first portfolio!
              </p>
              <Link to="/builder">
                <Button gap-2>
                  <Plus size={18} /> Create Portfolio
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}

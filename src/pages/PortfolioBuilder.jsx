import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useToast } from '../components/Toast'
import { Wand2, Plus, Trash2, Eye } from 'lucide-react'
import { generateMockBio, delay } from '../utils/helpers'

export const PortfolioBuilder = () => {
  const { portfolio, updatePortfolio } = useStore()
  const { toasts, addToast, removeToast } = useToast()
  const [portfolio_data, setPortfolioData] = useState(
    portfolio || {
      name: '',
      bio: '',
      email: '',
      skills: [],
      projects: [],
    }
  )
  const [aiLoading, setAiLoading] = useState(false)
  const [skillInput, setSkillInput] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setPortfolioData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenerateBio = async () => {
    setAiLoading(true)
    await delay(1500)
    const bio = generateMockBio(portfolio_data.name || 'Developer')
    setPortfolioData((prev) => ({ ...prev, bio }))
    setAiLoading(false)
    addToast('Bio generated successfully!', 'success')
  }

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      setPortfolioData((prev) => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()],
      }))
      setSkillInput('')
      addToast('Skill added!', 'success')
    }
  }

  const handleRemoveSkill = (index) => {
    setPortfolioData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }))
  }

  const handleAddProject = () => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { id: Date.now(), title: '', description: '', tags: [] },
      ],
    }))
  }

  const handleUpdateProject = (id, field, value) => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    }))
  }

  const handleRemoveProject = (id) => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }))
  }

  const handleSave = async () => {
    updatePortfolio(portfolio_data)
    addToast('Portfolio saved successfully!', 'success')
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
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-3xl font-bold text-white">Portfolio Builder</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPreview(!showPreview)}
            >
              <Eye size={18} /> {showPreview ? 'Hide' : 'Show'} Preview
            </Button>
          </div>
          <p className="text-gray-400">Create your professional portfolio</p>
        </motion.div>

        {/* Main Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Basic Info */}
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Basic Information</h3>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={portfolio_data.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />

                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={portfolio_data.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Bio
                  </label>
                  <div className="flex gap-2">
                    <textarea
                      name="bio"
                      value={portfolio_data.bio}
                      onChange={handleChange}
                      placeholder="Tell us about yourself..."
                      className="flex-1 px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                      rows="4"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleGenerateBio}
                    loading={aiLoading}
                    className="mt-2 gap-2"
                  >
                    <Wand2 size={18} /> Generate with AI
                  </Button>
                </div>
              </div>
            </Card>

            {/* Skills */}
            <Card>
              <h3 className="text-xl font-bold text-white mb-6">Skills</h3>

              <div className="flex gap-2 mb-4">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="e.g. React, Node.js"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddSkill()
                    }
                  }}
                />
                <Button onClick={handleAddSkill} size="sm">
                  <Plus size={18} />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {portfolio_data.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      onClick={() => handleRemoveSkill(index)}
                      className="hover:opacity-70 transition"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Projects */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Projects</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAddProject}
                >
                  <Plus size={18} /> Add Project
                </Button>
              </div>

              <div className="space-y-4">
                {portfolio_data.projects.length === 0 ? (
                  <p className="text-gray-400 py-8 text-center">
                    No projects yet. Add your first project!
                  </p>
                ) : (
                  portfolio_data.projects.map((project) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-gray-700 rounded-lg p-4"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <Input
                          value={project.title}
                          onChange={(e) =>
                            handleUpdateProject(project.id, 'title', e.target.value)
                          }
                          placeholder="Project Title"
                          className="flex-1"
                        />
                        <button
                          onClick={() => handleRemoveProject(project.id)}
                          className="ml-2 text-gray-400 hover:text-red-400 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <textarea
                        value={project.description}
                        onChange={(e) =>
                          handleUpdateProject(project.id, 'description', e.target.value)
                        }
                        placeholder="Project Description"
                        className="w-full px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                        rows="3"
                      />
                    </motion.div>
                  ))
                )}
              </div>
            </Card>

            {/* Save Button */}
            <div className="flex gap-4">
              <Button onClick={handleSave} size="lg" className="flex-1">
                Save Portfolio
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                Preview
              </Button>
            </div>
          </motion.div>

          {/* Preview */}
          {showPreview && (
            <motion.div
              variants={itemVariants}
              className="lg:col-span-1"
            >
              <Card className="sticky top-6 h-96 overflow-auto">
                <h3 className="text-lg font-bold text-white mb-4">Preview</h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-white font-bold text-lg">
                      {portfolio_data.name || 'Your Name'}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {portfolio_data.email || 'your@email.com'}
                    </p>
                  </div>

                  {portfolio_data.bio && (
                    <p className="text-gray-300 text-sm">
                      {portfolio_data.bio}
                    </p>
                  )}

                  {portfolio_data.skills.length > 0 && (
                    <div>
                      <p className="text-white font-semibold text-sm mb-2">
                        Skills
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {portfolio_data.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="bg-blue-600 text-white px-2 py-1 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

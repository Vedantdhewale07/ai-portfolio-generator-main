import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { templates } from '../data/mockData'
import { Check } from 'lucide-react'

export const TemplatesPage = () => {
  const { selectedTemplate, setTemplate } = useStore()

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
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Portfolio Templates
          </h2>
          <p className="text-gray-400">
            Choose from our collection of beautiful, responsive templates
          </p>
        </motion.div>

        {/* Templates Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {templates.map((template) => (
            <motion.div
              key={template.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <Card
                className={`cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'ring-2 ring-blue-500'
                    : ''
                }`}
                onClick={() => setTemplate(template.id)}
              >
                {/* Template Preview */}
                <div className="relative w-full h-64 rounded-lg overflow-hidden mb-4">
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${template.colors[0]} 0%, ${template.colors[1]} 100%)`,
                      opacity: 0.1,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4/5 h-4/5 rounded-lg border-2 border-white/20 flex items-center justify-center">
                      <span className="text-white/50 font-semibold">
                        Template Preview
                      </span>
                    </div>
                  </div>
                </div>

                {/* Template Info */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {template.name}
                </h3>
                <p className="text-gray-400 mb-4">{template.description}</p>

                {/* Color Palette */}
                <div className="flex items-center gap-2 mb-6">
                  {template.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-lg"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Select Button */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    {selectedTemplate === template.id && (
                      <span className="flex items-center gap-1 text-green-400">
                        <Check size={16} /> Selected
                      </span>
                    )}
                  </span>
                  <Button
                    variant={
                      selectedTemplate === template.id ? 'primary' : 'outline'
                    }
                    size="sm"
                    onClick={() => setTemplate(template.id)}
                  >
                    {selectedTemplate === template.id ? 'Selected' : 'Select'}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Preview Section */}
        {selectedTemplate && (
          <motion.div
            variants={itemVariants}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Template Preview
            </h3>
            <Card className="h-96">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text mb-4">
                    {templates.find((t) => t.id === selectedTemplate)?.name}
                  </div>
                  <p className="text-gray-400 mb-6">
                    Preview coming soon. Start building your portfolio now!
                  </p>
                  <Button>Start Building</Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

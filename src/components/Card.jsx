import { motion } from 'framer-motion'
import { cn } from '../utils/helpers'

export const Card = ({
  children,
  className = '',
  hover = true,
  glass = true,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      className={cn(
        'rounded-xl p-6 transition-all duration-300',
        glass && 'glass',
        !glass && 'bg-gray-800 border border-gray-700',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

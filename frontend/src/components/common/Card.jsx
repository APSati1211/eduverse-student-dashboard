import { motion } from 'framer-motion'

export default function Card({ children, className = '', onClick, hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={`bg-eduverse-surface border border-eduverse-border rounded-xl p-5 ${
        hover ? 'hover:border-eduverse-primary/50 hover:shadow-lg hover:shadow-eduverse-primary/10' : ''
      } transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}


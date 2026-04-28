import { motion } from 'framer-motion'

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  disabled = false,
  icon: Icon
}) {
  const variants = {
    primary: 'bg-eduverse-primary hover:bg-eduverse-primary/90 text-white shadow-lg shadow-eduverse-primary/25',
    secondary: 'bg-eduverse-surface hover:bg-eduverse-border text-white border border-eduverse-border',
    ghost: 'hover:bg-eduverse-surface text-slate-400 hover:text-white',
    accent: 'bg-eduverse-accent hover:bg-eduverse-accent/90 text-white shadow-lg shadow-eduverse-accent/25',
    outline: 'border-2 border-eduverse-primary text-eduverse-primary hover:bg-eduverse-primary hover:text-white',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  )
}


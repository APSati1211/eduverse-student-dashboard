export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-eduverse-primary/10 text-eduverse-primary border-eduverse-primary/20',
    success: 'bg-green-500/10 text-green-400 border-green-500/20',
    warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    danger: 'bg-red-500/10 text-red-400 border-red-500/20',
    accent: 'bg-eduverse-accent/10 text-eduverse-accent border-eduverse-accent/20',
    mastery: 'bg-mastery-mastered/10 text-mastery-mastered border-mastery-mastered/20',
    gold: 'bg-mastery-gold/10 text-mastery-gold border-mastery-gold/20',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}


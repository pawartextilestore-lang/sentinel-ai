// Loading skeleton component
export function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-4 bg-white/10 rounded w-3/4" />
      <div className="h-4 bg-white/10 rounded" />
      <div className="h-4 bg-white/10 rounded w-5/6" />
    </div>
  )
}

// Error toast notification
export function ErrorNotification({ message, onDismiss }) {
  return (
    <div className="fixed bottom-4 right-4 bg-red-500/20 border border-red-500/40 rounded-lg p-4 text-red-400 text-sm">
      {message}
      {onDismiss && (
        <button onClick={onDismiss} className="ml-4 text-red-300 hover:text-red-200">
          Dismiss
        </button>
      )}
    </div>
  )
}

// Success toast notification  
export function SuccessNotification({ message, onDismiss }) {
  return (
    <div className="fixed bottom-4 right-4 bg-green-500/20 border border-green-500/40 rounded-lg p-4 text-green-400 text-sm">
      {message}
      {onDismiss && (
        <button onClick={onDismiss} className="ml-4 text-green-300 hover:text-green-200">
          Dismiss
        </button>
      )}
    </div>
  )
}

// Empty state component
export function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-12">
      {Icon && <Icon className="w-12 h-12 text-white/20 mb-4" />}
      <h3 className="text-white/60 font-medium mb-2">{title}</h3>
      <p className="text-white/40 text-sm">{description}</p>
    </div>
  )
}

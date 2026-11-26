export default function EmptyState({ title, description, icon = '🛒', actionText, actionHref }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 max-w-sm mb-6">{description}</p>
      {actionText && actionHref && (
        <a href={actionHref} className="btn-primary text-sm">
          {actionText}
        </a>
      )}
    </div>
  );
}

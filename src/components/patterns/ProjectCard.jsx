import { cn } from '../../lib/utils'
import { Badge } from '../ui/Badge'

export function ProjectCard({ title, description, tags = [], image, href, year, className }) {
  return (
    <a
      href={href || '#'}
      className={cn(
        'group block bg-bg-surface rounded-2xl overflow-hidden',
        'border border-border shadow-card',
        'transition-all duration-300 ease-smooth',
        'hover:shadow-hover hover:-translate-y-0.5',
        className
      )}
    >
      <div className="aspect-video overflow-hidden bg-bg-subtle">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-bg-subtle to-border flex items-center justify-center">
            <span className="font-display text-display-xl text-text-subtle opacity-30 select-none">
              {title?.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-2">
          <h3 className="font-display text-display-sm text-text group-hover:text-accent transition-colors duration-200">
            {title}
          </h3>
          {year && (
            <span className="font-sans text-label-sm text-text-subtle mt-1 shrink-0">{year}</span>
          )}
        </div>

        {description && (
          <p className="font-sans text-body-sm text-text-muted line-clamp-2 mb-4">
            {description}
          </p>
        )}

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.map(tag => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1.5 font-sans text-label-md text-text-muted group-hover:text-text transition-colors duration-200">
          <span>View project</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M1 7h12M7 1l6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </svg>
        </div>
      </div>
    </a>
  )
}

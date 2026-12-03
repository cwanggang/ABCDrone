import { Lock, LockOpen } from 'lucide-react'
import { formatContainer } from '@/lib/format'
import { cn } from '@/lib/utils'

/** Container lid state from the limit switch, always with an icon and a word. */
export function ContainerReading({
  open,
  className,
}: {
  open: boolean | null
  className?: string
}) {
  if (open === null) return <span className={className}>{formatContainer(open)}</span>
  const Icon = open ? LockOpen : Lock
  return (
    <span className={cn('inline-flex items-center gap-1', open && 'text-amber-600', className)}>
      <Icon className="size-4" aria-hidden />
      {formatContainer(open)}
    </span>
  )
}

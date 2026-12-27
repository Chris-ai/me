import type { ComponentProps, PointerEvent } from 'react'

function attract(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse') return
  const button = event.currentTarget
  const bounds = button.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - .5
  const y = (event.clientY - bounds.top) / bounds.height - .5
  button.style.setProperty('--shift', `${x * 14}px ${y * 10}px`)
}

export default function MagneticButton({ children, className = '', ...props }: ComponentProps<'button'>) {
  return (
    <button {...props} className={`magnetic ${className}`}
      onPointerMove={attract}
      onPointerLeave={event => event.currentTarget.style.removeProperty('--shift')}>
      <span>{children}</span>
    </button>
  )
}

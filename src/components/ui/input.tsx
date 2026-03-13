import * as React from 'react'
import { cn } from '@/lib/utils'

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'h-10 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none ring-indigo-500 transition focus-visible:ring-2 focus-visible:border-indigo-500 shadow-sm',
        className,
      )}
      {...props}
    />
  )
})

Input.displayName = 'Input'

export { Input }
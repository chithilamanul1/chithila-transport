import React from 'react'
import { ChevronDownIcon } from 'lucide-react'

type Props = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  /** Given options, the field is a dropdown. */
  options?: string[]
  type?: string
  placeholder?: string
  autoComplete?: string
}

export function Field({ id, label, value, onChange, error, options, type = 'text', placeholder, autoComplete }: Props) {
  const box = `h-14 w-full min-w-0 rounded-xl border bg-white px-4 text-lg transition-colors duration-150 placeholder:text-muted disabled:bg-mist ${error ? 'border-danger' : 'border-line hover:border-navy'}`
  const describedBy = error ? `${id}-error` : undefined
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {options ? (
        <div className="relative">
          <select
            id={id}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={`${box} appearance-none truncate pr-11 ${value ? '' : 'text-muted'}`}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute top-5 right-4 size-4 text-muted" aria-hidden />
        </div>
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${box} appearance-none [&::-webkit-date-and-time-value]:text-left`}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

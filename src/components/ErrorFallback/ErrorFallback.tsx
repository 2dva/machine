import { type FallbackProps } from 'react-error-boundary'

export type ErrorLike = {
    message?: string
}

export const ErrorFallback = ({ error }: FallbackProps) => {
  const msg = (error as ErrorLike)?.message || 'Unknown error'
  return (
    <div role="alert" style={{ padding: '20px', border: '1px solid red' }}>
        <p>Something went wrong!</p>
        <p>{msg}</p>
    </div>
  )
}

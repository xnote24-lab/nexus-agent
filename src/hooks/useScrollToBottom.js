import { useEffect, useRef } from 'react'

/**
 * Auto-scrolls a container to the bottom whenever `deps` change.
 * Returns a ref to attach to the scroll container.
 */
export function useScrollToBottom(deps = []) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps

  return bottomRef
}

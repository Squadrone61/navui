import { useEffect, useState, type ReactNode } from 'react'
import type { FileEntry } from '../../types'

interface TextViewerProps {
  file: FileEntry
}

const LINK_REGEX = /(https?:\/\/[^\s|]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g

function linkifyText(text: string): ReactNode[] {
  const parts = text.split(LINK_REGEX)
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-crt-green/60 hover:text-crt-green-bright hover:decoration-crt-green-bright transition-colors"
        >
          {part}
        </a>
      )
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="underline decoration-crt-green/60 hover:text-crt-green-bright hover:decoration-crt-green-bright transition-colors"
        >
          {part}
        </a>
      )
    }
    return part
  })
}

export function TextViewer({ file }: TextViewerProps) {
  const [content, setContent] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (file.content) {
      setContent(file.content)
      setLoading(false)
    } else if (file.contentModule) {
      file.contentModule().then((mod) => {
        setContent(mod.default)
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [file])

  if (loading) {
    return (
      <div className="p-4 font-mono text-sm text-crt-green-dim animate-pulse">
        Loading...
      </div>
    )
  }

  return (
    <div className="p-4 h-full overflow-auto">
      <pre className="font-mono text-sm text-crt-green whitespace-pre-wrap leading-relaxed">
        {linkifyText(content)}
      </pre>
    </div>
  )
}

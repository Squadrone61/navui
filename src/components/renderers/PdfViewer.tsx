import { motion } from 'motion/react'
import { Icon } from '../../icons'
import type { FileEntry } from '../../types'

interface PdfViewerProps {
  file: FileEntry
}

export function PdfViewer({ file }: PdfViewerProps) {
  const pdfUrl = file.url || '/resume.pdf'

  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 p-6">
      <div className="text-crt-green">
        <Icon name="pdf" size={48} />
      </div>

      <div className="text-center">
        <h2 className="font-pixel text-[10px] text-crt-green-bright mb-2">
          {file.name}
        </h2>
        <p className="font-mono text-xs text-crt-green">
          {file.description || 'ATS-optimized PDF resume'} · Selectable-text PDF
        </p>
      </div>

      <div className="flex gap-3">
        <motion.a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 border border-crt-green text-crt-green font-mono text-sm hover:bg-crt-green hover:text-crt-bg transition-colors inline-block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Open PDF →
        </motion.a>
        <motion.a
          href={pdfUrl}
          download
          className="px-4 py-2 border border-crt-green/70 text-crt-green font-mono text-sm hover:border-crt-green hover:bg-crt-green/15 transition-colors inline-block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download
        </motion.a>
      </div>
    </div>
  )
}

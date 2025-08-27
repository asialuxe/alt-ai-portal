import React from 'react'
import { Paperclip } from 'lucide-react'
import { AttachedFile } from '../types'

interface MessageAttachmentsProps {
  files: AttachedFile[]
}

export function MessageAttachments({ files }: MessageAttachmentsProps) {
  if (!files || files.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-current/10">
      {files.map((file) => (
        <div key={file.id} className="flex items-center gap-1 px-2 py-1 bg-current/10 rounded text-xs">
          <Paperclip className="w-3 h-3" />
          <span>{file.name}</span>
        </div>
      ))}
    </div>
  )
}
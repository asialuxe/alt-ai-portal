import React from 'react'
import { Paperclip, X } from 'lucide-react'
import { Button } from '../../ui/button'
import { AttachedFile } from '../types'

interface AttachedFilesPreviewProps {
  attachedFiles: AttachedFile[]
  onRemove: (fileId: string) => void
}

export function AttachedFilesPreview({ attachedFiles, onRemove }: AttachedFilesPreviewProps) {
  if (attachedFiles.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 p-2 border-t">
      {attachedFiles.map((file) => (
        <div key={file.id} className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <Paperclip className="w-3 h-3" />
          <span className="text-xs">{file.name}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(file.id)}
            className="w-4 h-4 p-0"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      ))}
    </div>
  )
}
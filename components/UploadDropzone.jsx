'use client'
import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')

export default function UploadDropzone({ onUpload }) {
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return
    try {
      const path = `${Date.now()}-${file.name}`
      await supabase.storage.from('uploads').upload(path, file)
      const { data } = supabase.storage.from('uploads').getPublicUrl(path)
      onUpload && onUpload(file)
    } catch (err) {
      console.error('Upload error', err)
      onUpload && onUpload(file)
    }
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop })

  return (
    <div {...getRootProps()} className="border-dashed border-2 p-3 rounded-lg text-center card">
      <input {...getInputProps()} />
      {isDragActive ? <p>Drop the file here ...</p> : <p>Drag & drop a file, or click to select</p>}
    </div>
  )
}

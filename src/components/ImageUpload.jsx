import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Upload, Image as ImageIcon, X } from 'lucide-react'
import { useDropzone } from 'react-dropzone'

export default function ImageUpload({ onImageUpload, uploadedImage, isProcessing }) {
  const [isDragActive, setIsDragActive] = useState(false)

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onImageUpload(acceptedFiles[0])
    }
  }, [onImageUpload])

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.heic']
    },
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  })

  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-white">Upload Image</h2>
        <p className="text-white/60 mt-1">PNG, JPG, WEBP, HEIC</p>
      </div>

      {!uploadedImage ? (
        <motion.div
          {...getRootProps()}
          className={`flex-1 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
            isDragActive
              ? 'border-primary bg-primary/10'
              : 'border-white/20 hover:border-white/40 bg-white/5'
          } flex items-center justify-center p-8`}
          whileHover={{ scale: 1.02 }}
        >
          <input {...getInputProps()} />
          <div className="text-center">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20"
            >
              <Upload className="w-8 h-8 text-primary" />
            </motion.div>
            <p className="text-white font-medium mb-2">Drag & drop your image here</p>
            <p className="text-white/60 text-sm mb-4">or click to browse your files</p>
            <p className="text-white/40 text-xs">Clipboard paste supported</p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 rounded-2xl overflow-hidden border border-white/10 glass flex flex-col"
        >
          {/* Image Preview */}
          <div className="relative flex-1 overflow-hidden bg-black">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="w-full h-full object-cover"
            />
            {isProcessing && (
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-primary/20 flex items-center justify-center"
              >
                <div className="flex flex-col items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
                  />
                  <span className="text-primary text-sm font-medium">AI Analyzing...</span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Image Info */}
          <div className="p-4 border-t border-white/10 bg-black/40">
            <div className="flex items-center gap-2 mb-3">
              <ImageIcon className="w-4 h-4 text-primary" />
              <p className="text-white/80 text-sm font-medium">Image Ready</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Upload New Image
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

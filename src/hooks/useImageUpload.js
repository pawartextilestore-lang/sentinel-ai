import { useState, useCallback } from 'react'

export const useImageUpload = () => {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleUpload = useCallback((file) => {
    if (!file) {
      setError('No file provided')
      return
    }

    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/heic']
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Supported: PNG, JPG, WEBP, HEIC')
      return
    }

    // Validate file size (50MB max)
    if (file.size > 52428800) {
      setError('File size exceeds 50MB limit')
      return
    }

    setUploadedFile(file)
    setError(null)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target.result)
    }
    reader.readAsDataURL(file)
  }, [])

  const clearUpload = useCallback(() => {
    setUploadedFile(null)
    setPreview(null)
    setError(null)
  }, [])

  return {
    uploadedFile,
    preview,
    isLoading,
    error,
    handleUpload,
    setIsLoading,
    clearUpload,
  }
}

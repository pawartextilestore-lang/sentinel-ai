import { useCallback } from 'react'
import toast from 'react-hot-toast'

export const useCopyToClipboard = () => {
  const copy = useCallback(async (text, message = 'Copied to clipboard!') => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(message)
      return true
    } catch (error) {
      toast.error('Failed to copy')
      return false
    }
  }, [])

  return { copy }
}

export const useDownloadFile = () => {
  const download = useCallback((content, filename, type = 'text/plain') => {
    try {
      const element = document.createElement('a')
      const file = new Blob([content], { type })
      element.href = URL.createObjectURL(file)
      element.download = filename
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
      toast.success('File downloaded!')
      return true
    } catch (error) {
      toast.error('Failed to download')
      return false
    }
  }, [])

  return { download }
}

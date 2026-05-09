import { create } from 'zustand'

export const useSentinelStore = create((set) => ({
  uploadedImage: null,
  isProcessing: false,
  aiResponse: null,
  processingHistory: [],

  setUploadedImage: (image) => set({ uploadedImage: image }),
  setIsProcessing: (processing) => set({ isProcessing: processing }),
  setAiResponse: (response) => set((state) => ({
    aiResponse: response,
    processingHistory: response ? [...state.processingHistory, response] : state.processingHistory,
  })),

  clearAll: () => set({
    uploadedImage: null,
    isProcessing: false,
    aiResponse: null,
  }),

  getHistory: () => (state) => state.processingHistory,
}))

export default useSentinelStore

import { useState } from 'react'
import { photoLabels } from '../../data/storeData'
import './UploadPhotoModal.css'

interface UploadPhotoModalProps {
  isOpen: boolean
  onClose: () => void
  onUpload: (photoType: string, file: File | null) => void
}

const UploadPhotoModal = ({ isOpen, onClose, onUpload }: UploadPhotoModalProps) => {
  const [selectedType, setSelectedType] = useState<string>('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>('')

  if (!isOpen) return null

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleSubmit = () => {
    if (selectedType && selectedFile) {
      onUpload(selectedType, selectedFile)
      handleClose()
    }
  }

  const handleClose = () => {
    setSelectedType('')
    setSelectedFile(null)
    setPreviewUrl('')
    onClose()
  }

  return (
    <div className="upload-modal-overlay" onClick={handleClose}>
      <div className="upload-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="upload-modal-header">
          <h2 className="upload-modal-title">Upload Image</h2>
          <button className="upload-modal-close" onClick={handleClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="upload-modal-body">
          {/* Image Type */}
          <div className="upload-form-group">
            <label className="upload-label">Image Type</label>
            <select
              className="upload-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">Select image type...</option>
              {photoLabels.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* File Selector */}
          <div className="upload-form-group">
            <label className="upload-label">Select File</label>
            <div className="upload-file-wrapper">
              <input
                type="file"
                id="file-upload"
                className="upload-file-input"
                accept="image/*"
                onChange={handleFileChange}
              />
              <label htmlFor="file-upload" className="upload-file-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                {selectedFile ? selectedFile.name : 'Select image...'}
              </label>
            </div>
          </div>

          {/* Preview */}
          {previewUrl && (
            <div className="upload-preview">
              <label className="upload-label">Preview</label>
              <div className="upload-preview-container">
                <img src={previewUrl} alt="Preview" className="upload-preview-image" />
              </div>
            </div>
          )}
        </div>

        <div className="upload-modal-footer">
          <button className="upload-btn upload-btn-cancel" onClick={handleClose}>
            Cancel
          </button>
          <button
            className="upload-btn upload-btn-submit"
            onClick={handleSubmit}
            disabled={!selectedType || !selectedFile}
          >
            Upload Image
          </button>
        </div>
      </div>
    </div>
  )
}

export default UploadPhotoModal

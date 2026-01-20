import { useState } from 'react'
import { PhotoGroup } from '../../data/storeData'
import ImageLightbox from './ImageLightbox'
import './PhotoGallery.css'

interface PhotoGalleryProps {
  photoGroups: PhotoGroup[]
  onUploadClick: () => void
}

const PhotoGallery = ({ photoGroups, onUploadClick }: PhotoGalleryProps) => {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [lightboxImages, setLightboxImages] = useState<string[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const toggleGroup = (category: string) => {
    setExpandedGroup(expandedGroup === category ? null : category)
  }

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images)
    setLightboxIndex(index)
    setLightboxImage(images[index])
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    setLightboxImages([])
    setLightboxIndex(0)
  }

  const nextImage = () => {
    const newIndex = (lightboxIndex + 1) % lightboxImages.length
    setLightboxIndex(newIndex)
    setLightboxImage(lightboxImages[newIndex])
  }

  const prevImage = () => {
    const newIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length
    setLightboxIndex(newIndex)
    setLightboxImage(lightboxImages[newIndex])
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'cooler':
      case 'enfriador':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="9" y1="21" x2="9" y2="9"/>
          </svg>
        )
      case 'shelf':
      case 'anaquel':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="3" x2="21" y2="3"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="3" y1="15" x2="21" y2="15"/>
            <line x1="3" y1="21" x2="21" y2="21"/>
          </svg>
        )
      case 'interior':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        )
      case 'display':
      case 'exhibición':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 3h5v5"/>
            <line x1="21" y1="3" x2="12" y2="12"/>
          </svg>
        )
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
        )
    }
  }

  if (photoGroups.length === 0) {
    return (
      <div className="photos-section">
        <div className="photos-section-header">
          <h3 className="section-title">Photos / Evidence</h3>
          <button className="upload-photo-btn" onClick={onUploadClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Upload Image
          </button>
        </div>
        <div className="photos-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
          <p>No photos available</p>
        </div>
      </div>
    )
  }

  return (
    <div className="photos-section">
      <div className="photos-section-header">
        <h3 className="section-title">Photos / Evidence</h3>
        <button className="upload-photo-btn" onClick={onUploadClick}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Upload Image
        </button>
      </div>

      <div className="photo-groups">
        {photoGroups.map((group) => (
          <div key={group.category} className="photo-group">
            <button
              className={`photo-group-header ${expandedGroup === group.category ? 'expanded' : ''}`}
              onClick={() => toggleGroup(group.category)}
            >
              <div className="photo-group-info">
                <span className="photo-group-icon">{getCategoryIcon(group.category)}</span>
                <span className="photo-group-name">{group.category}</span>
                <span className="photo-group-count">{group.images.length}</span>
              </div>
              <svg
                className="photo-group-chevron"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            {expandedGroup === group.category && (
              <div className="photo-group-content">
                <div className="photo-group-grid">
                  {group.images.map((image, index) => (
                    <div
                      key={index}
                      className="photo-thumbnail"
                      onClick={() => openLightbox(group.images, index)}
                    >
                      <img src={image} alt={`${group.category} ${index + 1}`} />
                      <div className="photo-thumbnail-overlay">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="11" cy="11" r="8"/>
                          <path d="m21 21-4.35-4.35"/>
                          <line x1="11" y1="8" x2="11" y2="14"/>
                          <line x1="8" y1="11" x2="14" y2="11"/>
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {lightboxImage && (
        <ImageLightbox
          image={lightboxImage}
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </div>
  )
}

export default PhotoGallery

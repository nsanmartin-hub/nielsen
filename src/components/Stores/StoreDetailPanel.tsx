import { useState } from 'react'
import { Store } from '../../data/storeData'
import UploadPhotoModal from './UploadPhotoModal'
import PhotoGallery from './PhotoGallery'
import './StoreDetailPanel.css'

interface StoreDetailPanelProps {
  store: Store | null
  photoLabels: string[]
}

const StoreDetailPanel = ({ store, photoLabels }: StoreDetailPanelProps) => {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const handleUploadPhoto = (photoType: string, file: File | null) => {
    // Here would be the logic to upload the photo
    console.log('Uploading photo:', photoType, file)
    // In a real app, you would upload to a server here
  }

  if (!store) {
    return (
      <div className="store-detail-panel">
        <div className="panel-empty">
          <p>Select a store on the map</p>
        </div>
      </div>
    )
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Gold':
        return 'var(--nielsen-accents-amber)'
      case 'Silver':
        return 'var(--nielsen-neutrals-medium-gray)'
      case 'Bronze':
        return '#8D6E63'
      default:
        return 'var(--nielsen-neutrals-medium-gray)'
    }
  }

  return (
    <div className="store-detail-panel">
      {/* Store Info */}
      <div className="store-info-section">
        <div className="store-header">
          <div>
            <h2 className="store-name">{store.store_name}</h2>
            <div className="store-meta">
              <span className="store-tier" style={{ backgroundColor: getTierColor(store.tier) }}>
                {store.tier}
              </span>
              <span className="store-rating">
                {store.rating} ⭐
              </span>
            </div>
          </div>
        </div>
        <div className="store-address">
          <p>{store.address_line}</p>
          <p>{store.city}, {store.state}, {store.country}</p>
        </div>
      </div>

      {/* KPIs Section */}
      <div className="kpis-section">
        <h3 className="section-title">Execution KPIs</h3>
        <div className="kpi-grid">
          {/* Coverage */}
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">Product Coverage</span>
              <span className="kpi-value">{store.kpis.coverage_pct}%</span>
            </div>
            <div className="kpi-progress">
              <div
                className="kpi-progress-bar"
                style={{ width: `${store.kpis.coverage_pct}%` }}
              />
            </div>
          </div>

          {/* Cooler Mix */}
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">Cooler Mix</span>
            </div>
            <div className="cooler-mix-breakdown">
              <div className="cooler-mix-item">
                <span className="cooler-label">Own</span>
                <div className="cooler-bar-wrapper">
                  <div
                    className="cooler-bar propio"
                    style={{ width: `${store.kpis.cooler_mix.propio}%` }}
                  />
                  <span className="cooler-percent">{store.kpis.cooler_mix.propio}%</span>
                </div>
              </div>
              <div className="cooler-mix-item">
                <span className="cooler-label">Store</span>
                <div className="cooler-bar-wrapper">
                  <div
                    className="cooler-bar tienda"
                    style={{ width: `${store.kpis.cooler_mix.tienda}%` }}
                  />
                  <span className="cooler-percent">{store.kpis.cooler_mix.tienda}%</span>
                </div>
              </div>
              <div className="cooler-mix-item">
                <span className="cooler-label">Competition</span>
                <div className="cooler-bar-wrapper">
                  <div
                    className="cooler-bar competencia"
                    style={{ width: `${store.kpis.cooler_mix.competencia}%` }}
                  />
                  <span className="cooler-percent">{store.kpis.cooler_mix.competencia}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* SOCI */}
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">SOCI</span>
              <span className="kpi-value">{store.kpis.soci_pct}%</span>
            </div>
            <div className="kpi-progress">
              <div
                className="kpi-progress-bar soci"
                style={{ width: `${store.kpis.soci_pct}%` }}
              />
            </div>
          </div>

          {/* SOVI */}
          <div className="kpi-card">
            <div className="kpi-header">
              <span className="kpi-label">SOVI</span>
              <span className="kpi-value">{store.kpis.sovi_pct}%</span>
            </div>
            <div className="kpi-progress">
              <div
                className="kpi-progress-bar sovi"
                style={{ width: `${store.kpis.sovi_pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Photos Section */}
      <PhotoGallery
        photoGroups={store.photos}
        onUploadClick={() => setIsUploadModalOpen(true)}
      />

      {/* Upload Modal */}
      <UploadPhotoModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleUploadPhoto}
      />
    </div>
  )
}

export default StoreDetailPanel

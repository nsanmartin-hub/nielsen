import { useState, useMemo } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Icon, DivIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { stores, Store, StoreTier, photoLabels } from '../../data/storeData'
import StoreSidebar from './StoreSidebar'
import StoreDetailPanel from './StoreDetailPanel'
import './StoreMap.css'

const StoreMap = () => {
  const [selectedStore, setSelectedStore] = useState<Store | null>(stores[0])
  const [tierFilter, setTierFilter] = useState<StoreTier | 'All'>('All')
  const [isSyncing, setIsSyncing] = useState(false)

  // Filtrar tiendas por tier
  const filteredStores = useMemo(() => {
    if (tierFilter === 'All') return stores
    return stores.filter((store) => store.tier === tierFilter)
  }, [tierFilter])

  // Iconos personalizados para cada tier
  const getMarkerIcon = (tier: StoreTier) => {
    const iconColor = tier === 'Gold' ? '#F9A825' : tier === 'Silver' ? '#C7CCD1' : '#8D6E63'
    
    const svgIcon = `
      <svg width="32" height="40" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 10 16 24 16 24s16-14 16-24c0-8.837-7.163-16-16-16z" fill="${iconColor}"/>
        <circle cx="16" cy="16" r="8" fill="white"/>
      </svg>
    `
    
    return new DivIcon({
      html: svgIcon,
      className: 'custom-marker-icon',
      iconSize: [32, 40],
      iconAnchor: [16, 40],
      popupAnchor: [0, -40],
    })
  }

  const handleSync = async () => {
    setIsSyncing(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSyncing(false)
  }

  // Centro de México (CDMX)
  const center: [number, number] = [19.4326, -99.1332]

  return (
    <div className="store-map-page">
      <div className="store-map-layout">
        {/* Sidebar izquierdo */}
        <StoreSidebar />

        {/* Mapa central */}
        <div className="map-container-wrapper">
          <div className="map-controls">
            <div className="tier-filters">
              <button
                className={`tier-filter-btn ${tierFilter === 'All' ? 'active' : ''}`}
                onClick={() => setTierFilter('All')}
              >
                All
              </button>
              <button
                className={`tier-filter-btn ${tierFilter === 'Gold' ? 'active' : ''}`}
                onClick={() => setTierFilter('Gold')}
              >
                Gold
              </button>
              <button
                className={`tier-filter-btn ${tierFilter === 'Silver' ? 'active' : ''}`}
                onClick={() => setTierFilter('Silver')}
              >
                Silver
              </button>
              <button
                className={`tier-filter-btn ${tierFilter === 'Bronze' ? 'active' : ''}`}
                onClick={() => setTierFilter('Bronze')}
              >
                Bronze
              </button>
            </div>
            <button className="sync-button" onClick={handleSync} disabled={isSyncing}>
              {isSyncing ? (
                <>
                  <svg className="spinner" width="16" height="16" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="43.98" strokeDashoffset="10.99">
                      <animate attributeName="stroke-dasharray" values="0 43.98;21.99 21.99;0 43.98" dur="1.5s" repeatCount="indefinite"/>
                    </circle>
                  </svg>
                  Syncing...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 2V8M8 2L6 4M8 2L10 4M14 8C14 11.3137 11.3137 14 8 14M14 8L12 10M14 8L12 6M2 8C2 4.68629 4.68629 2 8 2M2 8L4 6M2 8L4 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Sync
                </>
              )}
            </button>
          </div>
          <MapContainer
            center={center}
            zoom={6}
            style={{ height: '100%', width: '100%' }}
            className="map-container"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredStores.map((store) => (
              <Marker
                key={store.store_id}
                position={[store.lat, store.lng]}
                icon={getMarkerIcon(store.tier)}
                eventHandlers={{
                  click: () => {
                    setSelectedStore(store)
                  },
                }}
              >
                <Popup>
                  <div className="marker-popup">
                    <strong>{store.store_name}</strong>
                    <br />
                    {store.tier} Tier
                    <br />
                    Rating: {store.rating} ⭐
                    <br />
                    Última auditoría: {new Date(store.last_audit_date).toLocaleDateString('es-MX', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Panel derecho */}
        <StoreDetailPanel store={selectedStore} photoLabels={photoLabels} />
      </div>
    </div>
  )
}

export default StoreMap

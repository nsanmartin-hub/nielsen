import { ReactNode } from 'react'
import Header from '../Header/Header'
import './StoreMapLayout.css'

interface StoreMapLayoutProps {
  children: ReactNode
}

const StoreMapLayout = ({ children }: StoreMapLayoutProps) => {
  return (
    <div className="store-map-layout-wrapper">
      <Header />
      <div className="store-map-content">
        {children}
      </div>
    </div>
  )
}

export default StoreMapLayout

import { ReactNode } from 'react'
import Header from '../Header/Header'
import './DataSharingLayout.css'

interface DataSharingLayoutProps {
  children: ReactNode
}

const DataSharingLayout = ({ children }: DataSharingLayoutProps) => {
  return (
    <div className="data-sharing-layout-wrapper">
      <Header />
      <div className="data-sharing-content">
        {children}
      </div>
    </div>
  )
}

export default DataSharingLayout

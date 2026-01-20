import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SearchProvider } from './contexts/SearchContext'
import { TicketsProvider } from './contexts/TicketsContext'
import Login from './components/Login'
import Layout from './components/Layout/Layout'
import Reports from './components/Reports/Reports'
import SOCIDetail from './components/Reports/SOCIDetail'
import StoreMapLayout from './components/Stores/StoreMapLayout'
import StoreMap from './components/Stores/StoreMap'
import DataSharing, { DataSharingLayout } from './components/DataSharing'
import Tickets from './components/Tickets'
import './App.css'

function App() {
  return (
    <SearchProvider>
      <TicketsProvider>
        <BrowserRouter>
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/reports"
          element={
            <Layout>
              <Reports />
            </Layout>
          }
        />
        <Route
          path="/reports/soci"
          element={<SOCIDetail />}
        />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <div style={{ padding: '24px' }}>
                <h1>Dashboard</h1>
                <p>Dashboard view coming soon...</p>
              </div>
            </Layout>
          }
        />
        <Route
          path="/tickets"
          element={
            <Layout>
              <Tickets />
            </Layout>
          }
        />
        <Route
          path="/stores"
          element={<Navigate to="/store-map" replace />}
        />
        <Route
          path="/store-map"
          element={
            <StoreMapLayout>
              <StoreMap />
            </StoreMapLayout>
          }
        />
        <Route
          path="/data-sharing"
          element={
            <DataSharingLayout>
              <DataSharing />
            </DataSharingLayout>
          }
        />
        </Routes>
      </BrowserRouter>
      </TicketsProvider>
    </SearchProvider>
  )
}

export default App

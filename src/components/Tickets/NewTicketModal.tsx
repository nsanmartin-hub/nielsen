import { useState, useRef } from 'react'
import { TicketType, TicketPriority, dashboards, ticketStores } from '../../data/ticketsData'
import './NewTicketModal.css'

interface NewTicketModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (ticketData: NewTicketData) => void
}

export interface NewTicketData {
  ticket_type: TicketType
  title: string
  description: string
  priority: TicketPriority
  related_dashboard?: string
  related_store?: string
  attachments: File[]
}

const NewTicketModal = ({ isOpen, onClose, onSubmit }: NewTicketModalProps) => {
  const [formData, setFormData] = useState<NewTicketData>({
    ticket_type: 'Dashboard',
    title: '',
    description: '',
    priority: 'Medium',
    attachments: [],
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!isOpen) return null

  const handleTypeChange = (type: TicketType) => {
    setFormData({
      ...formData,
      ticket_type: type,
      related_dashboard: type === 'Dashboard' ? formData.related_dashboard : undefined,
      related_store: type === 'Store' ? formData.related_store : undefined,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFormData({
        ...formData,
        attachments: [...formData.attachments, ...newFiles],
      })
    }
  }

  const removeAttachment = (index: number) => {
    setFormData({
      ...formData,
      attachments: formData.attachments.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Title and description are required')
      return
    }

    onSubmit(formData)
    
    // Reset form
    setFormData({
      ticket_type: 'Dashboard',
      title: '',
      description: '',
      priority: 'Medium',
      attachments: [],
    })
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-container new-ticket-modal">
        <div className="modal-header">
          <h2>Create New Ticket</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* Ticket Type */}
          <div className="form-group">
            <label className="form-label">Ticket Type *</label>
            <div className="ticket-type-selector">
              <button
                type="button"
                className={`type-option ${formData.ticket_type === 'Dashboard' ? 'active' : ''}`}
                onClick={() => handleTypeChange('Dashboard')}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor"/>
                </svg>
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                className={`type-option ${formData.ticket_type === 'Store' ? 'active' : ''}`}
                onClick={() => handleTypeChange('Store')}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z" fill="currentColor"/>
                </svg>
                <span>Store</span>
              </button>
              <button
                type="button"
                className={`type-option ${formData.ticket_type === 'Otro' ? 'active' : ''}`}
                onClick={() => handleTypeChange('Otro')}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor"/>
                </svg>
                <span>Otro</span>
              </button>
            </div>
          </div>

          {/* Conditional: Related Dashboard */}
          {formData.ticket_type === 'Dashboard' && (
            <div className="form-group">
              <label className="form-label" htmlFor="related_dashboard">Related Dashboard</label>
              <select
                id="related_dashboard"
                className="form-select"
                value={formData.related_dashboard || ''}
                onChange={(e) => setFormData({ ...formData, related_dashboard: e.target.value })}
              >
                <option value="">Select a dashboard...</option>
                {dashboards.map(dashboard => (
                  <option key={dashboard.id} value={dashboard.name}>
                    {dashboard.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Conditional: Related Store */}
          {formData.ticket_type === 'Store' && (
            <div className="form-group">
              <label className="form-label" htmlFor="related_store">Related Store</label>
              <select
                id="related_store"
                className="form-select"
                value={formData.related_store || ''}
                onChange={(e) => setFormData({ ...formData, related_store: e.target.value })}
              >
                <option value="">Select a store...</option>
                {ticketStores.map(store => (
                  <option key={store.id} value={store.name}>
                    {store.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Title */}
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              className="form-input"
              placeholder="Brief description of the issue"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Priority */}
          <div className="form-group">
            <label className="form-label" htmlFor="priority">Priority *</label>
            <select
              id="priority"
              className="form-select"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as TicketPriority })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="description">Description *</label>
            <textarea
              id="description"
              className="form-textarea"
              placeholder="Provide detailed information about the issue..."
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          {/* Attachments */}
          <div className="form-group">
            <label className="form-label">Attachments</label>
            <div className="attachments-section">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.xlsx,.docx,.doc"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className="attach-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z" fill="currentColor"/>
                </svg>
                Add Files
              </button>
              <span className="attach-hint">Images (jpg, png) or documents (pdf, xlsx, docx)</span>
            </div>

            {formData.attachments.length > 0 && (
              <div className="attachments-list">
                {formData.attachments.map((file, index) => (
                  <div key={index} className="attachment-item">
                    <div className="attachment-info">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" fill="currentColor"/>
                      </svg>
                      <span className="attachment-name">{file.name}</span>
                      <span className="attachment-size">
                        {(file.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                    <button
                      type="button"
                      className="remove-attachment"
                      onClick={() => removeAttachment(index)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default NewTicketModal

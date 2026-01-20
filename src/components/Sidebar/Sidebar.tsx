import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { fiscalPeriods } from '../../data/mockData'
import './Sidebar.css'

const Sidebar = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const selectedYear = parseInt(searchParams.get('year') || '2026')
  const selectedMonth = searchParams.get('month') || 'february'
  
  const [expandedYears, setExpandedYears] = useState<number[]>([2026])

  const toggleYear = (year: number) => {
    setExpandedYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    )
  }

  const handleMonthSelect = (year: number, month: string, isComingSoon: boolean) => {
    if (isComingSoon) return
    navigate(`/reports?year=${year}&month=${month}`)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3 className="sidebar-title">Fiscal Periods</h3>
        <p className="sidebar-subtitle">Select Month to view reports</p>
      </div>
      <div className="sidebar-content">
        {fiscalPeriods.map((period) => (
          <div key={period.year} className="period-group">
            <button
              className="period-year-header"
              onClick={() => toggleYear(period.year)}
            >
              <span className="period-year-label">{period.label}</span>
              <svg
                className={`expand-icon ${expandedYears.includes(period.year) ? 'expanded' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {expandedYears.includes(period.year) && (
              <div className="period-months">
                {period.months.map((month) => {
                  const isSelected =
                    selectedYear === period.year && selectedMonth === month.name
                  const isDisabled = month.isComingSoon
                  return (
                    <button
                      key={month.name}
                      className={`period-month ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                      onClick={() => handleMonthSelect(period.year, month.name, month.isComingSoon)}
                      disabled={isDisabled}
                    >
                      {month.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  )
}

export default Sidebar

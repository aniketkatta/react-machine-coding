import { useState } from 'react'
import { tabs } from './component/tabs'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id)
  const selectedTab = tabs.find((item) => item.id === activeTab)

  return (
    <div className="app">
      <div className="tabs-container">
        <div className="tabs-header" role="tablist" aria-label="Dashboard tabs">
          {tabs.map((item) => {
            const isActive = item.id === activeTab
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                id={`tab-${item.id}`}
                className={`tab-button ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                {item.title}
              </button>
            )
          })}
        </div>

        {selectedTab && (
          <div
            className="tab-content"
            role="tabpanel"
            id={`panel-${selectedTab.id}`}
            aria-labelledby={`tab-${selectedTab.id}`}
          >
            <h2 className="tab-content-title">{selectedTab.title}</h2>
            <p className="tab-content-body">{selectedTab.content}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
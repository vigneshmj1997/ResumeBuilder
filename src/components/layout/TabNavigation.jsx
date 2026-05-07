import './TabNavigation.css';

export const TabNavigation = ({ tabs, activeTab, onChange }) => (
  <nav className="tab-nav" role="tablist">
    {tabs.map((tab, index) => (
      <button
        key={index}
        role="tab"
        aria-selected={activeTab === index}
        aria-controls={`tab-panel-${index}`}
        className={`tab-btn ${activeTab === index ? 'active' : ''}`}
        onClick={() => onChange(index)}
      >
        <span className="tab-icon">{tab.icon}</span>
        <span className="tab-label">{tab.label}</span>
        {activeTab === index && <span className="tab-indicator" />}
      </button>
    ))}
  </nav>
);

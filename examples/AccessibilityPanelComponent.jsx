/**
 * AccessibilityPanel React Component
 *
 * Example React implementation of the colorblind filter controls.
 * Use this if your Brain Tracker is built with React.
 *
 * Usage:
 * ```jsx
 * import AccessibilityPanel from './components/AccessibilityPanel';
 *
 * export default function App() {
 *   return (
 *     <div>
 *       <AccessibilityPanel />
 *       {/* rest of app */}
 *     </div>
 *   );
 * }
 * ```
 */

import React, { useState, useEffect } from 'react';

const FILTER_TYPES = [
  {
    id: 'none',
    label: 'Normal Vision',
    description: 'No simulation',
    title: 'Show normal color vision'
  },
  {
    id: 'deuteran',
    label: 'Deuteranopia',
    description: 'Red-Green (Green)',
    title: 'Simulate Deuteranopia (red-green color blindness, green axis)'
  },
  {
    id: 'protan',
    label: 'Protanopia',
    description: 'Red-Green (Red)',
    title: 'Simulate Protanopia (red-green color blindness, red axis)'
  },
  {
    id: 'tritan',
    label: 'Tritanopia',
    description: 'Blue-Yellow',
    title: 'Simulate Tritanopia (blue-yellow color blindness)'
  },
  {
    id: 'gray',
    label: 'Achromatopsia',
    description: 'Complete B&W',
    title: 'Simulate Achromatopsia (complete color blindness / monochromacy)'
  }
];

const FILTER_INFO = {
  none: 'Normal color vision',
  deuteran: 'Deuteranopia affects ~1% of males; green photoreceptor loss',
  protan: 'Protanopia affects ~1% of males; red photoreceptor loss',
  tritan: 'Tritanopia affects ~0.001%; blue photoreceptor loss (very rare)',
  gray: 'Achromatopsia is complete color blindness (extremely rare)'
};

/**
 * AccessibilityPanel Component
 */
export default function AccessibilityPanel() {
  const [activeFilter, setActiveFilter] = useState('none');
  const [isOpen, setIsOpen] = useState(false);

  // Initialize from localStorage and attach manager
  useEffect(() => {
    const savedFilter = localStorage.getItem('colorblind-filter') || 'none';
    setActiveFilter(savedFilter);

    // Wait for colorblindManager to be available globally
    if (window.colorblindManager) {
      window.colorblindManager.applyFilter(savedFilter);
    }

    // Fallback if colorblindManager isn't loaded yet
    const checkManager = setInterval(() => {
      if (window.colorblindManager && !window.colorblindManager.__initialized) {
        window.colorblindManager.__initialized = true;
        window.colorblindManager.applyFilter(savedFilter);
      }
    }, 100);

    return () => clearInterval(checkManager);
  }, []);

  // Handle filter change
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);

    // Apply via global manager if available
    if (window.colorblindManager) {
      window.colorblindManager.applyFilter(filterId);
    } else {
      // Fallback: apply class directly
      document.body.className = document.body.className
        .replace(/\bcolorblind-\w+\b/g, '');
      if (filterId !== 'none') {
        document.body.classList.add(`colorblind-${filterId}`);
      }
      localStorage.setItem('colorblind-filter', filterId);
    }
  };

  return (
    <div className="accessibility-panel" role="region" aria-label="Accessibility Controls">

      {/* Panel Header */}
      <div className="panel-header">
        <h3 className="panel-title">Accessibility</h3>
        <button
          className="panel-close"
          aria-label="Close accessibility panel"
          onClick={() => setIsOpen(false)}
        >
          ×
        </button>
      </div>

      {/* Color Vision Simulation Section */}
      <div className="panel-section">
        <h4 className="section-title">Color Vision Simulation</h4>
        <p className="section-description">
          Test how the interface appears to people with color vision deficiency
        </p>

        {/* Filter Buttons Group */}
        <div className="filter-buttons-group" role="group" aria-label="Color vision simulation options">
          {FILTER_TYPES.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              data-colorblind={filter.id}
              aria-pressed={activeFilter === filter.id}
              title={filter.title}
              onClick={() => handleFilterChange(filter.id)}
            >
              <span className="btn-label">{filter.label}</span>
              <span className="btn-desc">{filter.description}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Information Section */}
      <div className="panel-section panel-info">
        <h4 className="section-title">About</h4>
        <div className="info-content">
          <p>
            These simulations help ensure your interface is accessible to users with color vision deficiency (CVD):
          </p>
          <ul>
            <li>
              <strong>Deuteranopia:</strong> {FILTER_INFO.deuteran}
            </li>
            <li>
              <strong>Protanopia:</strong> {FILTER_INFO.protan}
            </li>
            <li>
              <strong>Tritanopia:</strong> {FILTER_INFO.tritan}
            </li>
            <li>
              <strong>Achromatopsia:</strong> {FILTER_INFO.gray}
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
}

/**
 * Hook: useColorblindFilter
 *
 * Use this hook in any component to react to filter changes
 *
 * Example:
 * ```jsx
 * function MyChart() {
 *   const filter = useColorblindFilter();
 *   return <div style={{ filter: `url(#${filter})` }}>...</div>;
 * }
 * ```
 */
export function useColorblindFilter() {
  const [filter, setFilter] = useState('none');

  useEffect(() => {
    const updateFilter = () => {
      if (window.colorblindManager) {
        setFilter(window.colorblindManager.getCurrentFilter());
      }
    };

    updateFilter();

    // Listen for filter changes (if custom event is dispatched)
    document.addEventListener('colorblind-filter-changed', updateFilter);
    return () => {
      document.removeEventListener('colorblind-filter-changed', updateFilter);
    };
  }, []);

  return filter;
}

/**
 * Component: ConditionalStyling Example
 *
 * Shows how to apply different styles based on active filter
 * Useful for components that need manual color adjustments
 */
export function ConditionalChart() {
  const filter = useColorblindFilter();

  const getChartColors = () => {
    switch (filter) {
      case 'deuteran':
        // Avoid pure red/green combinations
        return {
          primary: '#0066FF',
          secondary: '#FFAA00',
          tertiary: '#00CCCC'
        };
      case 'protan':
        return {
          primary: '#0088FF',
          secondary: '#FF9900',
          tertiary: '#00DDDD'
        };
      case 'gray':
        // All grayscale
        return {
          primary: '#FFFFFF',
          secondary: '#888888',
          tertiary: '#444444'
        };
      default:
        return {
          primary: '#FF0000',
          secondary: '#00FF00',
          tertiary: '#0000FF'
        };
    }
  };

  const colors = getChartColors();

  return (
    <div>
      <div style={{ color: colors.primary }}>Primary</div>
      <div style={{ color: colors.secondary }}>Secondary</div>
      <div style={{ color: colors.tertiary }}>Tertiary</div>
    </div>
  );
}

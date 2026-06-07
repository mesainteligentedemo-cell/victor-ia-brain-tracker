/**
 * Colorblind Filters Manager
 * Simulates different types of color blindness (Deuteranopia, Protanopia, Tritanopia, Achromatopsia)
 * Uses SVG feColorMatrix filters for accurate color transformation
 */

class ColorblindFiltersManager {
  constructor() {
    this.filters = ['none', 'deuteran', 'protan', 'tritan', 'gray'];
    this.currentFilter = localStorage.getItem('colorblind-filter') || 'none';
    this.svgContainer = null;
    this.init();
  }

  /**
   * Initialize SVG filter definitions
   * Must be called once on page load
   */
  init() {
    this.injectSVGFilters();
    this.applyStoredFilter();
    this.attachEventListeners();
  }

  /**
   * Inject SVG filter definitions into the page
   * This enables the filters to be referenced by CSS
   */
  injectSVGFilters() {
    // Check if filters already exist
    if (document.getElementById('colorblind-svg-filters')) {
      return;
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'colorblind-svg-filters';
    svg.style.display = 'none';
    svg.style.position = 'absolute';
    svg.style.width = '0';
    svg.style.height = '0';

    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');

    // Deuteranopia filter (Red-Green blindness affecting the Green axis)
    // Simulation matrix for green-red color blindness
    const deuteranopia = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    deuteranopia.id = 'deuteranopia';
    const deuteMatrix = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
    deuteMatrix.setAttribute('type', 'matrix');
    // Color matrix for deuteranopia: adjusts red/green perception
    deuteMatrix.setAttribute('values', '0.625 0.375 0 0 0 0.7 0.3 0 0 0 0 0.3 0.7 0 0 0 0 0 1 0');
    deuteranopia.appendChild(deuteMatrix);
    defs.appendChild(deuteranopia);

    // Protanopia filter (Red-Green blindness affecting the Red axis)
    // Simulation matrix for red-blindness
    const protanopia = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    protanopia.id = 'protanopia';
    const protanMatrix = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
    protanMatrix.setAttribute('type', 'matrix');
    // Color matrix for protanopia: reduces red perception
    protanMatrix.setAttribute('values', '0.567 0.433 0 0 0 0.558 0.442 0 0 0 0 0.242 0.758 0 0 0 0 0 1 0');
    protanopia.appendChild(protanMatrix);
    defs.appendChild(protanopia);

    // Tritanopia filter (Blue-Yellow blindness)
    // Simulation matrix for blue-yellow color blindness
    const tritanopia = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    tritanopia.id = 'tritanopia';
    const tritanMatrix = document.createElementNS('http://www.w3.org/2000/svg', 'feColorMatrix');
    tritanMatrix.setAttribute('type', 'matrix');
    // Color matrix for tritanopia: affects blue-yellow perception
    tritanMatrix.setAttribute('values', '0.95 0.05 0 0 0 0 0.433 0.567 0 0 0 0.475 0.525 0 0 0 0 0 1 0');
    tritanopia.appendChild(tritanMatrix);
    defs.appendChild(tritanopia);

    svg.appendChild(defs);
    document.body.insertBefore(svg, document.body.firstChild);

    this.svgContainer = svg;
  }

  /**
   * Apply the colorblind filter to the document
   * @param {string} filterType - 'none', 'deuteran', 'protan', 'tritan', or 'gray'
   */
  applyFilter(filterType) {
    // Remove all colorblind classes
    this.filters.forEach(filter => {
      document.body.classList.remove(`colorblind-${filter}`);
    });

    // Apply the new filter
    if (filterType !== 'none') {
      document.body.classList.add(`colorblind-${filterType}`);
    }

    // Update current filter
    this.currentFilter = filterType;

    // Persist to localStorage
    localStorage.setItem('colorblind-filter', filterType);

    // Announce to screen readers
    this.announceFilterChange(filterType);
  }

  /**
   * Get human-readable filter name
   * @param {string} filterType
   * @returns {string}
   */
  getFilterName(filterType) {
    const names = {
      'none': 'Normal vision',
      'deuteran': 'Deuteranopia (Red-Green - Green axis)',
      'protan': 'Protanopia (Red-Green - Red axis)',
      'tritan': 'Tritanopia (Blue-Yellow)',
      'gray': 'Achromatopsia (Complete colorblindness)'
    };
    return names[filterType] || filterType;
  }

  /**
   * Announce filter change to screen readers
   * @param {string} filterType
   */
  announceFilterChange(filterType) {
    const message = `Color vision simulation changed to ${this.getFilterName(filterType)}`;
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
  }

  /**
   * Apply the filter that was stored in localStorage
   */
  applyStoredFilter() {
    if (this.currentFilter && this.currentFilter !== 'none') {
      this.applyFilter(this.currentFilter);
    }
  }

  /**
   * Attach event listeners to filter buttons
   * Looks for buttons with data-colorblind attribute
   */
  attachEventListeners() {
    // Find all colorblind filter buttons
    const buttons = document.querySelectorAll('[data-colorblind]');
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const filterType = button.getAttribute('data-colorblind');
        this.applyFilter(filterType);
        this.updateButtonStates(filterType);
      });
    });
  }

  /**
   * Update visual state of filter buttons
   * @param {string} activeFilter
   */
  updateButtonStates(activeFilter) {
    const buttons = document.querySelectorAll('[data-colorblind]');
    buttons.forEach(button => {
      if (button.getAttribute('data-colorblind') === activeFilter) {
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
      } else {
        button.classList.remove('active');
        button.setAttribute('aria-pressed', 'false');
      }
    });
  }

  /**
   * Get current active filter
   * @returns {string}
   */
  getCurrentFilter() {
    return this.currentFilter;
  }

  /**
   * Toggle between filters (cycle through)
   */
  toggleNextFilter() {
    const currentIndex = this.filters.indexOf(this.currentFilter);
    const nextIndex = (currentIndex + 1) % this.filters.length;
    this.applyFilter(this.filters[nextIndex]);
  }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.colorblindManager = new ColorblindFiltersManager();
  });
} else {
  window.colorblindManager = new ColorblindFiltersManager();
}

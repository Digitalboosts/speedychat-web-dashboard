// Reusable utility to compute wrapper style for selectable resume sections.
// key: section identifier
// selectedSection: currently selected section key (or null)
// spacing: vertical space below the section
// options: overrides for visual treatment
export function getSectionWrapperStyle(key, selectedSection, spacing, options = {}) {
  const {
    activeShadow = '0 0 0 2px #009669ff', // Single shadow only
    dimmedFilter = 'blur(0px) grayscale(30%) brightness(0.75)',
    dimmedOpacity = 0.35,
    padding = '2px 4px',
  } = options;

  const isActive = selectedSection === key;
  const dimmed = selectedSection && !isActive;

  return {
    position: 'relative',
    transition: 'box-shadow 0.2s, transform 0.2s, background-color 0.2s',
    boxShadow: isActive ? activeShadow : 'none',
    borderRadius: 4,
    marginBottom: spacing,
    backgroundColor: isActive ? 'rgba(255, 255, 255, 0)' : undefined,
    filter: dimmed ? dimmedFilter : 'none',
    opacity: dimmed ? dimmedOpacity : 1,
    pointerEvents: isActive || !selectedSection ? 'auto' : dimmed ? 'none' : 'auto',
    padding,
  };
}

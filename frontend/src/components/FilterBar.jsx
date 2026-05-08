import { FILTER_OPTIONS } from '../constants/taskConstants';

function FilterBar({ activeFilter, counts, onFilterChange }) {
  return (
    <div className="filter-bar" aria-label="Task filters">
      {FILTER_OPTIONS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={activeFilter === filter ? 'filter-button active' : 'filter-button'}
          onClick={() => onFilterChange(filter)}
        >
          <span>{filter}</span>
          <strong>{counts[filter] || 0}</strong>
        </button>
      ))}
    </div>
  );
}

export default FilterBar;

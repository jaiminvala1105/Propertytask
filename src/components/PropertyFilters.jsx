
export default function PropertyFilters({
  developer,
  type,
  uniqueDevelopers,
  uniqueTypes,
  onDeveloperChange,
  onTypeChange,
  onReset,
}) {
  return (
    <div className="flex flex-wrap gap-6 justify-center bg-gray-50 p-6 rounded-lg mb-8">
      {/* Developer Filter */}
      <div className="flex flex-col">
        <label className="font-semibold mb-1">
          Developer
        </label>

        <select
          value={developer}
          onChange={onDeveloperChange}
          className="border p-2 rounded w-48"
        >
          <option value="">All Developers</option>

          {uniqueDevelopers.map((developerName) => (
            <option key={developerName} value={developerName}>
              {developerName}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type Filter */}
      <div className="flex flex-col">
        <label className="font-semibold mb-1">
          Property Type
        </label>

        <select
          value={type}
          onChange={onTypeChange}
          className="border p-2 rounded w-48"
        >
          <option value="">All Types</option>

          {uniqueTypes.map((propertyType) => (
            <option key={propertyType} value={propertyType}>
              {propertyType}
            </option>
          ))}
        </select>
      </div>

      {/* Reset Filters */}
      <button
        type="button"
        onClick={onReset}
        className="mt-6 text-blue-600 underline text-sm"
      >
        Reset Filters
      </button>
    </div>
  );
}

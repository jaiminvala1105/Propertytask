
import { useState } from "react";

import propertyData from "../data/properties.json";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";

const PER_PAGE = 9;

export default function ListingPage() {
  const [properties] = useState(propertyData);
  const [developer, setDeveloper] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  // Get unique filter options
  const uniqueDevelopers = [
    ...new Set(properties.map((property) => property.developer)),
  ].sort();

  const uniqueTypes = [
    ...new Set(properties.map((property) => property.property_type)),
  ].sort();

  // Filter properties
  const filteredProperties = properties.filter((property) => {
    const developerMatch =
      developer === "" || property.developer === developer;

    const typeMatch =
      type === "" || property.property_type === type;

    return developerMatch && typeMatch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / PER_PAGE);
  const startIndex = (page - 1) * PER_PAGE;

  const currentItems = filteredProperties.slice(
    startIndex,
    startIndex + PER_PAGE
  );

  // Filter handlers
  const onDeveloperChange = (e) => {
    setDeveloper(e.target.value);
    setPage(1);
  };

  const onTypeChange = (e) => {
    setType(e.target.value);
    setPage(1);
  };

  const resetAll = () => {
    setDeveloper("");
    setType("");
    setPage(1);
  };

  return (
    <main className="max-w-6xl mx-auto p-6 mt-10">
      <h1 className="text-3xl font-bold text-center mb-10">
        Discover The Best Properties.
      </h1>

      <PropertyFilters
        developer={developer}
        type={type}
        uniqueDevelopers={uniqueDevelopers}
        uniqueTypes={uniqueTypes}
        onDeveloperChange={onDeveloperChange}
        onTypeChange={onTypeChange}
        onReset={resetAll}
      />

      <div className="mb-4">
        <p className="font-bold">
          {filteredProperties.length} properties found
        </p>
      </div>

      {currentItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentItems.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500">
            No properties match your search.
          </p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-12">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="border px-4 py-2 rounded disabled:bg-gray-200 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          <span className="flex items-center px-4 font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="border px-4 py-2 rounded disabled:bg-gray-200 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

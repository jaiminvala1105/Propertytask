
import { useNavigate } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";

export default function PropertyCard({ property }) {
  const navigate = useNavigate();

  const formattedPrice = Number(property.property_price).toLocaleString(
    "en-AE"
  );

  const handleContact = () => {
    navigate("/contact", {
      state: { property },
    });
  };

  return (
    <article className="border border-gray-200 rounded-lg overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <img
        src={property.property_image || "/house4.jpg"}
        alt={property.title}
        loading="lazy"
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-base text-gray-900 mb-1">
          {property.title}
        </h3>

        <p className="text-sm text-gray-500 mb-2">
          By {property.developer}
        </p>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
          <FaLocationDot className="text-gray-900 shrink-0" />
          <span>{property.area}</span>
        </div>

        {/* Price and Contact */}
        <div className="mt-auto pt-3 border-t border-gray-100">
          <p className="font-bold text-lg text-white">
  {property.currency} {formattedPrice}
</p>

          <button
            type="button"
            onClick={handleContact}
            className="w-full mt-3 bg-gray-900 text-white text-sm py-2 rounded-md hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
    </article>
  );
}

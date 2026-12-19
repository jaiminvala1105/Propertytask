
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function ContactPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const property = location.state?.property;

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleNext = () => {
    if (name.trim().length < 4) {
      toast.error("Name must contain at least 4 characters.");
      return;
    }

    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10,12}$/;

    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      toast.error("Phone number must contain 10–12 digits, including country code.");
      return;
    }

    setStep(3);
    toast.success("Form submitted successfully!");
  };

  if (!property) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6">
        <h2 className="text-xl font-semibold mb-4">
          No property selected
        </h2>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Back to Properties
        </button>
      </main>
    );
  }

  const formattedPrice = Number(property.property_price).toLocaleString("en-AE");

  return (
    <main className="min-h-screen bg-gray-50 text-black flex items-center justify-center p-6">
      <div className="w-full max-w-md border border-gray-200 bg-white p-8 rounded-md shadow-sm">

        {/* Selected Property */}
        <div className="mb-6 pb-5 border-b border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            Enquiring about
          </p>

          <h2 className="text-lg font-bold">
            {property.title}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            By {property.developer}
          </p>

          <p className="text-sm font-semibold text-blue-600 mt-2">
            {property.currency} {formattedPrice}
          </p>
        </div>

        {/* Form Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold">
            Contact Us
          </h1>

          <p className="text-gray-500 mt-2">
            Fill out the form below to get in touch with us.
          </p>

          <p className="text-sm text-gray-400 mt-3">
            Step {step} of 3
          </p>
        </div>

        {/* Step 1: Name */}
        {step === 1 && (
          <div>
            <label htmlFor="fullName" className="block mb-1 font-medium">
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={4}
              className="w-full border border-gray-300 p-2 rounded mb-4 outline-none focus:border-black focus:ring-1 focus:ring-black"
            />

            <button
              type="button"
              onClick={handleNext}
              disabled={!name.trim()}
              className="w-full bg-black text-white py-2 rounded font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2: Email and Phone */}
        {step === 2 && (
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="email" className="block mb-1 font-medium">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded mb-4 outline-none focus:border-black focus:ring-1 focus:ring-black"
            />

            <label htmlFor="phone" className="block mb-1 font-medium">
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              placeholder="Enter Your Number "
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, "").slice(0, 12))
              }
              maxLength={12}
              inputMode="numeric"
              required
              className="w-full border border-gray-300 p-2 rounded mb-6 outline-none focus:border-black focus:ring-1 focus:ring-black"
            />

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-300 py-2 rounded hover:bg-gray-50 transition-colors"
              >
                Back
              </button>

              <button
                type="submit"
                className="flex-1 bg-black text-white py-2 rounded font-medium hover:bg-gray-800 transition-colors"
              >
                Submit
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="text-center py-6" aria-live="polite">
            <h2 className="text-xl font-bold mb-3">
              Thank you, {name.trim()}!
            </h2>

            <p className="text-gray-500 mb-6">
              Your enquiry for {property.title} has been submitted successfully.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors"
            >
              Back to Properties
            </button>
          </div>
        )}

        {/* Cancel */}
        {step !== 3 && (
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full mt-6 text-gray-400 text-sm hover:text-black transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </main>
  );
}

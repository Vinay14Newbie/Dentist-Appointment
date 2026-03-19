import { useState } from "react";
import API from "../../api/axios";
import Toast from "../../components/Toast";

const AddDentist = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    photo: "",
    qualification: "",
    experience: "",
    clinicName: "",
    address: "",
    location: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Dentist name is required";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!form.photo.trim()) {
      newErrors.photo = "Photo URL is required";
    } else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(form.photo)) {
      newErrors.photo = "Please enter a valid image URL (jpg, png, gif, webp)";
    }

    if (!form.qualification.trim()) {
      newErrors.qualification = "Qualification is required";
    } else if (form.qualification.trim().length < 3) {
      newErrors.qualification = "Qualification must be at least 3 characters";
    }

    if (!form.experience) {
      newErrors.experience = "Experience is required";
    } else if (isNaN(form.experience) || form.experience < 0) {
      newErrors.experience = "Experience must be a non-negative number";
    }

    if (!form.clinicName.trim()) {
      newErrors.clinicName = "Clinic name is required";
    } else if (form.clinicName.trim().length < 3) {
      newErrors.clinicName = "Clinic name must be at least 3 characters";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required";
    } else if (form.address.trim().length < 5) {
      newErrors.address = "Address must be at least 5 characters";
    }

    if (!form.location.trim()) {
      newErrors.location = "Location/City is required";
    } else if (form.location.trim().length < 2) {
      newErrors.location = "Location must be at least 2 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await API.post("/dentists", {
        ...form,
        experience: parseInt(form.experience),
      });
      setToast({
        message: "Dentist added successfully!",
        type: "success",
      });
      // Reset form
      setForm({
        name: "",
        photo: "",
        qualification: "",
        experience: "",
        clinicName: "",
        address: "",
        location: "",
      });
      onSuccess?.();
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to add dentist";
      setToast({ message: errorMessage, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-6">Add New Dentist</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Dentist Name *
            </label>
            <input
              type="text"
              name="name"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.name
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., Dr. John Smith"
              value={form.name}
              onChange={handleInputChange}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Qualification */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Qualification *
            </label>
            <input
              type="text"
              name="qualification"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.qualification
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., BDS, MDS"
              value={form.qualification}
              onChange={handleInputChange}
            />
            {errors.qualification && (
              <p className="text-red-500 text-sm mt-1">
                {errors.qualification}
              </p>
            )}
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Years of Experience *
            </label>
            <input
              type="number"
              name="experience"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.experience
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., 5"
              min="0"
              value={form.experience}
              onChange={handleInputChange}
            />
            {errors.experience && (
              <p className="text-red-500 text-sm mt-1">{errors.experience}</p>
            )}
          </div>

          {/* Clinic Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Clinic Name *
            </label>
            <input
              type="text"
              name="clinicName"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.clinicName
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., Smile Dental Clinic"
              value={form.clinicName}
              onChange={handleInputChange}
            />
            {errors.clinicName && (
              <p className="text-red-500 text-sm mt-1">{errors.clinicName}</p>
            )}
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2">
              Address *
            </label>
            <input
              type="text"
              name="address"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.address
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., 123 Main Street, Suite 100"
              value={form.address}
              onChange={handleInputChange}
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Location/City *
            </label>
            <input
              type="text"
              name="location"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.location
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., New York, NY"
              value={form.location}
              onChange={handleInputChange}
            />
            {errors.location && (
              <p className="text-red-500 text-sm mt-1">{errors.location}</p>
            )}
          </div>

          {/* Photo URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold mb-2">
              Photo URL *
            </label>
            <input
              type="text"
              name="photo"
              className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
                errors.photo
                  ? "border-red-500 focus:ring-red-500"
                  : "focus:ring-blue-500"
              }`}
              placeholder="e.g., https://example.com/image.jpg"
              value={form.photo}
              onChange={handleInputChange}
            />
            {errors.photo && (
              <p className="text-red-500 text-sm mt-1">{errors.photo}</p>
            )}
            <p className="text-gray-500 text-xs mt-2">
              Supported formats: JPG, PNG, GIF, WEBP
            </p>
          </div>

          {/* Preview */}
          {form.photo && !errors.photo && (
            <div className="md:col-span-2">
              <p className="text-sm font-semibold mb-2">Image Preview:</p>
              <img
                src={form.photo}
                alt="Preview"
                className="h-32 object-cover rounded border"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
          )}

          {/* Submit Button */}
          <div className="md:col-span-2 flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
              } text-white py-2 px-6 rounded font-semibold transition flex-1`}
            >
              {loading ? "Adding Dentist..." : "Add Dentist"}
            </button>
            <button
              type="reset"
              onClick={() => {
                setForm({
                  name: "",
                  photo: "",
                  qualification: "",
                  experience: "",
                  clinicName: "",
                  address: "",
                  location: "",
                });
                setErrors({});
              }}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-6 rounded font-semibold transition"
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddDentist;

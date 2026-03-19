import { useState } from "react";
import API from "../../api/axios";
import Toast from "../../components/Toast";

const BookAppointment = ({ dentist, close }) => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    date: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const validateForm = () => {
    const newErrors = {};
    const today = new Date().toISOString().split("T")[0];

    if (!form.name.trim()) {
      newErrors.name = "Patient name is required";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!form.age) {
      newErrors.age = "Age is required";
    } else if (form.age < 1 || form.age > 120) {
      newErrors.age = "Please enter a valid age";
    }

    if (!form.gender) {
      newErrors.gender = "Please select a gender";
    }

    if (!form.date) {
      newErrors.date = "Appointment date is required";
    } else if (form.date < today) {
      newErrors.date = "Date cannot be in the past";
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
      await API.post("/appointments", {
        patientName: form.name,
        age: parseInt(form.age),
        gender: form.gender,
        appointmentDate: new Date(form.date),
        dentist: dentist._id,
      });
      setToast({
        message: "Appointment booked successfully!",
        type: "success",
      });
      setTimeout(() => {
        close();
      }, 1500);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to book appointment";
      setToast({ message: errorMessage, type: "error" });
    } finally {
      setLoading(false);
    }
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
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Book with {dentist.name}</h2>
        <p className="text-sm text-gray-600">
          Clinic: {dentist.clinicName || "N/A"}
        </p>

        <div>
          <input
            type="text"
            className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
              errors.name
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
            placeholder="Patient Name"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setErrors({ ...errors, name: "" });
            }}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="number"
            className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
              errors.age
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
            placeholder="Age"
            value={form.age}
            onChange={(e) => {
              setForm({ ...form, age: e.target.value });
              setErrors({ ...errors, age: "" });
            }}
          />
          {errors.age && (
            <p className="text-red-500 text-sm mt-1">{errors.age}</p>
          )}
        </div>

        <div>
          <select
            className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
              errors.gender
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
            value={form.gender}
            onChange={(e) => {
              setForm({ ...form, gender: e.target.value });
              setErrors({ ...errors, gender: "" });
            }}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && (
            <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
          )}
        </div>

        <div>
          <input
            type="date"
            className={`border p-2 w-full rounded focus:outline-none focus:ring-2 ${
              errors.date
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
            value={form.date}
            onChange={(e) => {
              setForm({ ...form, date: e.target.value });
              setErrors({ ...errors, date: "" });
            }}
          />
          {errors.date && (
            <p className="text-red-500 text-sm mt-1">{errors.date}</p>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            disabled={loading}
            className={`${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            } text-white py-2 rounded flex-1 font-semibold transition`}
          >
            {loading ? "Booking..." : "Confirm Appointment"}
          </button>
          <button
            type="button"
            onClick={close}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded px-4 font-semibold transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );
};

export default BookAppointment;

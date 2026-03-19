import { useEffect, useState } from "react";
import API from "../../api/axios";
import Loader from "../../components/Loader";
import AddDentist from "./AddDentist";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("appointments");

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await API.get("/appointments");
        setAppointments(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch appointments");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const handleDentistAdded = async () => {
    // Optionally refresh or show success - the toast is already shown in AddDentist component
  };

  if (loading) return <Loader />;

  if (error && activeTab === "appointments")
    return <div className="p-6 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab("appointments")}
          className={`py-2 px-4 font-semibold transition ${
            activeTab === "appointments"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          View Appointments
        </button>
        <button
          onClick={() => setActiveTab("addDentist")}
          className={`py-2 px-4 font-semibold transition ${
            activeTab === "addDentist"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          Add New Dentist
        </button>
      </div>

      {/* Appointments Tab */}
      {activeTab === "appointments" && (
        <div>
          {appointments.length === 0 ? (
            <div className="bg-white p-6 rounded shadow text-gray-600">
              No appointments found.
            </div>
          ) : (
            <div className="overflow-x-auto bg-white shadow rounded">
              <table className="min-w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="text-left p-3">Patient Name</th>
                    <th className="text-left p-3">Age</th>
                    <th className="text-left p-3">Gender</th>
                    <th className="text-left p-3">Appointment Date</th>
                    <th className="text-left p-3">Dentist</th>
                    <th className="text-left p-3">Clinic</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appt) => (
                    <tr
                      key={appt._id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="p-3 font-medium">
                        {appt.patientName || appt.name || "N/A"}
                      </td>
                      <td className="p-3">{appt.age || "N/A"}</td>
                      <td className="p-3">{appt.gender || "N/A"}</td>
                      <td className="p-3">
                        {appt.appointmentDate
                          ? new Date(appt.appointmentDate).toLocaleDateString()
                          : appt.date
                            ? new Date(appt.date).toLocaleDateString()
                            : "N/A"}
                      </td>
                      <td className="p-3">{appt.dentist?.name || "N/A"}</td>
                      <td className="p-3">
                        {appt.dentist?.clinicName ||
                          appt.dentist?.clinic ||
                          "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Add Dentist Tab */}
      {activeTab === "addDentist" && (
        <AddDentist onSuccess={handleDentistAdded} />
      )}
    </div>
  );
};

export default Dashboard;

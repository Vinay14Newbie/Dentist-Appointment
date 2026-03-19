import { useEffect, useState } from "react";
import API from "../../api/axios";
import DentistCard from "../../components/DentistCard";
import Loader from "../../components/Loader";
import Modal from "../../components/Modal";
import BookAppointment from "./BookAppointment";

const Home = () => {
  const [dentists, setDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const fetchDentists = async () => {
      try {
        const { data } = await API.get("/dentists");
        setDentists(data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load dentists. Please try again later.");
        setDentists([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDentists();
  }, []);

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="p-6 flex justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );

  if (dentists.length === 0)
    return (
      <div className="p-6 text-center text-gray-600">
        <p className="text-lg">No dentists available at the moment.</p>
      </div>
    );

  return (
    <>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8">Available Dentists</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {dentists.map((d) => (
            <DentistCard key={d._id} dentist={d} onBook={setSelected} />
          ))}
        </div>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)}>
        <BookAppointment dentist={selected} close={() => setSelected(null)} />
      </Modal>
    </>
  );
};

export default Home;

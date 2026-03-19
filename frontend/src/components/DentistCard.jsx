const DentistCard = ({ dentist, onBook }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      <img
        src={
          dentist.photo || "https://via.placeholder.com/300x200?text=Dentist"
        }
        alt={dentist.name}
        className="h-40 w-full object-cover bg-gray-200"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/300x200?text=Dentist";
        }}
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{dentist.name}</h3>
        <p className="text-sm text-gray-600 italic">{dentist.qualification}</p>
        <div className="mt-2 space-y-1">
          <p className="text-sm text-gray-700">
            <strong>Experience:</strong> {dentist.experience} years
          </p>
          <p className="text-sm text-gray-700">
            <strong>Clinic:</strong> {dentist.clinicName}
          </p>
          <p className="text-sm text-gray-600">{dentist.address}</p>
          <p className="text-sm text-blue-600 font-medium">
            {dentist.location}
          </p>
        </div>
        <button
          onClick={() => onBook(dentist)}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full font-semibold transition"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DentistCard;

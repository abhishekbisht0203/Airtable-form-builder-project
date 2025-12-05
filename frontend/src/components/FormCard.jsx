export default function FormCard({ form }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transform transition duration-300">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{form.name}</h2>
      <p className="text-gray-500 mb-4">{form.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-400">{form.created_at}</span>
        <button className="bg-indigo-600 text-white px-4 py-1 rounded-lg hover:bg-indigo-500">
          Edit
        </button>
      </div>
    </div>
  );
}

export default function FieldInput({ onAdd }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8 w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Field</h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Field Name"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option>Text</option>
          <option>Number</option>
          <option>Email</option>
          <option>Date</option>
        </select>
        <button
          onClick={onAdd}
          className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 font-semibold"
        >
          Add Field
        </button>
      </div>
    </div>
  );
}

export default function Header({ onAddForm }) {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center mb-6 bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 p-6 rounded-2xl text-white shadow-xl">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide">Airtable Form Builder</h1>
      <button
        onClick={onAddForm}
        className="mt-4 md:mt-0 bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg shadow hover:shadow-lg hover:bg-gray-100"
      >
        + New Form
      </button>
    </header>
  );
}

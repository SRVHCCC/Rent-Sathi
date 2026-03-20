export default function Header() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">RentSathi</h1>
      <div className="space-x-4">
        <button className="text-gray-700 hover:text-blue-600">Home</button>
        <button className="text-gray-700 hover:text-blue-600">Rooms</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Login
        </button>
      </div>
    </nav>
  );
}
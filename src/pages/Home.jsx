export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <div className="text-center py-16 px-4">
        <h2 className="text-4xl font-bold mb-4">
          Find Your Perfect Room 🏠
        </h2>
        <p className="text-gray-600 mb-6">
          Search rooms, hostels & flats easily with RentSathi
        </p>

        {/* Search Bar */}
        <div className="flex justify-center">
          <div className="flex bg-white shadow-lg rounded-xl overflow-hidden w-full max-w-xl">
            <input
              type="text"
              placeholder="Search by city, area..."
              className="flex-1 px-4 py-3 outline-none"
            />
            <button className="bg-blue-600 text-white px-5">
              🔍 Search
            </button>
          </div>
        </div>
      </div>

      {/* Featured Rooms */}
      <div className="px-6 py-10">
        <h3 className="text-2xl font-semibold mb-6">Featured Rooms</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((room) => (
            <div
              key={room}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={`https://source.unsplash.com/400x30${room}/?room`}
                alt="room"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="text-lg font-semibold">Premium Room</h4>
                <p className="text-gray-500 text-sm">Bhopal, MP</p>
                <p className="text-blue-600 font-bold mt-2">₹6,000/month</p>
                <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
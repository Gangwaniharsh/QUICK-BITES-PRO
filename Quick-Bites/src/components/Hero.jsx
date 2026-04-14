export function Hero() {
  return (
    <div className="bg-linear-to-r from-violet-700 to-purple-600  w-full h-screen">
      <div className="flex flex-col gap-4 items-center justify-center h-full   text-white max-w-6xl mx-auto">
        <h1 className="text-4xl  sm:text-5xl font-bold">
          ORDER YOUR FOOD ONLINE
        </h1>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
          <input
            type="text"
            placeholder="Search for your favourite food"
            className="focus:outline-none bg-white text-gray-900 placeholder-gray-400 rounded-lg px-4 py-2 focus:ring-2 focus:ring-violet-400 w-full sm:w-64"
          />

          <input
            type="text"
            placeholder="Search Restaurants near you"
            className="focus:outline-none  bg-white text-gray-900 placeholder-gray-400 rounded-lg px-4 py-2 focus:ring-2 focus:ring-violet-400 w-full sm:w-64 whitespace-nowrap"
          />
        </div>
      </div>
    </div>
  );
}

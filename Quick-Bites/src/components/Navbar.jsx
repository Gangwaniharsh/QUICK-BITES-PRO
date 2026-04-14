import { useState } from "react";
import { Locate, Search, ShoppingCart, Loader } from "lucide-react";

function geolocateUser() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

export function Navbar({ location, setLocation, loading, setLoading }) {
 
  async function geoLocation() {
    setLoading(true);
    try {
      const pos = await geolocateUser();
      console.log(pos);
      const { latitude: lat, longitude: lng } = pos.coords;

      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
      );

      const data = await response.json();

      console.log(data);
      setLocation(`${data.city}, ${data.countryName}`);
    } catch (err) {
      console.error(err);
      setLocation("Please allow location access");
    } finally {
      setLoading(false);
    }
  }

  return (
    <nav className="border-2 sticky top-0 z-50 p-1.5 sm:p-2 mt-2 rounded-lg bg-indigo-100 shadow-lg shadow-violet-200">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1.5 sm:gap-2">
        {/* Logo */}
        <div className="font-black text-xs sm:text-sm md:text-lg flex-shrink-0">
          <h1 className="text-violet-400">QUICKBITES</h1>
        </div>

        {/* Location Bar */}
        <div className="border rounded-lg p-1 flex gap-1 sm:gap-2 flex-1 sm:flex-none sm:min-w-[200px] md:min-w-[280px]">
          {/* <Locate size={14} className="sm:size-5 shrink-0 text-violet-500" /> */}
          <input
            type="text"
            placeholder="Location"
            value={location}
            // onChange={(e) => setlocation(e.target.value)}
            className="focus:outline-none text-xs sm:text-sm flex-1 bg-transparent caret-transparent text-center"
          />
          <button
            onClick={geoLocation}
            disabled={loading}
            className="shrink-0 hover:bg-violet-200 rounded p-0.5 transition-colors"
          >
            {loading ? (
              <Loader
                size={12}
                className="sm:size-4 text-violet-500 animate-spin"
              />
            ) : (
              <Locate size={12} className="sm:size-4 text-violet-500" />
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-row gap-1 sm:gap-2 md:gap-4 items-center flex-wrap">
          <button className="p-1 sm:p-1.5 hover:bg-violet-200 rounded transition-colors shrink-0">
            <Search size={16} className="sm:size-[18px]" />
          </button>

          <button className="flex relative p-1 sm:p-1.5 hover:bg-violet-200 rounded transition-colors shrink-0">
            <ShoppingCart size={16} className="sm:size-[18px]" />
            <span className="flex items-center justify-center absolute -right-1 -top-1 z-50 text-xs font-bold text-violet-500 bg-violet-300 rounded-full w-4 h-4 sm:w-5 sm:h-5">
              0
            </span>
          </button>

          <button className="border rounded-md p-1 sm:p-1.5 text-xs sm:text-sm hover:bg-violet-100 transition-colors shrink-0 font-medium">
            SignUp
          </button>

          <button className="border rounded-md p-1 sm:p-1.5 bg-violet-400 text-xs sm:text-sm hover:bg-violet-500 transition-colors shrink-0 font-medium">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

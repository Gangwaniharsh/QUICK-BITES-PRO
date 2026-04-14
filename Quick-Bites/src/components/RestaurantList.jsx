import { useState, useEffect } from "react";
function geoLocate() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}
export function RestaurantList({ location, loading }) {
  const [restaurants, restaurantlist] = useState([]);
  const [error, setError] = useState("");

  // used when data is fetched from api and location is updated in navbar then only restaurant list will be fetched and rendered
  useEffect(() => {
    if (location && !location.includes("Please allow location access")) {
      fetchRestaurants();
    }
  }, [location]);

  async function fetchRestaurants() {
    try {
      const pos = await geoLocate();
      const { latitude: lat, longitude: lng } = pos.coords;

      const response = await fetch(
        `https://api.geoapify.com/v2/places?categories=catering.restaurant&filter=circle:${lng},${lat},1500&limit=10&apiKey=dbd9c889b74347d5854e83f6867f968d`,
      );

      const data = await response.json();

      // console.log(data);
      console.log(data.features);
      restaurantlist(data.features);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to fetch restaurants. Please allow location access and try again.",
      );
    }
  }

  return (
    <div>
      <h2 className="text-center font-black text-2xl font-mono">Restaurants</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {restaurants.map((res) => (
          <div className="border rounded-lg p-4 shadow-md">
            <h3 className="text-lg font-bold">{res.properties.name}</h3>
            <p className="text-sm font-medium">
              {res.properties.address_line2}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

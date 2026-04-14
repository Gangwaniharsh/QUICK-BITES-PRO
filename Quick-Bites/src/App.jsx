import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Menu } from "./components/Filters";
import { RestaurantList } from "./components/RestaurantList";

// we make App component as parent component and pass the state and setState as props to child components so that we can manage the state in one place and avoid prop drilling
export function App() {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <div>
      {/* props passing */}
      <Navbar
        location={location}
        setLocation={setLocation}
        loading={loading}
        setLoading={setLoading}
      />
      <Hero />
      <Menu />

      <RestaurantList location={location} loading={loading} />
    </div>
  );
}

import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import AllHotels from "./AllHotels";
import HotelByName from "./HotelByName";
import AddHotelForm from "./AddHotelForm";
// import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <AddHotelForm />
      <AllHotels />
      <HotelByName name="Sunset Resort" />
    </>
  );
}

export default App;

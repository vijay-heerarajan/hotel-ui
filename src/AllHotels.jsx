import { useState } from "react";
import useFetch from "./useFetch";

const AllHotels = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const { data, loading, error } = useFetch(
    "https://hotel-apis.vercel.app/hotels"
  );

  console.log(data);

  const handleDelete = async (hotelId) => {
    try {
      const response = await fetch(
        `https://hotel-apis.vercel.app/hotels/${hotelId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw "Failed to delete movie.";
      }

      const data = await response.json();
      if (data) {
        setSuccessMessage("Hotel deleted successfully");
        // window.location.reload();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>All Hotels</h2>
      <ul>
        {data?.map((hotel) => (
          <li key={hotel._id}>
            {hotel.name}{" "}
            <button onClick={() => handleDelete(hotel._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default AllHotels;

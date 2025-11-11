import { useState } from "react";

const AddHotelForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: "",
    isParkingAvailable: "",
    isWifiAvailable: "",
    isPoolAvailable: "",
    isSpaAvailable: "",
    isRestaurantAvailable: "",
    photos: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]:
        name === "releaseYear" || name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleSelect = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleCheckChange = (event) => {
    const { name, checked } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: checked }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log(formData);

    try {
      const response = await fetch("https://hotel-apis.vercel.app/hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw "Failed to add movie.";
      }
      const data = await response.json();

      console.log("Book added Successfully", data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h2>Add New Hotel</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <br />
        <input type="text" name="name" onChange={handleChange} /> <br /> <br />
        <label htmlFor="">Category: </label>
        <select name="category" id="" onChange={handleSelect}>
          <option value="Luxury">Luxury</option>
          <option value="Budget">Budget</option>
        </select>
        <br />
        <br />
        <label htmlFor="">Location: </label>
        <br />
        <input
          type="text"
          name="location"
          onChange={handleChange}
        /> <br /> <br />
        <label htmlFor="">Rating: </label>
        <br />
        <input type="text" name="rating" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">Website: </label>
        <br />
        <input type="text" name="website" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">Phone Number:</label>
        <br />
        <input type="text" name="phoneNumber" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">CheckIn Time: </label>
        <br />
        <input type="text" name="checkInTime" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">CheckOut Time: </label>
        <br />
        <input type="text" name="checkOutTime" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">amenities: </label>
        <br />
        <input type="text" name="amenities" onChange={handleChange} /> <br />
        <br />
        <label htmlFor="">Price Range: </label>
        <select name="priceRange" id="" onChange={handleSelect}>
          <option value="1000-3000">1000-3000</option>
          <option value="15000-48000">15000-48000</option>
        </select>
        <br />
        <br />
        <label htmlFor="">reservationsNeeded: </label>
        <input
          type="checkbox"
          name="reservationsNeeded"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="reservationsNeeded"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Parking Available: </label>
        <input
          type="checkbox"
          name="isParkingAvailable"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="isParkingAvailable"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Wifi Available: </label>
        <input
          type="checkbox"
          name="isWifiAvailable"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="isWifiAvailable"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Pool Available: </label>
        <input
          type="checkbox"
          name="isPoolAvailable"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="isPoolAvailable"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Spa Available: </label>
        <input
          type="checkbox"
          name="isSpaAvailable"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="isSpaAvailable"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Restaurant Available: </label>
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          id=""
          value="true"
          onChange={handleCheckChange}
        />
        Yes
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          id=""
          value="false"
          onChange={handleCheckChange}
        />{" "}
        No <br />
        <br />
        <label htmlFor="">Photos:</label> <br />
        <input type="text" name="photos" onChange={handleChange} /> <br />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};
export default AddHotelForm;

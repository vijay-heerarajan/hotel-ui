import useFetch from "./useFetch";

const HotelByName = ({ name }) => {
  const { data, loading, error } = useFetch(
    `https://hotel-apis.vercel.app/hotels/${name}`
  );

  return data ? (
    <div>
      <h2>{data[0].name}</h2>
      <p>Location: {data[0].location}</p>
      <p>Rating: {data[0].rating}</p>
      <p>Price Range: {data[0].priceRange}</p>
    </div>
  ) : (
    loading && <p>Loading ...</p>
  );
};

export default HotelByName;

import { useState } from "react";
import { getWeather } from "../api/getWeather";
import WeatherCard from "./WeatherCard";
const SearchBar = () => {
  const [weather, setWeather] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const handleSubmit = async () => {
    try {
      setError("");
      const result = await getWeather(weather);
      setData(result);
      console.log(result); 
    } catch (err) {
      setError("City not found. Try again.");
    }
  };
  return (
    <div className="input-group input-group-sm mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Enter city"
        value={weather}
        onChange={(e) => setWeather(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleSubmit}>
        Submit
      </button>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <WeatherCard result={data}></WeatherCard>
    </div>
  );
};
export default SearchBar;

interface WeatherProps {
  result: any;
} 
const WeatherCard: React.FC<WeatherProps> = ({ result }) => {
  if (!result) return null;
  return (
    <div className="mt-4 p-4 rounded-3 shadow-sm text-center" style={{ margin: 'auto',borderRadius:'8px',background:'rgba(135,206,235, 0.3)',height:'90vh'}}>
      <h1 className="display-1">Weather in {result.name}, {result.sys.country}</h1>
      <img
        src={`http://openweathermap.org/img/wn/${result.weather[0].icon}@2x.png`}
        alt="Weather Icon"
        style={{ width: '80px' }}
      />
      <p><strong>Temperature🌡️:</strong> {result.main.temp} °C</p>
      <p><strong>Feels Like♨️:</strong> {result.main.feels_like} °C</p>
      <p><strong>Condition🔥:</strong> {result.weather[0].description}</p>
      <p><strong>Humidity💧:</strong> {result.main.humidity}%</p>
      <p><strong>Wind Speed🍃:</strong> {result.wind.speed} m/s</p>
    </div>
  );
};
export default WeatherCard;

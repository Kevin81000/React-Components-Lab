import './WeatherForecast.css';

function WeatherForecast({ day, imageSrc, imageAlt, conditions, time }) {
  return (
    <div className="weather">
      <h2>{day}</h2>
      <img src={imageSrc} alt={imageAlt} />
      <p><span>conditions: </span>{conditions}</p>
      <p><span>time: </span>{time}</p>
    </div>
  );
}

export default WeatherForecast;
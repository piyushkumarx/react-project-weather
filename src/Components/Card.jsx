import React from "react";
import "./Card.css";
import SmallCard from "./Sub-Card";
import { useContext } from "react";
import WeatherContext from "./Context";

export default function Card() {

  const{weather , time}=useContext(WeatherContext)
 
  return (
    <div className="card">
      <div><h1 className="place">{weather.name}</h1>
      <p className="time">Updated: {time}</p></div>
      <div className="celcius-box"><p className="celcius">{weather?.main?.temp}°C</p></div>
      <div className="smallcard">
        <SmallCard subIcon="faCloud" placeholder="Condition" condition={weather?.weather?.[0]?.description}/>
        <SmallCard subIcon="faWind" placeholder="Wind" condition={`${weather?.wind?.speed} km/h`}/>
        <SmallCard subIcon="faDroplet" placeholder="Humidity" condition={`${weather?.main?.humidity}%`}/>
      </div>
    </div>
  );
}

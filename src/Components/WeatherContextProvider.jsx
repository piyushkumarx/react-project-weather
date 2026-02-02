import React, { Children, useEffect, useState } from "react";
import { useContext } from "react";
import WeatherContext from "./Context";


const WeatherProvider = ({ children }) => {
  const [input, setInput] = useState("");

  const [place, setPlace] = useState("delhi");

  const [weather, setWeather] = useState({});

  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const[card , setCard]=useState(false)

  const ApiKey = "1d1e2d15e544a439c55d4a08f9d2be6f";
  const API = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(place)}&appid=${ApiKey}&units=metric`;

 const data = async () => {
  try {
    const response = await fetch(API);

    if (!response.ok) {
      setCard(true);
      setWeather({});
      throw new Error(`Error ${response.status}`);
    }

    const finalData = await response.json();
    setWeather(finalData);
    setCard(false);
    setTime(new Date().toLocaleTimeString());

  } catch (error) {
    console.error(error.message);
    setCard(true);
  }
};



  useEffect(() => {
    data(); 

    const interval = setInterval(() => {
      data();
    }, 60000);

    return () => clearInterval(interval);
  }, [place]);

  return (
    <WeatherContext.Provider
      value={{ input, setInput, place, setPlace, data, weather, time , card , setCard }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherProvider;

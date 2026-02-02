import { useState , useContext } from "react";
import "./App.css";
import SearchBar from "./Components/SearchBar.jsx";
import Card from "./Components/Card.jsx";
// import SmallCard from "./Components/Sub-Card.jsx";
import ErrorCard from "./Components/ErrorCard.jsx";
import WeatherContext from "./Components/Context.js";

function App() {

  const{ card } = useContext(WeatherContext)


  return (
    <div className="full-box">
      <h1>Weather Dashboard</h1>
      <p className="tag-bio">Real-time weather information</p>
      <SearchBar/>
      {card ? <ErrorCard /> : <Card />}
      {!card ? <p className="refresh-quote">(auto refresh in 60 seconds)</p> : null}
    </div>
  );
}

export default App;

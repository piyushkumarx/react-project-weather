import React from "react";
import "./SearchBar.css";
import { useContext } from "react";
import WeatherContext from "./Context";


function SearchBar() {

  const{input , setInput ,setPlace , data }=useContext(WeatherContext)

  return (
    <div className="search-bar-full">
      <div className="icon-box-search">
        <i class="fa-solid fa-magnifying-glass search-icon fa-lg" style={{color: "#080808"}}></i>
        <input
          className="search-bar"
          type="text"
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          placeholder="Enter a city name..."
        />
      </div>

      <div className="get-button" onClick={()=>{setPlace(input); setInput("")}}>
        <button id="get">Get Weather</button>
      </div>
    </div>
  );
}

export default SearchBar;

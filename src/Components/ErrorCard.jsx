import React from "react";
import "./ErrorCard.css";
import { useContext } from "react";
import WeatherContext from "./Context";


export default function ErrorCard(){

    const{  setCard , setPlace} = useContext(WeatherContext)

    return(
        <div className="error-card">
            <div className="icon-box"><i class="fa-solid fa-triangle-exclamation " style={{color: "#ff0000"}}></i></div>
            <h2>Could not find weather data</h2>
            <p>City not found</p>
            <button id="back-to-home" onClick={()=>{setCard(false); setPlace("Delhi")}}>Back to Home</button>

        </div>
    )
}
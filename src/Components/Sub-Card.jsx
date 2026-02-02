import React from "react";
import "./Sub-Card.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloud, faWind, faDroplet } from "@fortawesome/free-solid-svg-icons";



export default function SmallCard(props) {
  return (
    <div className="Sub-Card">
      {props.subIcon == "faCloud" && <FontAwesomeIcon icon={faCloud} size="lg" />}
      {props.subIcon == "faWind" && <FontAwesomeIcon icon={faWind} size="lg" />}
      {props.subIcon == "faDroplet" && <FontAwesomeIcon icon={faDroplet} size="lg" />}
      <p className="condition">{props.condition}</p>
      <h4>{props.placeholder}</h4>
    </div>
  );
}

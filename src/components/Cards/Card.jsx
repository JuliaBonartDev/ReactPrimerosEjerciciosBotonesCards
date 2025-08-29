import React from "react"
import "./Card.css"

function Card({ color, img, text, p1, p2, p3, p4 }) {

  const handleClick = () => {
    alert(`You have clicked on the card: ${text}`);
  };

  return (
    <div className="card" style={{ backgroundColor: color }}>
      <img 
        src={img}
        alt="Imagen de Yulia" 
        className="card-image"
      />
      <h2 className="card-title">{text}</h2>
      <div className="card-description">
        <h2 className="h2">Hobby</h2>
        <p className="p">{p1}</p>
        <h2 className="h2">Favorite book</h2>
        <p className="p">{p2}</p>
        <h2 className="h2">Favorite color</h2>
        <p className="p">{p3}</p> 
        <h2 className="h2">Weather</h2>
        <p className="p">{p4}</p>
      </div>
      <button onClick={handleClick}>Click here</button>
    </div>
  );
}

export default Card;
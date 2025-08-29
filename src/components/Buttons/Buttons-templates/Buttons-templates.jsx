import React from "react"
import "./Buttons-templates.css"

const ButtonsTemplates = ({ text = "Haz clic aqui", onClick, color = "lightyellow" }) => {
    return <button className="buttons"  onClick={onClick} style={{ backgroundColor: color }}>{text}</button>;
};
export default ButtonsTemplates;
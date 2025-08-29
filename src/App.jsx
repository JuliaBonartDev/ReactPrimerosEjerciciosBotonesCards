import './App.css';
import ButtonsTemplates from "./components/Buttons/Buttons-templates/Buttons-templates";
import Card from "./components/Cards/Card";

import img1 from "./assets/images/img1.jpg"
import img2 from "./assets/images/img2.png"
import img3 from "./assets/images/img3.png"
import img4 from "./assets/images/img4.jpg"

function App() {

  const handleClick = () => {
    console.log("¡Hola! Hiciste clic en el botón 🚀");
  };
  const handleClick1 = () => {
    console.log("¡Hola! Aqui tienes la almohada😴");
  };
  const handleClick2 = () => {
    console.log("¡Hola! Aqui tienes un somnífero💊");
  };

  return (
    <section>
      <div>
      <h1>Ejercicios de React con Botoncitos</h1>
      <ButtonsTemplates onClick={handleClick} />
      <ButtonsTemplates text='Haz clic si quieres descansar' onClick={handleClick1} color='lightgreen'/>
      <ButtonsTemplates text='Haz clic si no puedes descansar' onClick={handleClick2} color='lightcoral'/>
      </div>

      <h1>Cards</h1>
      <div className='cards-container'>
      
      <Card img={img1} text="Yulia Kil" p1="Singing🎤" p2="Bible📖" p3="Blue🩵" p4="Rain🌧️"/>
      <Card color="#c9b3a1" img={img2} text="Ivan Calero" p1="Trekking🌄" p2="Iliada de Homero📖" p3="Blue💙" p4="Autumn🍂"/>
      <Card color="#e0afaf" img={img3} text="Sergio Mateo" p1="Going out with my family👨‍👩‍👧‍👦" p2="El Principito📖" p3="Pink🩷" p4="Spring🌹"/>
      <Card color="#a5cfb3" img={img4} text="Roxi" p1="Ride a bike" p2="Children of the Matrix📖" p3="Black🖤" p4="Autumn🍂"/>
      </div>
    </section>
  );
}

export default App;

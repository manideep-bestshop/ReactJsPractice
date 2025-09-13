
import './App.css';
import { Member } from './Member';
import AboutUs from './AboutUs';

function App() {

  const appStyle={background:"red",textAlign:"center"};
  return (
    <div>
     <h1 style={appStyle}>Dot Craft Innovations</h1>
     
      <AboutUs/>
      <div className="members-container">
         <Member Name="VGSE" City="Karimnagar"/>
         <Member Name="Vagdevi" City="Warangal"/>
         <Member Name="VITS" City="Karimnagar"/>
         <Member Name="CBIT" City="Hyderabad"/>
      </div>
    </div>
  );
}

export default App;

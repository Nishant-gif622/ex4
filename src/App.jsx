import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [ID, setID] = useState("");
  const inputRef1 = useRef();
  const inputRef2 = useRef();
  function showUncontrolledValue() {
    alert("Uncontrolled Value: " + inputRef1.current.value + " " + inputRef2.current.value);
  }
  return (
    <div className="container">
      <div className="card">
        <div className="info">
          <h3>Nishant Kumar</h3>
          <p>2500031167</p>
        </div>
        <h2 className="title">Profile Dashboard</h2>

        <input type="text" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Name"/>
        <input type="text" className="input" value={ID} onChange={(e) => setID(e.target.value)} placeholder="Enter ID"/>
        <input type="text" className="input" value={gender} onChange={(e) => setGender(e.target.value)} placeholder="Enter Gender"/>
        <p className="text">Name: {name}</p>
        <p className="text">ID: {ID}</p>
        <p className="text">Gender: {gender}</p>
        <input type="text" className="input" ref={inputRef1} placeholder="Enter Age"/>
        <input type="text" className="input" ref={inputRef2} placeholder="Enter Hobbies"/>
        <button className="button"onClick={showUncontrolledValue}>Show Uncontrolled Value</button>
      </div>
    </div>
  );
}
export default App;
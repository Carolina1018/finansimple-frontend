import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [saldo, setSaldo] = useState("");

  useEffect(() => {
    setSaldo("Saldo disponible: $500.000");
  }, []);

  return (
    <div>
      <h1>FinanSimple</h1>
      <h2>Gestión de Finanzas Personales</h2>
      <p>{saldo}</p>
    </div>
  );
}

export default App;
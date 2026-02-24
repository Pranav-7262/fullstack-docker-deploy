import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setmessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/message")
      .then((res) => res.json())
      .then((data) => setmessage(data.message))
      .catch((err) => {
        console.error("Error is :", err);
      });
  }, []);
  return (
    <>
      <h1>Vite + React</h1>

      <p>Data {message}</p>
    </>
  );
}

export default App;

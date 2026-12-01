import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Monster from "./Pages/Monster";
import "./index.css";
import Home from "./Pages/Home";
import { useEffect, useState } from "react";
import axios from "axios";

// mhw api: https://mhw-db.com/monsters

function App() {
  const [monsters, setMonsters] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchMonsters() {
    const { data } = await axios.get("https://mhw-db.com/monsters");
    setMonsters(data);
  }

  useEffect(() => {
    fetchMonsters();
    setTimeout(() => {
      setLoading(false)
    }, 500)
  }, []);

  function capitalizeWords(text = "") {
    return text
      .toLowerCase()
      .replace(/(^|\s)\S/g, (letter) => letter.toUpperCase());
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path={"/"}
            element={
              <Home
                monsters={monsters}
                loading={loading}
                capitalizeWords={capitalizeWords}
              />
            }
          ></Route>
          <Route
            path={":id"}
            element={
              <Monster
                monsters={monsters}
                loading={loading}
                capitalizeWords={capitalizeWords}
              />
            }
          ></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;

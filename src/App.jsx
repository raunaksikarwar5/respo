 import { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import "./App.css";
import Dashboard from "./Dashboard";
function App() {

  const [user, setUser] =
    useState(null);

    return (
    <>
      {user ? (
        <Dashboard user={user} setUser={setUser} />
      ) : (
        <Login setUser={setUser} />
      )}
    </>
  );
}

export default App;
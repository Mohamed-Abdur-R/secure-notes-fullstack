import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Notes from "./components/Notes";
import { setToken, clearToken } from "./services/api";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true); // to prevent flash of login screen

  useEffect(() => {
    const token = localStorage.getItem("jwt");

    if (token) {
      try {
        setToken(token); // set token for axios
        setLoggedIn(true);
      } catch (err) {
        console.error("Invalid token:", err);
        clearToken();
        localStorage.removeItem("jwt");
        setLoggedIn(false);
      }
    }

    setCheckingAuth(false); // done checking
  }, []);

  const handleLogout = () => {
    clearToken();
    localStorage.removeItem("jwt");
    setLoggedIn(false);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Checking authentication...</p>
      </div>
    );
  }

  return (
    <div>
      {loggedIn ? (
        <Notes onLogout={handleLogout} />
      ) : (
        <Login onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;

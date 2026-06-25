import { useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>
      <h1>GitHub Profile Finder</h1>
      <SearchBar username={username} setUsername={setUsername} onSearch={fetchUser} />
      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}
      {userData && <UserCard user={userData} />}
    </div>
  );

  async function fetchUser() {
    if (!username.trim()) return;
    setLoading(true);
    setError("");
    setUserData(null);
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
}

export default App;
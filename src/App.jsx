// src/App.jsx
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import LapSelectionPage from "./pages/LapSelectionPage";
import PathControlPage from "./pages/PathControlPage";
import RacePage from "./pages/RacePage";
import PlayerProfilePage from "./pages/PlayerProfilePage";
import RecentMatchesPage from "./pages/RecentMatchesPage";
import Layout from "./components/Layout";
import LeaderboardPage from "./pages/LeaderboardPage";
import HomePage from "./pages/HomePage";

function App() {
  const [loggedInUsers, setLoggedInUsers] = useState([]); // store 2 users

  const handleLogin = (user) => {
    setLoggedInUsers((prev) => {
      // prevent duplicate login
      if (prev.find((u) => u.id === user.id)) return prev;
      return [...prev, user];
    });
  };

  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/login"
            element={
              <LoginPage onLogin={handleLogin} loggedInUsers={loggedInUsers} />
            }
          />
          <Route
            path="/lap-selection"
            element={<LapSelectionPage users={loggedInUsers} />}
          />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/path-control" element={<PathControlPage />} />
          <Route path="/race" element={<RacePage />} />
          <Route path="/players" element={<PlayerProfilePage />} />
          <Route path="/recent-matches" element={<RecentMatchesPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import { useState, useEffect } from "react";
import LandingScreen from "./LandingScreen";

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return showLanding ? (
    <LandingScreen
      onComplete={() => setShowLanding(false)}
      darkMode={darkMode}
      onThemeChange={setDarkMode}
    />
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <p className="text-lg">Demo view — landing flow completed.</p>
    </div>
  );
}

export default App;

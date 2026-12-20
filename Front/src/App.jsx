import { useState } from "react";
import Login from "./Login.jsx";
import Signup from "./index.jsx"; 

export default function App() {
  const [showLogin, setShowLogin] = useState(false);

  // Agar showLogin true hai, toh Login page dikhao
  if (showLogin) {
    return <Login />;
  }

  // Warna Signup (Main) page dikhao
  return <Signup onSignupSuccess={() => setShowLogin(true)} />;
}

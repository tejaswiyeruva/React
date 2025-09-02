import { useState } from "react";
import './App.css'

function Greeting() {
const [isLoggedIn, setIsLoggedIn] = useState(false); 
const toggleLogin = () => {
  setIsLoggedIn(!isLoggedIn);
}
  return (
    <div className="greeting">
      {isLoggedIn ? (
        <h2> Hello, Good Afternoon, You're logged In </h2>
      ) : (
        <h3> Please LogIn to see the message </h3>
      )}

       <button className={`toggle-btn ${isLoggedIn ? "logout" : "login" }`} onClick={toggleLogin}>
        {isLoggedIn ? "Logout" : "LogIn"}
      </button>
    </div>
  );
}
export default Greeting;
 
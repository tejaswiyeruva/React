import { useState } from 'react';
import './App.css'
import Welcome from './welcome'
import Greeting from './Grettings';
import withThemeSwitch from './withThemeSwitch';
import ItemList from './Itemlist';
import Parent from './parent';
import Hello from "./Hello";
import Message from "./Message";
import withLogger from "./withLogger";
import Timer from './Timer';
import ThemeProvider from './ThemeProvider';
import ThemeButton from './ThemeButton';
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import User from './User';
// import PropTypes from "prop-types";

function App() {
  const hobbies = ["Angular", "Badminton", "Travelling"];
  const address = { city: "Hydrebad", country: "India" };
  const [count,setCount]=useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // hook to handle state in fun component
const ThemedHello = withLogger(Hello);
const ThemedMessage = withThemeSwitch(Message);
  return (
   
    <>
    <div>
      <Router>
        <nav>
         
          {/* <Link to="/contact">Contact</Link> |{" "} */}
          <Link to="/user/101">User 101</Link> |{" "}
          <Link to="/user/102">User 102</Link>
        </nav>
        <Routes>
         
          {/* <Route path="/contact" element={<Contact />} /> */}
          <Route path="/user/:id" element={<User />} />
        </Routes>
      </Router>
</div>
    <div>
      <Timer/>
      <ThemeProvider>
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <h1>Context and Hooks Example</h1>
          <ThemeButton />
        </div>
      </ThemeProvider>
      <ThemedHello name="Tejaswi" />
      <ThemedMessage/>
    </div>
    <div>
      
       <h1 >Vite React Application</h1>
       <Parent/>
      <Welcome
        name="Tejaswi"
        age={22}
        hobbies={hobbies}
        address={address}
        isStudent={false}
        sayHello={() => alert("Hello Buddy from props")}
      />
</div>
<div className='count'>
     <button onClick={()=>setCount(count+1)}>+</button>
     Count {count}
     <button onClick={()=>setCount(count-1)}>-</button>
     <button onClick={()=>setCount(0)}>Reset</button>

</div>
     <Greeting isLoggedIn={isLoggedIn}/> 
    
    </>
  );
}
// Welcome.propTypes = {
//   name: PropTypes.string.isRequired,
//   age: PropTypes.number.isRequired,
//   hobbies: PropTypes.arrayOf(PropTypes.string).isRequired,
//   address: PropTypes.shape({
//     city: PropTypes.string.isRequired,
//     country: PropTypes.string.isRequired,
//   }).isRequired,
//   isStudent: PropTypes.bool.isRequired,
//   sayHello: PropTypes.func.isRequired,
// };

export default App

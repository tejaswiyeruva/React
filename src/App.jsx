import { useState } from 'react';
import './App.css'
import Welcome from './welcome'
import Greeting from './Grettings';
import ItemList from './Itemlist';
// import PropTypes from "prop-types";

function App() {
  const hobbies = ["Angular", "Badminton", "Travelling"];
  const address = { city: "Hydrebad", country: "India" };
  const [count,setCount]=useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // hook to handle state in fun component

  return (
   
    <>
    <div>
       <h1 >Vite React Application</h1>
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

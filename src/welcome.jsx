function Welcome(props){
  console.log("Welcome component");
  return(<div>
   <h2>Welcome, {props.name} </h2>
    <h3>Age: {props.age} </h3>
    <h2>Hobbies: </h2>
    <p>{props.hobbies.join(",")} </p>
    <h2>Address:</h2>
    <p>{props.address.city} : {props.address.country} </p>
    <h3>isStudent: {props.isStudent ? "Yes" : "No"}</h3> <br></br>
    <button onClick={props.sayHello}> Say Hello </button>
  </div>);
}

export default Welcome;
import React, { useState } from "react";
import Child from "./Child";
import ControlledInput from "./ControlledInput";

export default function Parent() {
  const [name, setName] = useState("Ashish");
  const [messages, setMessages] = useState([]);

  //change name
  const handleNameChange = (newName) => {
    setName(newName);
    console.log("name changed to:", newName);
  };
  //add message, delete message
  const handleAddMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);
    console.log("MESSAGES", messages);
  };

  const handleDeleteMessage = (index) => {
    setMessages((prev) => prev.filter((_, i) => i !== index));
    //console.log("after delete MESSAGES", messages);
  };

  return (
    <div>
      <h2>This is Parent Component</h2>
      <Child
        name={name}
        onNameChange={handleNameChange}
        onAddMessage={handleAddMessage}
      />
      <ControlledInput onSubmit={handleAddMessage} />
      <h3>Messages</h3>
      <ul>
        {messages.map((m, i) => (
          <li key={i}>
            {m} <button onClick={() => handleDeleteMessage(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/////////
 
 
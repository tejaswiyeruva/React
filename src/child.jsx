 
export default function Child({  name, onNameChange, onAddMessage }) {
const handleClickChangeName =() => {
    onNameChange("Khyati");
}
 
const handleAdd = () => {
    onAddMessage(`Message from ${name}`);
}
 
const handleClickWithEvent = (e) => {
    console.log("Child button clicked, event type", e.type, "target:", e.target);
 onAddMessage("Added from child with event");
}
 
    return(<div>
        <h2>This is Child Component</h2>
        <p>Child sees name : <strong>{name}</strong></p>
        <button onClick={handleClickChangeName}> Change Name </button>
        <button onClick={() => onNameChange("Tejaswi")}> Change Name To Tejaswi </button>
        <button onClick={handleAdd}> Add Message </button>
        <button onClick={handleClickWithEvent}>Add with Event</button>
    </div>)
}

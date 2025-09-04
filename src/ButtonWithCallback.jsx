function ButtonWithCallback({onClick, children}){
 console.log("Button With Callback rendered");
 return(
    <div>
        <button onClick={onClick}>{children}</button>
    </div>
 )
}
export default ButtonWithCallback;
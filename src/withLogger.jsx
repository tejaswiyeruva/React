import React from "react";

function withLogger(WrappedComponent) {
    return function WithLogger(props) {
        console.log("Rendering with Component props:", props);
        return <WrappedComponent {...props} />; 
    }
}

export default withLogger;


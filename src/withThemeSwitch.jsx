// import React, { useState } from "react";

// function withThemeSwitch(WrappedComponent) {
//   function WithThemeSwitch(props) {
//     const [theme, setTheme] = useState("light");
//     const toggleTheme = () => {
//       setTheme((prev) => (prev === "light" ? "dark" : "light"));
//     };
//     const themeStyles =
//       theme === "light"
//         ? {
//             backgroundColor: "#fff",
//             color: "#000",
//           }
//         : {
//             backgroundColor: "#333",
//             color: "#fff",
//           };
//     return (
//       <div style={themeStyles}>
//         <button onClick={toggleTheme}>Switch To {theme === "light" ? "dark" : "light"}</button>
//         <WrappedComponent {...props} theme={theme} />
//       </div>
//     );
//   }
//   WithThemeSwitch.displayName = `WithThemeSwitch(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
//   return WithThemeSwitch;
// }

// export default withThemeSwitch;



import React, { useState, useEffect } from "react";

function withThemeSwitch(WrappedComponent) {
  function WithThemeSwitch(props) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
      setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    // Apply theme to the entire page (body)
    useEffect(() => {
      if (theme === "light") {
        document.body.style.backgroundColor = "#fff";
        document.body.style.color = "#000";
      } else {
        document.body.style.backgroundColor = "#333";
        document.body.style.color = "#fff";
      }
    }, [theme]);

    return (
      <div>
        <button onClick={toggleTheme}>
          Switch To {theme === "light" ? "dark" : "light"}
        </button>
        <WrappedComponent {...props} theme={theme} />
      </div>
    );
  }

  WithThemeSwitch.displayName = `WithThemeSwitch(${
    WrappedComponent.displayName || WrappedComponent.name || "Component"
  })`;

  return WithThemeSwitch;
}

export default withThemeSwitch;

import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

const LightDark = () => {

    const [theme, setTheme] = useState("light");
    return (

        <ThemeContext.Provider value={{ theme, setTheme }} >

            <Toolbar />

        </ThemeContext.Provider>

    )
}


function Toolbar() {
    const { theme, setTheme } = useContext(ThemeContext);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    const style = {
        backgroundColor: theme === "light" ? "#fff" : "#131313ff",
        color: theme === "light" ? "#000" : "#fff",
        textAlign: "center",
        padding: "20px",
    }

    return (
        <div style={style}>

            <h2>Current Theme : {theme}</h2>
            <button onClick={toggleTheme}>Switch Themes</button>
        </div>
    )
}

export default LightDark


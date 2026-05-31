import { useEffect, useState } from "react";

export default function useTheme(){

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(()=>{

        if(darkMode){

            document.documentElement.classList.add("dark");

        }

        else{

            document.documentElement.classList.remove("dark");

        }

        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode]);

    return {
        darkMode,
        setDarkMode
    };
}
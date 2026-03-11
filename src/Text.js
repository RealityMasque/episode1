import React from "react";
import {useState, useEffect} from "react"

export const Text = () => {
    const [text, setText] = useState("");

    //useEffeect is good for making API calls when component is mounted
    useEffect(() => {
        console.log("COMPONENT MOUNTED");

        //returned function called when component is unmounted
        return () => {
            console.log("COMPONENT UNMOUNTED");
        };
    }, []); //array determines which things invoke previous function
    // eg, empty means function called only when mounting, putting the text state variable calls function every time text is changed (updated)

    return (
        <div>
            <input type="text" onChange={(event) => { setText(event.target.value); }} />
            <h1>{text}</h1>
        </div>
    );
};
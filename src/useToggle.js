import { useState } from "react";

export const useToggle = (initialState = false) => {
    const [state, setState] = useState(initialState);

    const toggle = () => {
        setState((previousState) => !previousState);
    };

    return [state, toggle];
};
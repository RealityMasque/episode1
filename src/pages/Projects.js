import {useNavigate} from "react-router-dom";

export const Projects = () => {
    let navigate = useNavigate();

    return (
        <h1>THIS IS THE PROJECTS PAGE. <button onClick={() => { navigate('/about'); }}>Go to the About page</button></h1>
    );
};
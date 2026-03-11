import {Link} from "react-router-dom";

export const Navbar0 = () => {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/about">About</Link>
        </div>
    );
};
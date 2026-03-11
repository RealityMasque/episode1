import {useParams} from "react-router-dom";

export const Home0 = () => {
    let { name } = useParams();

    return (
        <h1>THIS IS THE HOME PAGE. You are {name}.</h1>
    );
};
import {ChangeProfile0} from "../components/ChangeProfile0";
import {useContext} from "react";
import {AppContext} from "../App";

export const Profile0 = () => {
    const {username} = useContext(AppContext);

    return (
        <div>
            PROFILE, user is: {username}
            <ChangeProfile0 />
        </div>
    );
};
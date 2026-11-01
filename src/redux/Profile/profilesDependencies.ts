import user from "./user"
import authStatusProfile from "./isauthchecked"
import client from "./client"
export const combineProfilesReducers = () => {
    return{
        user, 
        authStatusProfile,
        client
    };
};
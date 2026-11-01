import { configureStore } from "@reduxjs/toolkit";
import {combineProfilesReducers} from "./Profile/profilesDependencies"

export const store = configureStore({
    reducer:{
        ...combineProfilesReducers()
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
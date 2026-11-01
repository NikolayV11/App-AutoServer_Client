import { createSlice } from "@reduxjs/toolkit";
import { authProfileInfo } from "./user";

const initialState = {
    isAuthChecked : false
}

export const authStatusSlice = createSlice({
    name : "authStatus",
    initialState,
    reducers: {},
    extraReducers : (builder) =>{
        builder
            .addCase(authProfileInfo.pending, (state)=>{
                state.isAuthChecked = false;
            })
            .addCase(authProfileInfo.fulfilled, (state)=>{
                state.isAuthChecked = true;
            })
            .addCase(authProfileInfo.rejected, (state)=>{
                state.isAuthChecked = true;
            })
        }
});

export default authStatusSlice.reducer;
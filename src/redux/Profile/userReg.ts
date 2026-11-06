import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { apiUrl, type ResponseMessage, type UserReg } from "../../DataType";
import axios from "axios";


export const UserRegister = createAsyncThunk<
    ResponseMessage,
    UserReg,
    {rejectValue: ResponseMessage}>(
        "user/register",
        async (value, thunkAPI)=>{
            try{
                const result = await axios.post<ResponseMessage>(`${apiUrl}/api/user/register`, 
                    value,
                    {withCredentials : true}
                );

                if(result.status !== 200){
                    return thunkAPI.rejectWithValue({code : result.status, message : result.data.message})
                }

                return result.data;
            }catch{
                return thunkAPI.rejectWithValue({message : "Что-то пошло не так!"})
            }
        }
    );

const initialState : ResponseMessage = {
    code : undefined,
    message : "" 
}

export const registerUserSlice = createSlice({
    name : "userReg",
    initialState,
    reducers : {},
    extraReducers : (builder) => {
        builder
            .addAsyncThunk(UserRegister, 
                {
                fulfilled : (state, {payload} : PayloadAction<ResponseMessage>)=>{ 
                    state.code = payload.code;
                    state.message = payload.message;
                },
                rejected : ()=>{
                    return initialState
                }
            })
    }
})

export default registerUserSlice.reducer;
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import axios from "axios"
import { apiUrl, type ClientProfile } from "../../DataType"
import { logout } from "./user";

export const loadingClientProfile = createAsyncThunk(
    "user/clientProfile",
    async(value: string, thunkAPI)=>{
        try{
            const {data, request} = await axios.get<ClientProfile>(`${apiUrl}/api/client?id=${value}`,
                {withCredentials : true}
            );
            console.log('value :>> ', value);
            console.log(request)
            return data
        } catch (error){
            console.log("ERROR")
            console.log(axios.isAxiosError(error)? error.toJSON : "oh")
            console.log("ERROR")
            thunkAPI.dispatch(logout())

            if(axios.isAxiosError(error))
                return thunkAPI.rejectWithValue(error.message);

            return thunkAPI.rejectWithValue("Что-то пошло не так");
        }
    }
)

const initialState: ClientProfile = {
    Id : "",
    Discount : 0
}

export const clientSlice = createSlice({
    name: "client",
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(loadingClientProfile.fulfilled, (state, {payload}: PayloadAction<ClientProfile>) =>{
            state.Id = payload.Id;
            state.Discount = payload.Discount;
        })
        .addCase(loadingClientProfile.rejected,(_, action)=>{
            console.error(action.error)
            return initialState;
        })
        .addCase(logout.fulfilled, ()=>{
            return initialState
        })
    }
})

export default clientSlice.reducer;
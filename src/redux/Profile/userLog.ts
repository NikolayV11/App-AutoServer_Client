import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { apiUrl, type User, type UserLog } from "../../DataType";



export const userLogin = createAsyncThunk<
    User,      // 1. Тип того, что thunk возвращает при успехе (fulfilled)
    UserLog,   // 2. Тип аргумента, который вы передаете на вход (value)
    { rejectValue: string } // 3. Тип ошибки для rejectWithValue
>(
    "user/login",
    async (value, thunkAPI) => {
        try {
            const data = await axios.post<User>(`${apiUrl}/api/user/login`, value, { withCredentials: true });
            if (data.status !== 200) {
                return thunkAPI.rejectWithValue(data.statusText);
            }
            console.log(data.data)
            return data.data; // Здесь возвращается User
        } catch {
            return thunkAPI.rejectWithValue("Ошибка авторизации");
        }
    }
);
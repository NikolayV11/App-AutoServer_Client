import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { UserRole, type User, apiUrl, type StatusCode } from "../../DataType";
import axios from "axios";
import { userLogin } from "./userLog";
import { loadingClientProfile } from "./client";

// 1. Выход из профиля (удаление куки на бэкенде)
export const logout = createAsyncThunk(
    "user/logout",
    async () => {
        const { data } = await axios.post<StatusCode>(`${apiUrl}/api/user/logout`, {}, {withCredentials: true});
        return data;
    }
);

// 2. Единая проверка и получение профиля при загрузке приложения
export const authProfileInfo = createAsyncThunk<User, void, { rejectValue: string }>(
    "user/authProfile",
    async (_, thunkAPI) => {
        try {
            // Делаем запрос к вашему новому методу [HttpGet("auth")]
            // Обязательно передаем withCredentials: true, чтобы Axios отправлял куки
            const { data } = await axios.get<User>(`${apiUrl}/api/user/auth`, {
                withCredentials: true 
            });
            thunkAPI.dispatch(loadingClientProfile(data.Id));
            return data; // Возвращаем полученного User
        } catch (error) {     
            if (axios.isAxiosError(error)) {
                return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
            }
            return thunkAPI.rejectWithValue("Ошибка авторизации");
        }
    }
);

const initialState: User = {
    Id: "",
    FirstName: "",
    LastName: "",
    Email: "",
    Role: "" as unknown as UserRole
};

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        // Здесь можно оставлять синхронные экшены
    },
    extraReducers: (builder) => {
        builder
            // Вход пользователя через форму
            .addCase(userLogin.fulfilled, (state, { payload }: PayloadAction<User>) => {
                state.Id = payload.Id;
                state.FirstName = payload.FirstName;
                state.LastName = payload.LastName;
                state.Email = payload.Email;
                state.Role = payload.Role;
            })
            .addCase(userLogin.rejected,()=>{
                return initialState;
            })
            // Получение/Восстановление профиля по куке при обновлении страницы (F5)
            .addCase(authProfileInfo.fulfilled, (state,{ payload }: PayloadAction<User>) => {
                state.Id = payload.Id;
                state.FirstName = payload.FirstName;
                state.LastName = payload.LastName;
                state.Email = payload.Email;
                state.Role = payload.Role; // Теперь имена полей совпадают и всё запишется идеально
            })
            // Если бэкенд ругнулся на куку — сбрасываем стейт в ноль
            .addCase(authProfileInfo.rejected, () => {
                return initialState; 
            })
            // При успешном логауте зачищаем стейт
            .addCase(logout.fulfilled, (_, action) => {
                console.log(action.payload.message)
                return initialState; 
            });
    }
});

export default userSlice.reducer;

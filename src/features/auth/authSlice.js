import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

const isUser = JSON.parse(localStorage.getItem('user'))

const initialState = {
    user: null || isUser,
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state, action) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.user = action.payload
                state.isError = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload
            })
            .addCase(loginUser.pending, (state, action) => {
                state.isLoading = true;
                state.isSuccess = false;
                state.isError = false;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.user = action.payload
                state.isError = false;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = true;
                state.message = action.payload
            })
            .addCase(logoutUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isError = false;
                state.user = null
                state.message = ""
            })
    }
})
export const { } = authSlice.actions

export default authSlice.reducer

// Register User

export const registerUser = createAsyncThunk("AUTH/REGISTER", async (formData, thunkAPI) => {
    try {
        const response = await axios.post("/api/auth/register", formData)
        localStorage.setItem("user", JSON.stringify(response.data))
        return response.data
    } catch (error) {
        const meessage = error.response.data.message
        return thunkAPI.rejectWithValue(meessage)
    }
})


// Login User

export const loginUser = createAsyncThunk("AUTH/LOGIN", async (formData, thunkAPI) => {
    try {
        const response = await axios.post("/api/auth/login", formData)
        localStorage.setItem("user", JSON.stringify(response.data))
        return response.data
    } catch (error) {
        const meessage = error.response.data.message
        return thunkAPI.rejectWithValue(meessage)
    }
})

// LogOut User

export const logoutUser = createAsyncThunk("AUTH/LOGOUT", async () => {
     localStorage.removeItem("user")       
})
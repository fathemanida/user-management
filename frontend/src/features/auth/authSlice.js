import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { loginUser, registerUser } from "./authServices.js"



const userFromStorage = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null



const initialState = {
  user: userFromStorage,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: ""
}


export const register = createAsyncThunk(
  "auth/register",
  async (userData, thunkAPI) => {
    try {
      return await registerUser(userData)
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Registration failed"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const login = createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      return await loginUser(userData)
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Login failed"
      return thunkAPI.rejectWithValue(message)
    }
  }
)



const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      localStorage.removeItem("user")
    },
    updateUser: (state, action) => {
      state.user = action.payload
      localStorage.setItem("user", JSON.stringify(action.payload))
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = null
        localStorage.removeItem("user")
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload ?? "Registration failed"
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = action.payload
        localStorage.setItem("user", JSON.stringify(action.payload))
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload ?? "Login failed"
      })
  }
})


const slice=createSlice({
  name:"haha",
  initialState,
  reducers:{
    logout:(state)=>{
      state.user=null
      localStorage.removeItem("user")
    },
    update:(state,action)=>{
      state.user=action.payload;
      localStorage.setItem("user",JSON.stringify(action.payload))
    }
  },
  extraReducers:(builder)=>{
    builder
    .addCase(register.pending,(state)=>{
      state.isLoading=true
    })
    
    .addCase(register.fulfilled,(state)=>{
      state.isLoading=false,
      state.isSuccess=true,
      state.user=null
      localStorage.removeItem("user")
    })

    .addCase(register.rejected,(state,action)=>{
    state.isLoading=false
    state.isError=true
    state.message=action.payload??"registrtion failed"
    })
  }
})

export const { logout, updateUser } = authSlice.actions
export default authSlice.reducer

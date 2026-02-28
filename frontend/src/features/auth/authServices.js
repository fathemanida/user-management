import axios from "axios"

const API_URL = "http://localhost:5000/auth/"

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(API_URL + "register", userData)
    return response.data
  } catch (error) {
    console.error('Register error:', error.response?.data || error.message)
    throw error
  }
}

export const loginUser = async (userData) => {
  console.log('Sending login data:', userData)
  try {
    const response = await axios.post(API_URL + "login", userData)
    return response.data
  } catch (error) {
    console.error('Login error:', error.response?.data || error.message)
    throw error
  }
}

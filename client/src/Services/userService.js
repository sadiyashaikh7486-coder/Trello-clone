import axios from "axios";
import {
  registrationStart,
  registrationEnd,
  loginStart,
  loginFailure,
  loginSuccess,
  loadSuccess,
  loadFailure,
  loadStart,
  fetchingStart,
  fetchingFinish,
} from "../Redux/Slices/userSlice";
import { openAlert } from "../Redux/Slices/alertSlice";
import setBearer from "../Utils/setBearer";


const baseUrl = "http://localhost:5000/user/";

/**
 * Register a new user
 */
export const register = async (
  { name, surname, email, password, repassword },
  dispatch
) => {
  dispatch(registrationStart());
  if (password !== repassword) {
    dispatch(
      openAlert({
        message: "Your passwords do not match!",
        severity: "error",
      })
    );
  } else {
    try {
      const res = await axios.post(`${baseUrl}register`, {
        name,
        surname,
        email,
        password,
      });
      dispatch(
        openAlert({
          message: res.data.message,
          severity: "success",
          nextRoute: "/login",
          duration: 1500,
        })
      );
    } catch (error) {
      dispatch(
        openAlert({
          message: error?.response?.data?.errMessage || error.message,
          severity: "error",
        })
      );
    }
  }
  dispatch(registrationEnd());
};

/**
 * Login existing user and save token
 */
export const login = async ({ email, password }, dispatch) => {
  dispatch(loginStart());
  try {
    const res = await axios.post(baseUrl + "login", { email, password });
    
    // Extracting user and token from the response body
    const { user, token, message } = res.data; 

    // Save token to localStorage for persistence
    localStorage.setItem("token", token);
    
    // Attach the token to all future Axios requests
    setBearer(token);
    
    dispatch(loginSuccess({ user }));
    dispatch(
      openAlert({
        message,
        severity: "success",
        duration: 500,
        nextRoute: "/boards",
      })
    );
  } catch (error) {
    dispatch(loginFailure());
    dispatch(
      openAlert({
        message: error?.response?.data?.errMessage || error.message,
        severity: "error",
      })
    );
  }
};

/**
 * Load user data on page refresh
 */
export const loadUser = async (dispatch) => {
  dispatch(loadStart());
  
  const token = localStorage.getItem("token"); 
  
  if (!token) return dispatch(loadFailure());
  
  // Re-link the token to Axios headers immediately
  setBearer(token);
  
  try {
    const res = await axios.get(baseUrl + "get-user");
    dispatch(loadSuccess({ user: res.data }));
  } catch (error) {
    // Clear stale or invalid tokens
    localStorage.removeItem("token");
    setBearer(null);
    dispatch(loadFailure());
  }
};

/**
 * Find user by email (for invitations)
 */
export const getUserFromEmail = async (email, dispatch) => {
  dispatch(fetchingStart());
  if (!email) {
    dispatch(
      openAlert({
        message: "Please write an email to invite",
        severity: "warning",
      })
    );
    dispatch(fetchingFinish());
    return null;
  }

  try {
    const res = await axios.post(baseUrl + "get-user-with-email", { email });
    dispatch(fetchingFinish());
    return res.data;
  } catch (error) {
    dispatch(
      openAlert({
        message: error?.response?.data?.errMessage || error.message,
        severity: "error",
      })
    );
    dispatch(fetchingFinish());
    return null;
  }
};
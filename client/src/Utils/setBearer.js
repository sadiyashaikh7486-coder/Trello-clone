import axios from "axios";

const setBearer = (token) => {
  if (token) {
    // This sets the header for EVERY axios.get/post call in your app
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    
    // Save to localStorage so it stays there after you refresh the page
    localStorage.setItem("token", token);
  } else {
    // If logging out, clean up everything
    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};

export default setBearer;
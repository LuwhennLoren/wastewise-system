// import axios from "axios";
// import { getToken } from "./auth";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/"
// });

// API.interceptors.request.use((config) => {
//   const token = getToken();

//   console.log("TOKEN:", token); // DEBUG (temporary)

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/"
// });

// API.interceptors.request.use((config) => {

//   const token = localStorage.getItem("token");

//   // console.log("TOKEN:", token);

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api/"
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  console.log("SENDING TOKEN:", token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.log("NO TOKEN FOUND");
  }

  return config;
});

export default API;
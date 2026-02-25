// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:7000"
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("apna_token");
    // console.log(token,"frontend");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }
    return Promise.reject(err);
  }
);

export default api;



// import axios from "axios";
// import { store } from "./store";
// import { logout } from "./slice";

// const api = axios.create({
//     baseURL:"http://localhost:5000"
// });

// api.interceptors.request.use((config)=>{
//     const token = store.getState().task.token;

//     if(token){
//         config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
// });

// api.interceptors.response.use(
//     res => res,
//     err => {
//         if(err.response?.status === 401){
//             store.dispatch(logout());
//             window.location.href = "/";
//         }
//         return Promise.reject(err);
//     }
// )

// export default api;
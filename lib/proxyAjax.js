/**
 * @description Axios instance function
 */

import axios from "axios";

const baseURL = `http://132.145.225.91:8080`;
//const baseURL = 'http://localhost:8081';
const instance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

instance.defaults.timeout = 60000;
// Intercept request
instance.interceptors.request.use(
  (config) => {
    return config;
  },
  (err) => {
    return Promise.reject(err);
  },
);

// Intercept response
instance.interceptors.response.use(
  (response) => {
    return response && response.data ? response.data : response;
  },
  (err) => {
    // eslint-disable-next-line
    console.error({
      message:
        err.response && err.response.data && err.response.data.error
          ? err.response.data.error
          : "error",
      description:
        err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : "An unknown error",
    });
    return Promise.reject(err);
  },
);

export default instance;

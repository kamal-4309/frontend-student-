import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000", // backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

const request = async (url, config = {}) => {
  try {
    const response = await axiosInstance(url, config);
    return {
      status: true,
      data: response.data,
      statusCode: response.status,
    };
  } catch (err) {
    return {
      status: false,
      error: err.response?.data || err.message,
      statusCode: err.response?.status,
    };
  }
};

// HTTP methods
request.get = (url, config = {}) => request(url, { ...config, method: "GET" });
request.post = (url, body, config = {}) =>
  request(url, { ...config, method: "POST", data: body });
request.put = (url, body, config = {}) =>
  request(url, { ...config, method: "PUT", data: body });
request.patch = (url, body, config = {}) =>
  request(url, { ...config, method: "PATCH", data: body });
request.delete = (url, config = {}) =>
  request(url, { ...config, method: "DELETE" });

export default request;

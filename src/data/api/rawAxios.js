import axios from "axios";

const rawAxios = axios.create({
  baseURL: "https://your-domain.com",
  timeout: 15000,
});

export default rawAxios;

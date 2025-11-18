import axios from "axios";

const axiosConfig = async (method, url, reqBody) => {
  const configObj = { method: method, url: url, data: reqBody };
  return await axios(configObj)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });
};

export default axiosConfig;

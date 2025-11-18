import axiosConfig from "./axiosConfig";
import { baseUrl } from "./baseUrl";

export const addResume = async (reqBody) => {
  return await axiosConfig("post", `${baseUrl}/resumeData`, reqBody);
};

export const getResume = async () => {
  return await axiosConfig("get", `${baseUrl}/resumeData`, "");
};

export const deleteResume = async (id) => {
  return await axiosConfig("delete", `${baseUrl}/resumeData/${id}`, "");
};

export const patchResume = async (id, reqBody) => {
  return await axiosConfig("patch", `${baseUrl}/resumeData/${id}`, reqBody);
};

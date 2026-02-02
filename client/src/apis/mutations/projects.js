import axiosInstance from "../../config/axiosConfig";

export async function createProject() {
  try {
    const response = await axiosInstance.post("/api/");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}



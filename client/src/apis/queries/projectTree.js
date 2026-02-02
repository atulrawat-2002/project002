import axiosInstance from "../../config/axiosConfig";



export async function getProjectTree ({projectId}) {
  try {
    const response = await axiosInstance.get(`/api/${projectId}`)

    return response?.data?.data;
  } catch (error) {
      console.log(error.message);
  }
}
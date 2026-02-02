import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getProjectTree } from "../apis/queries/projectTree";



export const useProjectTreeStore = create(devtools((set) => {
    return {
        projectTree: null,
        setProjectTree: async ( projectId ) => {
            const data = await getProjectTree({projectId});
            set(state => ({
                ...state,
                projectTree: data,
            }) )
        }
    }
})) 
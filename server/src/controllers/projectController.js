import { projectService, projectTreeService } from '../services/projectService.js';




export const projectController = async (req, res) => {
        

    const projectId = await projectService();    

    res.json({
        "message": "success",
        "projectId": projectId
    })

}


export async function pingController(req, res) {
    res.json({
        message: 'Hi from sandbox server...',
    })
}


export async function postPingController(req, res) {
    const data = req.body;
    res.json({
        message: "Hi from sandbox server",
        data: data,
    })
}



export const getProjectTreeController = async (req, res) => {
    

    const { projectId } = req.params;
    

    const response = await projectTreeService(projectId);
    

    res.json({
        message: "successfully fetched tree",
        data: response,
        status: 'ok'
    })

}





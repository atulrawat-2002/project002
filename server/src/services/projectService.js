import uuid4 from 'uuid4';
import fs from 'fs/promises';
import { REACT_PROJECT_COMMAND } from '../config/serverConfig.js';
import { execPromisified } from '../utils/execPromisifyUtility.js';
import directoryTree from 'directory-tree';
import path from 'path';




export async function projectService() {

    const projectId = uuid4();

    await fs.mkdir(`./projects/${projectId}`);

    await execPromisified(REACT_PROJECT_COMMAND, {
        cwd: `./projects/${projectId}`
    })

    return projectId;

}


export async function projectTreeService(projectId) {

    const projectPath = path.resolve(`./projects/${projectId}`);

    const tree = directoryTree(projectPath);

    return tree

}

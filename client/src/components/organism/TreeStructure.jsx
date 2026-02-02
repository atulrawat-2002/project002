import React, { useEffect } from 'react'
import { useProjectTreeStore } from '../../store/projectTreeStore'
import { useParams } from 'react-router-dom';
import TreeNode from '../molecules/TreeNode';

function TreeStructure() {

    const {projectTree, setProjectTree} = useProjectTreeStore();
    const { projectId } = useParams();

    useEffect(() => {

        setProjectTree(projectId);

    }, [projectId])

  return (
    <div>
        
        <TreeNode fileFolderData={projectTree} />

    </div>
  )
}

export default TreeStructure
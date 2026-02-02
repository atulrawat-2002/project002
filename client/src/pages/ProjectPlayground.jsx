import React from 'react'
import { useParams } from 'react-router-dom'
import EditorComponent from '../components/molecules/EditorComponent';
import TreeStructure from '../components/organism/TreeStructure';

function ProjectPlayground() {

    const { projectId } = useParams();

  return (
    <div>

        <div style={{
          minWidth: '200px',
          maxWidth: '200px',
          backgroundColor: '#1e1d61',

        }} >
          <TreeStructure />
        </div>

        <EditorComponent />

    </div>
  )
}

export default ProjectPlayground
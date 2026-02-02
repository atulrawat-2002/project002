import React from 'react'
import { Route, Routes } from 'react-router-dom'
import CreateProject from './src/pages/CreateProject'
import ProjectPlayground from './src/pages/projectPlayground'

function Routing() {
  return (
    
    <Routes>

      <Route path="/" element={<CreateProject />} />
      <Route path='/project/:projectId' element={<ProjectPlayground />} />

    </Routes>

  )
}

export default Routing
import { useEffect, useState } from "react";
import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";
import FileIcon from "../atoms/FileIcon";


function TreeNode({fileFolderData}) {

  const [visibility, setVisibility] = useState({

  });

  function togglevisibility(name) {
    setVisibility({
      ...visibility,
      [name]: !visibility[name],
    })
  }

  function computeExtension(name) {
    const arr = name.split('.')
    return arr[arr.length - 1];
  }

  return (
    <div style={{
        paddingLeft: '10px',
        color: 'white',
        
    }} >

      {
        fileFolderData?.children ?
         <button onClick={() => togglevisibility(fileFolderData?.name)} style={{
          border: 'none',
          cursor: 'pointer',
          color: 'white',
          outline: 'none',
          backgroundColor: 'transparent',
          fontSize: '14px',
          paddingTop: '15px'
         }} > { visibility[fileFolderData.name] ? <IoIosArrowDown /> : <IoIosArrowForward />} { fileFolderData?.name } </button> :
         
         <div style={{
          display: 'flex',
          alignItems: 'center',
         paddingTop: '10px',
         }} >
         <FileIcon extension={computeExtension(fileFolderData?.name)} />

          <p style={{
          fontSize: '13px',
          cursor: 'pointer',
          marginLeft: '5px',
         }} > { fileFolderData?.name } </p>
         </div>
      }

      {
        visibility[fileFolderData?.name] && fileFolderData.children && 

        fileFolderData.children.map((child) => {
          return <TreeNode key={child?.name} fileFolderData={child} />
        })
      }

    </div>
  )
}

export default TreeNode
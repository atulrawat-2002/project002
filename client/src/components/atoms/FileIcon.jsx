import { FaCss3, FaHtml5, FaJs } from "react-icons/fa";
import { GrReactjs } from "react-icons/gr";




const FileIcon = ({extension}) => {

const iconStyle = {
    color: 'yellow'
}

const iconMapper = {
    "js": <FaJs style={iconStyle} />,
    'jsx': <GrReactjs color="cyan" />,
    'css': <FaCss3 color="violet" />,
    'html': <FaHtml5 color="red" />
}

return <>

    { iconMapper[extension] }

    </>
}   

export default FileIcon;
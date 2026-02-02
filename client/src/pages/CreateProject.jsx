import { Button, Layout } from "antd";
import { createProject } from "../apis/mutations/projects";
import { useNavigate } from "react-router-dom";

function CreateProject() {
  const { Header, Footer, Content, Sider } = Layout;
  const navigate = useNavigate();

  const headerStyle = {
    textAlign: "center",
    color: "#fff",
    height: 64,
    paddingInline: 48,
    lineHeight: "64px",
    backgroundColor: "rgb(18 102 206)",
  };
  const contentStyle = {
    textAlign: "center",
    minHeight: 120,
    lineHeight: "120px",
    color: "#fff",
    backgroundColor: "rgb(0 48 126)",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const footerStyle = {
    textAlign: "center",
    color: "#fff",
    backgroundColor: "rgb(0 66 148)",
  };
  const layoutStyle = {
    height: "100vh",
    borderRadius: 8,
    overflow: "hidden",
    //   width: 'calc(50% - 8px)',
    //   maxWidth: 'calc(50% - 8px)',
    width: "100vw",
  };

  async function handleCreateProject() {
    try {
      const data = await createProject();
      navigate(`project/${data?.projectId}`)

    } catch (error) {
      console.log(error);
    }
  }
  return (
    <Layout style={layoutStyle}>
      <Header style={headerStyle}>Header</Header>

      <Content style={contentStyle}>
        <Button onClick={handleCreateProject}> Create Playground </Button>
      </Content>

      <Footer style={footerStyle}>footer</Footer>
    </Layout>
  );
}

export default CreateProject;

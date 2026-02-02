import { Editor } from "@monaco-editor/react";
import draculaTheme from "../../../dracula.js";


function EditorComponent() {

  const setEditorTheme = (editor, monaco) => {
          monaco.editor.defineTheme("dracula", draculaTheme);
          monaco.editor.setTheme("dracula");
        }

  return (
    <>
      <Editor
        height={"75vh"}
        width={"100%"}
        defaultLanguage="javascript"
        defaultValue="//Code here"
        options={{
          fontSize: "15",
          fontFamily: "monospace",
        }}
        onMount={setEditorTheme}
      />
    </>
  );
}

export default EditorComponent;

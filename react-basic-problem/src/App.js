import MarkdownViewer from "./component/MarkDownViewer";
import Editor from "./component/Editor";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h2>Editor 컴포넌트</h2>
      <Editor />
      <hr />
      <h2>MarkdownViewer 컴포넌트</h2>
      <MarkdownViewer />
    </div>
  );
}

export default App;

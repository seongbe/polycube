import React from "react";
import BaseTextArea from "./BaseTextArea";

class Editor extends React.Component {
  constructor(props) {
    super(props);
    this.textAreaRef = React.createRef();
    this.state = { anagramCount: null };
  }

  // 입력값을 삭제하는 버튼
  clearText = () => {
    if (this.textAreaRef.current) {
      this.textAreaRef.current.value = "";
      this.setState({ anagramCount: null });
    }
  };

  // 애너그램 개수를 세는 버튼
  countAnagrams = () => {
    const text = this.textAreaRef.current.value;
    const words = text.split(/\s+/).filter(Boolean);
    const sortedWords = words.map((w) => w.split("").sort().join(""));
    const count = sortedWords.length - new Set(sortedWords).size;
    this.setState({ anagramCount: count });
  };

  render() {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <BaseTextArea ref={this.textAreaRef} rows={5} />
        <button onClick={this.clearText}>버튼 1</button>
        <button onClick={this.countAnagrams}>버튼 2</button>
        {this.state.anagramCount !== null && (
          <div>애너그램 개수: {this.state.anagramCount}</div>
        )}
      </div>
    );
  }
}

export default Editor;

import React from "react";
import { marked } from "marked";
import BaseTextArea from "./BaseTextArea";

class MarkdownViewer extends React.Component {
  constructor(props) {
    super(props);
    this.textAreaRef = React.createRef();
    this.state = { markdown: "" };
  }

  handleChange = (e) => {
    this.setState({ markdown: e.target.value });
  };

  //인용문 복사 기능
  handleCopy = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      alert("인용문이 복사되었습니다!");
    } else {
      window.prompt("복사할 내용을 직접 복사하세요:", text);
    }
  };

  render() {
    const renderer = new marked.Renderer();

    // H1~H3에 anchor 추가
    renderer.heading = (text, level) => {
      //text가 문자열인지 객체인지 확인 후 처리
      const headingText =
        typeof text === "string"
          ? text
          : text && text.text
          ? text.text
          : String(text);
      //level이 3보다 크면 anchor 추가 안함
      if (level > 3) return `<h${level}>${headingText}</h${level}>`;
      const anchor = headingText.replace(/\s+/g, "-").toLowerCase();
      return `<h${level} id="${anchor}"><a href="#${anchor}">${headingText}</a></h${level}>`;
    };

    // blockquote에 data-quote 속성 추가
    // HTML에서 인용문은 >이걸로 표시
    renderer.blockquote = (quote) => {
      //quote가 문자열인지 객체인지 확인 후 처리
      const quoteText =
        typeof quote === "string"
          ? quote
          : quote && quote.text
          ? quote.text
          : String(quote);
      //인용문에 큰따옴표가 있을 경우 HTML 속성에 문제 발생 방지
      const safeQuote = quoteText.replace(/"/g, "&quot;");
      //data-quote 속성에 인용문 전체를 안전하게 저장
      return `<blockquote data-quote="${safeQuote}">${quoteText}</blockquote>`;
    };

    const html = marked(this.state.markdown, { renderer });

    return (
      <div>
        <BaseTextArea
          ref={this.textAreaRef}
          rows={8}
          value={this.state.markdown}
          onChange={this.handleChange}
        />
        <div
          dangerouslySetInnerHTML={{ __html: html }}
          onClick={(e) => {
            const blockquote = e.target.closest("blockquote");
            if (blockquote) {
              const text =
                blockquote.getAttribute("data-quote") || blockquote.textContent;
              this.handleCopy(text);
            }
          }}
        />
      </div>
    );
  }
}

export default MarkdownViewer;

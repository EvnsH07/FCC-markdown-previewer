import React from 'react';
import './App.css';
import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";
import { initialText } from './initialText';
import DOMPurify from 'dompurify';

marked.use({
  async: false,
  breaks: false,
  extensions: null,
  gfm: true,
  hooks: null,
  pedantic: false,
  silent: false,
  tokenizer: null,
  walkTokens: null,
  breaks: true
})

function App() {
  const [text, setText] = React.useState(
    initialText
  );

  function handleChange(event) {
    const { value } = event.currentTarget;
    setText(value);
  }

  return (
    <div className="container">
      <div className="editor-container">
        <h1 className="title">
          <i className="fa-solid fa-file-pen"></i> Editor
        </h1>
        <textarea
          id="editor"
          onChange={handleChange}
          value={text}
        ></textarea>
      </div>
      <div className="preview-container">
        <h1 className="title">
          <i className="fa-solid fa-square-poll-horizontal"></i> Preview
        </h1>
        <div
          id="preview"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(marked.parse(text)) }}
        >
        </div>
      </div>
    </div>
  )
}

export default App

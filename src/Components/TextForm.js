import React, { useState } from "react";

function TextForm(props) {
  const [text, setText] = useState("");
  const [isBold, setIsBold] = useState(false);
  //text = "Ali"; // Wrong way to change the state

  const handleUpclick = () => {
    console.log("Convert to UpperCase was clicked" + text);
    let newtext = text.toUpperCase();
    setText(newtext);
    props.showAlart("Converted to UpperCase", "success");
  };

  const handleOnChange = (event) => {
    console.log("On Change");
    setText(event.target.value);
  };

  const handlelowclick = () => {
    let newtextlow = text.toLowerCase();
    setText(newtextlow);
    props.showAlart("Converted to LowerCase", "success");
  };

  const handlelCaptalizeclick = () => {
    let newtextcap = text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    setText(newtextcap);
    props.showAlart("Converted to Capitalize Each Word", " success");
  };
  const handleBoldclick = () => {
    setIsBold(!isBold);
    props.showAlart("Converted to Bold", "success");
  };

  const handlecopy = () => {
    console.log("I am copy");
    var text = document.getElementById("copytext");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlart("Text copied to clipboard", "success");
  };

  return (
    <>
      <div className="container">
        <h1 className={`text-${props.mode.color}`}>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control "
            id="copytext"
            rows="8"
            value={text}
            onChange={handleOnChange}
            // style={isBold ? { fontWeight: "bold" } : {}}
            placeholder="Enter your text here"
            style={{
              backgroundColor: props.mode.backgroundColor,
              color: props.mode.color,
              fontWeight: isBold ? "bold" : "normal",
            }}
          ></textarea>
        </div>
        <button className="btn btn-primary me-2" onClick={handleUpclick}>
          Convert to UpperCase
        </button>
        <button className="btn btn-primary mx-1" onClick={handlelowclick}>
          Convert to LowerCase
        </button>

        <button
          className="btn btn-primary mx-1"
          onClick={handlelCaptalizeclick}
        >
          Capitalize Each Word
        </button>

        <button className="btn btn-primary mx-1" onClick={handleBoldclick}>
          Convert to Bold
        </button>

        <button className="btn btn-primary mx-1" onClick={handlecopy}>
          Copy Text
        </button>
      </div>
      <div className="con">
        <h1 className={`text-${props.mode.color}`}>Your Text Summary</h1>
        <p className={`text-${props.mode.color}`}>
          {
            text
              .trim()
              .split(/\s+/)
              .filter((word) => word.length !== 0).length
          }{" "}
          words {text.length} characters
        </p>
        <p className={`text-${props.mode.color}`}>
          {0.008 * text.split(" ").length} Minutes read
        </p>
        <h2 className={`text-${props.mode.color}`}>Preview</h2>
        <p className={`text-${props.mode.color}`}>
          {text.length > 0
            ? text
            : "Enter some text in the textbox above to preview it here."}
        </p>
      </div>
    </>
  );
}

export default TextForm;

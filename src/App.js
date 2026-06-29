import logo from "./logo.svg";
import Navbar from "./Components/Navbar";
import TextForm from "./Components/TextForm";
import "./App.css";
import About from "./Components/About";
import React, { useState } from "react";
import Alart from "./Components/Alart";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const handleColorChange = (color) => {
    document.body.style.backgroundColor = color;
    setMode({
      ...mode,
      backgroundColor: color,
    });
  };

  const [mode, setMode] = useState({
    dark: "light",
    color: "black",
    backgroundColor: "white",
  });

  const [alart, setAlart] = useState(null);

  const showAlart = (message, type) => {
    console.log("I am Alart");
    setAlart({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlart(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode.dark === "dark") {
      document.body.style.backgroundColor = "white";
      showAlart("Light mode has been enabled", "success");
      setMode({
        dark: "light",
        color: "black",
        backgroundColor: "white",
      });
    } else {
      document.body.style.backgroundColor = "#212529";
      showAlart("Dark mode has been enabled", "success");
      setMode({
        dark: "dark",
        color: "white",
        backgroundColor: "#212529",
      });
    }
  };

  return (
    <>
      <Navbar
        title="Smart Mind"
        mode={mode}
        toggleMode={toggleMode}
        handleColorChange={handleColorChange}
      />

      <Alart alart={alart} />

      <div className="container">
        {/* <Routes> */}
        {/* <Route */}
        {/* path="/" */}
        {/* element={ */}
        <TextForm
          heading="Enter your text to Analyze Below"
          mode={mode}
          showAlart={showAlart}
          handleColorChange={handleColorChange}
        />
        {/* } */}
        {/* /> */}

        {/* <Route path="/about" element={<About />} /> */}
        {/* </Routes> */}
      </div>
    </>
  );
}

export default App;

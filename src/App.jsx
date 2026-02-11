import { useCallback, useEffect, useState, useRef } from "react";
import "./App.css";
function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*()";
    }

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <>
      {/* <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500 "> */}
      <div className="w-full sm:max-w-md mx-auto shadow-md rounded-lg px-3 sm:px-4 py-4 my-6 bg-gray-800 text-orange-500">
        <h1 className="text-white text-center my-3">Password generator</h1>
        {/* <div className="flex shadow rounded-lg overflow-hidden mb-4"> */}
        <div className="flex flex-col sm:flex-row shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white text-black"
            placeholder="password"
            readOnly
            onChange={() => {}}
            ref={passwordRef}
          />
          <button
            // className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
            className="outline-none bg-blue-700 text-white px-3 py-2 sm:py-0.5 sm:w-auto w-full shrink-0"
            onClick={copyPasswordToClipboard}
          >
            copy
          </button>
        </div>
        {/* <div className="flex text-sm gap-x-2"> */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap text-sm gap-3">
          {/* <div className="flex items-center gap-x-1"> */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-x-2 w-full sm:w-auto">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => {
                setLength(e.target.value);
              }}
              // className="cursor-pointer"
              className="cursor-pointer w-full sm:w-auto"
              name="rangpick"
              id="rangpick"
            />
            <label htmlFor="rangpick">Length : {length}</label>
          </div>
          {/* <div className="flex items-center gap-x-1"> */}
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
              className="cursor-pointer"
              name="numberInput"
              id="numberInput"
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          {/* <div className="flex items-center gap-x-1"> */}
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
              className="cursor-pointer"
              name="charInput"
              id="charInput"
            />
            <label htmlFor="charInput">Special Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

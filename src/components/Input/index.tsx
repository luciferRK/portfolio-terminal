import React from "react";
import './Input.scss';
import Identifier from "../Identifier";

const Input: React.FC = () => {
  const [text, setText] = React.useState<string>('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log((e.target as HTMLInputElement).value);
  }

  return (
    <div className="input">
      <Identifier />
      <input
        ref={inputRef}
        className="typing-area"
        onChange={(e) => {
          setText(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.code === "Enter") {
            handleEnter(e);
          }
        }}
        value={text}
      />
    </div>
  );
};

export default Input;

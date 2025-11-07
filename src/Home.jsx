import { useState } from "react";
import "./Home.css";
import EmojiButton from "./components/EmojiButton/EmojiButton";
import ImgRotate from "./rotate.png";
import ColorButton from "./components/ColorButton/ColorButton";

function Home() {
  const [emoji, setEmoji] = useState("😎");
  const [emojiSize, setEmojiSize] = useState("30");
  const [angle, setAngle] = useState("0");
  const [bgColor, setBgColor] = useState("#caad73ff");

  return (
    <div className="container">
      <h1 className="heading">Emoji Fun Editor</h1>

      <p className="description">
        Create design, personalize emoji with Emoji Fun Editor 🎨✨
      </p>

      <div className="main-emoji-box" style={{ fontSize: `${emojiSize}px`, backgroundColor: bgColor }}>
        <span style={{ transform: `rotate(${angle}deg)` }} >{emoji}</span>
      </div>

      <div className="emoji-range">
        <input
          type="range"
          min="0"
          max="100"
          onChange={(e) => {
            setEmojiSize(e.target.value);
          }}
          value={emojiSize} 
        />
      </div>

      <div className="angle-container">
        <img src={ImgRotate} alt="rotate" height="20px"  className="angle-img" 
        onClick={()=> {
          setAngle(angle + 45);
        }}/>
      </div>

      <div className="emoji-picker">
        <EmojiButton emoji={"🫡"} setEmoji={setEmoji} />
        <EmojiButton emoji={"👻"} setEmoji={setEmoji} />
        <EmojiButton emoji={"😶"} setEmoji={setEmoji} />
        <EmojiButton emoji={"😡"} setEmoji={setEmoji} />
        <EmojiButton emoji={"🔎"} setEmoji={setEmoji} />
        <EmojiButton emoji={"😁"} setEmoji={setEmoji} />
        <EmojiButton emoji={"🚀"} setEmoji={setEmoji} />
        <EmojiButton emoji={"🪂"} setEmoji={setEmoji} />
        <EmojiButton emoji={"😶"} setEmoji={setEmoji} />
        <EmojiButton emoji={"🧡"} setEmoji={setEmoji} />
        <EmojiButton emoji={"🤗"} setEmoji={setEmoji} />
        <EmojiButton emoji={"👌"} setEmoji={setEmoji} />
        <EmojiButton emoji={"☂️"} setEmoji={setEmoji} />
        <EmojiButton emoji={"👑"} setEmoji={setEmoji} />
        <EmojiButton emoji={"💀"} setEmoji={setEmoji} />
        <EmojiButton emoji={"☠️"} setEmoji={setEmoji} />
      </div>

      <div className="color-picker">
        <ColorButton bgColor={"#3498db"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#9b59b6"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#f39c12"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#e74c3c"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#2ecc71"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#16a085"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#f1c40f"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#d35400"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#c0392b"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#2980b9"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#e67e22"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#27ae60"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#8e44ad"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#34495e"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#7f8c8d"} setBgColor={setBgColor} />
        <ColorButton bgColor={"#608284ff"} setBgColor={setBgColor} />
      </div>
    </div>
  );
}

export default Home;

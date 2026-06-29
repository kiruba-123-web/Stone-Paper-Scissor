import { useState } from "react";
import image1 from "./assets/rocks.png";
import image2 from "./assets/scissor.png";
import image3 from "./assets/scroll.png";
const container = "flex justify-center items-center min-h-screen bg-gradient-to-r from-emerald-700 to-teal-900";

const paracontainer = "flex flex-col items-center justify-center bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-2xl";

const buttonstyle = "p-3 m-3 hover:scale-110 transition duration-300";

const para = "text-xl font-semibold text-white m-2";

const image = "h-20 w-20 p-3 rounded-full bg-orange-500 shadow-md hover:bg-orange-600";

export default function Home() {
  const [user, setUser] = useState("");
  const [computer, setComputer] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setuserScore] = useState(0);
  const [computerScore, SetComputerscore] = useState(0);
  const [match, setMAtch] = useState(0);

  const choice = ["stone", "paper", "scissors"];

  const handleComputer = (userchoice) => {
    const randomIndex = Math.floor(Math.random() * 3);
    const computerMove = choice[randomIndex];

    setUser(userchoice);
    setComputer(computerMove);

    if (
      (userchoice === "stone" && computerMove === "scissors") ||
      (userchoice === "paper" && computerMove === "stone") ||
      (userchoice === "scissors" && computerMove === "paper")
    ) {
      setResult("win");
    } else if (userchoice === computerMove) {
      setResult("Draw");
    } else {
      setResult("Loss");
    }

    if (result === "win") {
      setuserScore(userScore + 1);
    } else if (result === "Loss") {
      SetComputerscore(computerScore + 1);
    }

    setMAtch(match + 1);
  };
  return (
    <div className={container}>
  <div className={paracontainer}>

    <h1 className="text-3xl font-bold text-white mb-4">
      Stone Paper Scissors 🎮
    </h1>

    <div className="flex justify-center">
      <button className={buttonstyle} onClick={() => handleComputer("stone")}>
        <img className={image} src={image1} />
      </button>

      <button className={buttonstyle} onClick={() => handleComputer("scissors")}>
        <img className={image} src={image2} />
      </button>

      <button className={buttonstyle} onClick={() => handleComputer("paper")}>
        <img className={image} src={image3} />
      </button>
    </div>

    <div className="mt-6 text-center">
      <p className={para}>User: {user}</p>
      <p className={para}>Computer: {computer}</p>
      <p className={para}>Result: {result}</p>
    </div>

    <div className="mt-6 flex justify-around w-full text-center">
      <p className="text-yellow-300 font-bold text-xl">👤 {userScore}</p>
      <p className="text-white font-bold text-xl">🎯 {match}</p>
      <p className="text-red-300 font-bold text-xl">🤖 {computerScore}</p>
    </div>

  </div>
</div>
  );
}

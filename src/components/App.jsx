import { useState } from "react";
import "./App.css";
import Description from "./Description/Description.jsx";
import Feedback from "./Feedback/Feedback.jsx";
import Options from "./Options/Options.jsx";

function App() {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;

  const updateFeedback = (type) => {
    type === "reset"
      ? setFeedback({ good: 0, neutral: 0, bad: 0 })
      : setFeedback((prevFeedback) => ({
          ...prevFeedback,
          [type]: prevFeedback[type] + 1,
        }));
  };

  return (
    <>
      <Description />
      <Options onFeedback={updateFeedback} />
      {totalFeedback > 0 ? (
        <Feedback feedback={feedback} />
      ) : (
        <p className="notification">No feedback yet</p>
      )}
    </>
  );
}

export default App;

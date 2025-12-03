import { useState } from "react";
import "./App.css";
import Description from "./Description/Description.jsx";
import Feedback from "./Feedback/Feedback.jsx";

function App() {
  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;

  const updateFeedback = (type) => {
    setFeedback((prevFeedback) => ({
      ...prevFeedback,
      [type]: prevFeedback[type] + 1,
    }));
  };

  return (
    <>
      <Description />
      <Feedback feedback={feedback} />
    </>
  );
}

export default App;

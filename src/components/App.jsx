import { useEffect, useState } from "react";
import "./App.css";
import Description from "./Description/Description.jsx";
import Feedback from "./Feedback/Feedback.jsx";
import Options from "./Options/Options.jsx";

function App() {
  const [feedback, setFeedback] = useState(() => {
    const savedFeedbackValues = window.localStorage.getItem(
      "saved-feedback-values"
    );
    if (savedFeedbackValues) {
      return JSON.parse(savedFeedbackValues);
    }
    return { good: 0, neutral: 0, bad: 0 };
  });

  useEffect(() => {
    window.localStorage.setItem(
      "saved-feedback-values",
      JSON.stringify(feedback)
    );
  }, [feedback]);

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

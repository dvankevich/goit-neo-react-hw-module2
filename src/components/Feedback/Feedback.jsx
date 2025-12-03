import css from "./Feedback.module.css";
const Feedback = ({ feedback }) => {
  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  return (
    <div className={css.feedback}>
      <ul className={css.feedbackList}>
        <li>Good: {feedback.good}</li>
        <li>Neutral: {feedback.neutral}</li>
        <li>Bad: {feedback.bad}</li>
        <li>Total Feedback: {totalFeedback}</li>
        <li>
          Positive Feedback:{" "}
          {totalFeedback
            ? ((feedback.good / totalFeedback) * 100).toFixed(2) + "%"
            : "0%"}
        </li>
      </ul>
    </div>
  );
};

export default Feedback;

import css from "./Options.module.css";
const Options = ({ onFeedback }) => {
  return (
    <div className={css.options}>
      <button className={css.optionButton} onClick={() => onFeedback("good")}>
        Good
      </button>
      <button
        className={css.optionButton}
        onClick={() => onFeedback("neutral")}
      >
        Neutral
      </button>
      <button className={css.optionButton} onClick={() => onFeedback("bad")}>
        Bad
      </button>
      <button className={css.optionButton} onClick={() => onFeedback("reset")}>
        Reset
      </button>
    </div>
  );
};

export default Options;

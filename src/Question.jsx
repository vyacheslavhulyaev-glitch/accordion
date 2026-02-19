import React from "react";

export function Question({ question, openId, toggleQuestion }) {
  const { id, title, info } = question;

  const isOpen = openId === id;

  const handleToggle = () => {
    toggleQuestion(id);
  };

  return (
    <div className="question">
      <header>
        <h5>{title}</h5>

        <button
          type="button"
          className="question-btn btn"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-controls={`question-panel-${id}`}
        >
          {isOpen ? "-" : "+"}
        </button>
      </header>

      {isOpen && (
        <p id={`question-panel-${id}`}>
          {info}
        </p>
      )}
    </div>
  );
}
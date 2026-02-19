import { useState } from "react";
import { Question } from "./Question";
import data from "./data";

const App = () => {
  const [openId, setOpenId] = useState(null);

  const toggleQuestion = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <main>
      <div className="container">
        <h1>Questions</h1>

        {data.map((question) => (
          <Question
            key={question.id}
            question={question}
            openId={openId}
            toggleQuestion={toggleQuestion}
          />
        ))}
      </div>
    </main>
  );
};

export default App;

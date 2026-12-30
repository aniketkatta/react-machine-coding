
import { useState } from "react";
import { accordionData } from "./component/list";
import "./component/Accordian.css";

function App() {
  const [open, setOpen] = useState([]);

  const handleAccordion = (id) => {
    setOpen((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="app-container">
      <div className="accordion-wrapper">

        <div className="accordion-header">
          <span className="header-tag">LEARN & EXPLORE</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Find answers to common questions about React
            and frontend development.
          </p>
        </div>

        <div className="accordion-list">
          {accordionData?.map((item) => {
            const isOpen = open.includes(item.id);

            return (
              <div
                className={`accordion-item ${isOpen ? "active" : ""}`}
                key={item.id}
              >
                <button
                  className="accordion-question"
                  onClick={() => handleAccordion(item.id)}
                  aria-expanded={isOpen}
                >
                  <span>{item.title}</span>

                  <span className="accordion-icon">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="accordion-content">
                    <p>{item.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="accordion-footer">
          Click on any question to view its answer.
        </div>

      </div>
    </div>
  );
}

export default App;

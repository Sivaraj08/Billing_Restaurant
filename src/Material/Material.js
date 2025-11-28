import React, { useState } from 'react';
import './Stepper.css'; // Import custom CSS for styling

const Stepper = ({ label, description, min = 0, defaultValue = 0, max, inputPosition = "end" }) => {
  const [value, setValue] = useState(defaultValue);

  const increment = () => {
    if (value < max) {
      setValue(value + 1);
    }
  };

  const decrement = () => {
    if (value > min) {
      setValue(value - 1);
    }
  };

  return (
    <div className="stepper">
      <div className="stepper-label">
        <label>{label}</label>
        <span>{description}</span>
      </div>
      <div className={`stepper-controls ${inputPosition}`}>
        <button onClick={decrement} disabled={value <= min} className="stepper-button">−</button>
        <input type="number" value={value} readOnly className="stepper-input"/>
        <button onClick={increment} disabled={value >= max} className="stepper-button">+</button>
      </div>
    </div>
  );
};

const App = () => {
    const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const [selectedDay, setSelectedDay] = useState(null);

  const handleSelect = (day) => {
    setSelectedDay(day);
  }
  

  return (
    <div>
    <div className="stepper-container">
      <Stepper label="Adults" description="Above 18 years" min={0} defaultValue={0} max={150} />
      <Stepper label="Children" description="2-18 years" inputPosition="end" max={150} />
      <Stepper label="Infant" description="0-2 years" inputPosition="end" max={100} />
    </div>
    <div className="date-picker-container">
      <div className="date-picker-scroll">
        {days.map((day) => (
          <div
            key={day}
            className={`date-picker-item ${
              selectedDay === day ? "selected" : ""
            }`}
            onClick={() => handleSelect(day)}
          >
            <div className="date-number">{day}</div>
            <div className="day-name">
              {daysOfWeek[(day - 1) % 7]}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default App;

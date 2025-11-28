import React, { useState, useMemo } from "react";
import './Calen.css';

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date(2024, 7, 29));
  const [selectedTime, setSelectedTime] = useState(null);

  const minDate = new Date("2024-08-29T00:00");
  const maxDate = new Date("2025-03-01T00:00");

  const myLabels = useMemo(() => {
    return [{
      start: '2024-08-29',
      textColor: '#e1528f',
      title: '4 SPOTS'
    }];
  }, []);

  const myInvalid = useMemo(() => {
    return [{
      start: new Date("2024-08-29T08:00").getTime(),
      end: new Date("2024-08-29T13:00").getTime()
    }, {
      start: new Date("2024-08-29T15:00").getTime(),
      end: new Date("2024-08-29T17:00").getTime()
    }, {
      start: new Date("2024-08-29T19:00").getTime(),
      end: new Date("2024-08-29T20:00").getTime()
    }];
  }, []);

  const isTimeInvalid = (date, time) => {
    const datetime = new Date(`${date.toISOString().split('T')[0]}T${time}`).getTime();
    return myInvalid.some(range => datetime >= range.start && datetime < range.end);
  };

  const handleDateClick = (date) => {
    const newDate = new Date(2024, 7, date);
    if (newDate >= minDate && newDate <= maxDate) {
      setSelectedDate(newDate);
    }
  };

  const handleTimeClick = (time) => {
    if (!isTimeInvalid(selectedDate, time)) {
      setSelectedTime(time);
    }
  };

  const renderCalendarDays = () => {
    const daysInMonth = new Date(2024, 8, 0).getDate();
    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const label = myLabels.find(label => new Date(label.start).getDate() === i);
      days.push(
        <div
          key={i}
          className={`calendar-day ${selectedDate.getDate() === i ? "selected" : ""}`}
          onClick={() => handleDateClick(i)}
        >
          {i}
          {label && <span className="spots" style={{ color: label.textColor }}>{label.title}</span>}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <span>August 2024</span>
      </div>
      <div className="calendar-days">{renderCalendarDays()}</div>
      <div className="time-selector">
        <div
          className={`time-slot ${selectedTime === "08:00 AM" ? "selected" : ""} ${isTimeInvalid(selectedDate, "08:00") ? "invalid" : ""}`}
          onClick={() => handleTimeClick("08:00 AM")}
        >
          8:00 AM
        </div>
        <div
          className={`time-slot ${selectedTime === "12:00 PM" ? "selected" : ""} ${isTimeInvalid(selectedDate, "12:00") ? "invalid" : ""}`}
          onClick={() => handleTimeClick("12:00 PM")}
        >
          12:00 PM
        </div>
        <div
          className={`time-slot ${selectedTime === "04:00 PM" ? "selected" : ""} ${isTimeInvalid(selectedDate, "16:00") ? "invalid" : ""}`}
          onClick={() => handleTimeClick("04:00 PM")}
        >
          4:00 PM
        </div>
      </div>
    </div>
  );
};

export default Calendar;

function CalendarPoster() {
  const title = '2026';
  const dateFont = 'Arial';
  const weekendColor = '#f8f9fa';
  const weekdayColor = '#ffffff';
  const titleFont = 'Arial';

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const actualDaysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; // 2026 days
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month) => {
    return new Date(2026, month, 1).getDay();
  };

  const renderMonth = (monthIndex) => {
    const daysCount = actualDaysInMonth[monthIndex];
    const firstDay = getFirstDayOfMonth(monthIndex);
    
    const days = Array.from({ length: daysCount }, (_, i) => {
      const dayNumber = i + 1;
      const dayOfWeek = (firstDay + i) % 7;
      return { dayNumber, dayOfWeek };
    });

    return (
      <div className="month-row">
        <div className="month-label" style={{ fontFamily: titleFont }}>
          {months[monthIndex]}
        </div>
        <div className="days-row">
          {days.map(({ dayNumber, dayOfWeek }, index) => {
            // Color weekends (0 = Sunday, 6 = Saturday)
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const bgColor = isWeekend ? weekendColor : weekdayColor;
            
            return (
              <div
                key={index}
                className={`day-cell ${isWeekend ? 'weekend' : ''}`}
                style={{
                  backgroundColor: bgColor,
                  fontFamily: dateFont
                }}
              >
                <span className="day-number">{dayNumber}</span>
                <span className="day-name">{dayNames[dayOfWeek]}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <style>{`
        @media print {
          .app-container {
            padding: 0;
            background: white;
          }
          .calendar-container {
            box-shadow: none;
            padding: 20px;
          }
          @page {
            size: 48in 36in landscape;
            margin: 0.25in;
          }
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .app-container {
          min-height: 100vh;
          background: #fafafa;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .calendar-container {
          background: white;
          width: 100%;
          height: 100vh;
          padding: 32px;
          display: flex;
          flex-direction: column;
        }

        .calendar-title {
          text-align: center;
          font-size: 96px;
          font-weight: 300;
          letter-spacing: -2px;
          margin-bottom: 32px;
          color: #1a1a1a;
        }

        .months-grid {
          display: flex;
          flex-direction: column;
          gap: 0;
          flex: 1;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          overflow: hidden;
        }

        .month-row {
          display: flex;
          border-bottom: 1px solid #e0e0e0;
          flex: 1;
        }

        .month-row:last-child {
          border-bottom: none;
        }

        .month-label {
          min-width: 180px;
          padding: 24px;
          font-size: 28px;
          font-weight: 500;
          letter-spacing: 0.5px;
          background: #f8f9fa;
          border-right: 1px solid #e0e0e0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2c3e50;
        }

        .days-row {
          display: flex;
          flex: 1;
        }

        .day-cell {
          flex: 1;
          border-right: 1px solid #f0f0f0;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
          gap: 6px;
          transition: background-color 0.2s ease;
        }

        .day-cell:hover {
          background-color: #f8f9fa !important;
        }

        .day-cell:last-child {
          border-right: none;
        }

        .day-number {
          font-size: 36px;
          font-weight: 600;
          color: #1a1a1a;
          line-height: 1;
        }

        .day-name {
          font-size: 16px;
          font-weight: 400;
          letter-spacing: 0.5px;
          color: #6b7280;
          text-transform: uppercase;
        }

        .day-cell.weekend .day-number {
          color: #3b82f6;
        }

        .day-cell.weekend .day-name {
          color: #60a5fa;
        }
      `}</style>

      <div className="calendar-container">
        <div className="calendar-title" style={{ fontFamily: titleFont }}>
          {title}
        </div>
        <div className="months-grid">
          {months.map((_, idx) => renderMonth(idx))}
        </div>
      </div>
    </div>
  );
}

// Mount the calendar into the page immediately
(function () {
  var rootElement = document.getElementById('root');
  if (!rootElement || !window.ReactDOM || !window.React) {
    console.error('CalendarPoster: missing root element or React/ReactDOM');
    return;
  }

  // If React 18 UMD is loaded, use createRoot; otherwise fall back to render
  if (typeof window.ReactDOM.createRoot === 'function') {
    var root = window.ReactDOM.createRoot(rootElement);
    root.render(window.React.createElement(CalendarPoster));
  } else if (typeof window.ReactDOM.render === 'function') {
    window.ReactDOM.render(window.React.createElement(CalendarPoster), rootElement);
  } else {
    console.error('CalendarPoster: ReactDOM has no render/createRoot');
  }
})();

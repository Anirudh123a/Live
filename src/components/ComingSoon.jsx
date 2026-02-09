import React, { useEffect, useState } from "react";
import "./ComingSoon.css";

export default function ComingSoon({ targetDate, onComplete }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const countdown = setInterval(() => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const diff = target - now;

      if (isNaN(target)) {
        console.error("Invalid targetDate:", targetDate);
        clearInterval(countdown);
        return;
      }

      if (diff <= 0) {
        clearInterval(countdown);
        onComplete();
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(countdown);
  }, [targetDate, onComplete]);

  return (
    <div className="comingPage">
      <div className="comingCard">
        <h1 className="comingTitle">🚀 Hackathon Registration</h1>
        <p className="comingSubtitle">
          Registration will open soon. Stay tuned!
        </p>

        <div className="timerGrid">
          <div className="timeBox">
            <h2>{timeLeft.days}</h2>
            <p>Days</p>
          </div>

          <div className="timeBox">
            <h2>{timeLeft.hours}</h2>
            <p>Hours</p>
          </div>

          <div className="timeBox">
            <h2>{timeLeft.minutes}</h2>
            <p>Minutes</p>
          </div>

          <div className="timeBox highlight">
            <h2>{timeLeft.seconds}</h2>
            <p>Seconds</p>
          </div>
        </div>

        <p className="unlockNote">
          ⏳ Registration will unlock automatically after countdown ends.
        </p>
      </div>
    </div>
  );
}

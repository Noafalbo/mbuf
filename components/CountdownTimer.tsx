
import React, { useState, useEffect } from 'react';

const CountdownTimer: React.FC = () => {
  const calculateTimeLeft = () => {
    // Set target date to 2 days from now
    const difference = +new Date().setHours(new Date().getHours() + 48) - +new Date();
    let timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [
    { label: 'ثانية', value: timeLeft.seconds },
    { label: 'دقيقة', value: timeLeft.minutes },
    { label: 'ساعة', value: timeLeft.hours },
    { label: 'يوم', value: timeLeft.days },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
      {timerComponents.map((component, index) => (
        <div key={index} className="bg-slate-700/50 rounded-lg p-3">
          <div className="text-2xl sm:text-3xl font-bold text-white">{component.value.toString().padStart(2, '0')}</div>
          <div className="text-xs sm:text-sm text-gray-400">{component.label}</div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;

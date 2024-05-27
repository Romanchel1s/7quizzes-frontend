import { useEffect, useState } from "react";

import "./Timer.css";

const Timer = () => {
  const [seconds, setSeconds] = useState(120);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const startTimer = async () => {
      while (isActive && isMounted && seconds > 0) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        if (isMounted) {
          setSeconds((prevSeconds) => prevSeconds - 1);
        }
      }

      if (seconds === 0) {
        setIsActive(false);
      }
    };

    if (isActive) {
      startTimer();
    }

    return () => {
      isMounted = false;
    };
  }, [isActive, seconds]);

  // const handleStart = () => {
  //   setIsActive(true);
  // };

  // const handleStop = () => {
  //   setIsActive(false);
  // };

  // const handleReset = () => {
  //   setIsActive(false);
  //   setSeconds(120);
  // };

  return (
    <div className="timer">
      <div className="time">
        {Math.floor(seconds / 60)}:
        {seconds % 60 < 10 ? `0${seconds % 60}` : seconds % 60}
      </div>
    </div>
  );
};

export default Timer;

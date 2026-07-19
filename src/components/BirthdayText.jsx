import { useEffect, useState } from "react";

function BirthdayText() {

  const text = "H appy Birthday Minnie";
  const [showText, setShowText] = useState("");

  useEffect(() => {

    let index = 0;

    const timer = setInterval(() => {

      if (index >= text.length) {
        clearInterval(timer);
        return;
      }

      setShowText((prev) => prev + text.charAt(index));

      index++;

    }, 200);

    return () => clearInterval(timer);

  }, []);

  return (
    <h1 className="birthday-text">
      {showText}
    </h1>
  );
}

export default BirthdayText;
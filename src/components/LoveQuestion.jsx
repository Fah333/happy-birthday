import { useState, useEffect } from "react";
import "./LoveQuestion.css";

// ===== GIF =====
import startGif from "../assets/sticker/gif1.gif";
import sad1 from "../assets/sticker/sti1.jfif";
import sad2 from "../assets/sticker/sti2.jfif";
import sad3 from "../assets/sticker/sti3.jfif";
import sad4 from "../assets/sticker/sti4.jfif";
import sad5 from "../assets/sticker/sti5.jfif";
import sad6 from "../assets/sticker/sti6.jfif";
import sad7 from "../assets/sticker/sti7.jfif";
import sad8 from "../assets/sticker/sti8.gif";
// import forceGif from "../assets/sticker/force.gif";

function LoveQuestion() {

  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [wishText, setWishText] = useState("");

  const wish = "อธิษฐานอ้วน";

  const dislikeData = [
  {
    image: sad7,
    text: "ให้ตอบอีกที 🥺"
  },
  {
    image: sad6,
    text: "อะไรนะอ้วน ให้โอกาสอีกที 😤"
  },
  {
    image: sad2,
    text: "คิดดี ๆ ก่อนกดอีกที 🥹"
  },
  {
    image: sad1,
    text: "เค้าเสียใจแล้วนะ 😭💔"
  },
  {
    image: sad4,
    text: "รอบนี้ต้องกดชอบอย่างเดียว 😤❤️"
  }
];

  function like() {

    setLiked(true);
    setWishText("");

    let index = 0;

    const timer = setInterval(() => {

      if (index < wish.length) {

        setWishText(prev => prev + wish.charAt(index));
        index++;

      } else {

        clearInterval(timer);

      }

    }, 150);

  }

  function dislike() {

  if (count < dislikeData.length + 1) {

    setCount(prev => prev + 1);

  }

}

  function closePopup() {

    setOpen(false);
    setCount(0);
    setLiked(false);
    setWishText("");

  }

  useEffect(() => {

    if (!open) return;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow = "auto";

    };

  }, [open]);

  const current =
  count === 0
    ? {
        image: sad5,
        text: "ชอบมั้ยอ้วน 💖"
      }
    : dislikeData[Math.min(count - 1, dislikeData.length - 1)];

  return (

    <div className="love-box">

      <button
        className="question-btn"
        onClick={() => setOpen(true)}
      >
        💌 ชอบมั้ย
      </button>

      {open && (

        <div className="love-overlay">

          <div className={`love-popup size-${count}`}>

            <button
              className="close"
              onClick={closePopup}
            >
              ✕
            </button>

            {liked ? (

  <>

    <img
      src={sad8}
      className="gif"
      alt=""
    />

    <h1 className="wish-text">
      {wishText}
    </h1>

    <div className="cake">
      🎂
    </div>

    <p>
      หลับตาแล้วขอพรนะ
    </p>

  </>

) : (

  <>

    <img
      src={current.image}
      className="gif"
      alt=""
    />

    <h1>
      {current.text}
    </h1>

    <div className="buttons">

      {count < dislikeData.length && (

        <button
          className="no"
          onClick={dislike}
        >
          💔 ไม่ชอบ
        </button>

      )}

      <button
        className="yes"
        onClick={like}
      >
        ❤️ ชอบ
      </button>

    </div>

  </>

)}

          </div>

        </div>

      )}

    </div>

  );

}

export default LoveQuestion;
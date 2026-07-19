import { useEffect, useState } from "react";
import "./BirthdayCard.css";

function BirthdayCard(){

  const [open, setOpen] = useState(false);


  useEffect(() => {

    if(open){
      document.body.style.overflow = "hidden";
    }else{
      document.body.style.overflow = "auto";
    }


    return () => {
      document.body.style.overflow = "auto";
    };

  }, [open]);


  return (
    <>

      <div 
        className="card"
        onClick={() => setOpen(true)}
      >
        💌
        <h2>Birthday Card</h2>
        <p>กดเพื่อเปิด</p>
      </div>


      {open && (

        <div 
          className="popup-overlay"
          onClick={() => setOpen(false)}
        >

          <div 
            className="popup"
            onClick={(e)=>e.stopPropagation()}
          >

            <button 
              className="close"
              onClick={()=>setOpen(false)}
            >
              ✕
            </button>


            <h1>🎂 Happy Birthday 🎂</h1>

            <p>
              ขอให้วันเกิดปีนี้มีแต่ความสุข 💖<br/>
              สุขภาพแข็งแรง<br/>
              พบเจอแต่สิ่งดี ๆ<br/>
              ขอให้ทุกความฝันเป็นจริง ✨
            </p>

          </div>

        </div>

      )}

    </>
  );
}

export default BirthdayCard;
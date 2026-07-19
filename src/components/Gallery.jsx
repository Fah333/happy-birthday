import { useState } from "react";
import "./Gallery.css";

import img1 from "../assets/gallery/have_a_nice.jpg";
import img2 from "../assets/gallery/have_a_nice2.jpg";
import img3 from "../assets/gallery/customer.jpg";
import img4 from "../assets/gallery/susu.jpg";
import img5 from "../assets/gallery/march.png";

import img6 from "../assets/gallery/anime.jpg";
import img7 from "../assets/gallery/chat.jpg";
import img8 from "../assets/gallery/chat2.jpg";
import img9 from "../assets/gallery/chat3.jpg";
import img10 from "../assets/gallery/coffee_fah.jpg";

import img11 from "../assets/gallery/lego_fah.jpg";
import img12 from "../assets/gallery/have_a_nice2.jpg";
import img13 from "../assets/gallery/lego_fah2.jpg";
import img14 from "../assets/gallery/play_con.jpg";
import img15 from "../assets/gallery/safe.jpg";

import img16 from "../assets/gallery/susu2.jpg";
import img17 from "../assets/gallery/susu3.jpg";
import img18 from "../assets/gallery/threemandown.jpg";
import img19 from "../assets/gallery/threemandown2.jpg";
import img20 from "../assets/gallery/threemandown3.jpg";

import img21 from "../assets/gallery/to_fah.png";
import img22 from "../assets/gallery/to_fah2.jpg";
import img23 from "../assets/gallery/to_fah3.png";
import img24 from "../assets/gallery/to_fah4.png";
import img25 from "../assets/gallery/to_fah5.png";

import img26 from "../assets/gallery/to_fah6.png";
import img27 from "../assets/gallery/to_fah7.png";
import img28 from "../assets/gallery/to_fah8.jpg";
import img29 from "../assets/gallery/to_fah9.png";
import img30 from "../assets/gallery/to_fah10.png";

import img31 from "../assets/gallery/to_fah11.jpg";
import img32 from "../assets/gallery/to_july.jpg";
import img33 from "../assets/gallery/work.jpg";
import img34 from "../assets/gallery/susu_sticker.png";
import img35 from "../assets/gallery/give_rose.jpg";

import img36 from "../assets/gallery/tele_theemandown.png" 
import img37 from "../assets/gallery/photo_tele.jpg"

function Gallery() {

  const [selected, setSelected] = useState(null);

  const memories = [
    {
      cover: img1,
      images: [
        img1
      ],
      date: "19 February 2026",
      title: "รูปแรก 💕",
      story:
        "น่ารักที่สุดเลยอะ น่าจะเป็นรูปแรก ๆ เลยที่อ้วนส่งมา เค้าตกใจมาก น่ารักเป็นบ้า"
    },

    {
      cover: img2,
      images: [
        img3,
        
      ],
      date: "23 February 2026",
      title: "ไปทำงานวันแรก 💼",
      story:
        "เค้าจำได้เยย เค้าไปทำงานวันแรก ตื่นเต้นสุด ๆ อ้วนส่งอันนี้ให้เค้าแบบ ฮึบ ๆๆ สู้ ๆๆ กำลังใจดีมากเลยอะ มีการทำบัตรพนักงานมาให้ด้วย น่ารักสุดๆๆเลยอะ"
    },

    {
      cover: img4,
      images: [
        img4
      ],
      date: "24 February 2026",
      title: "ไปทำงานวันต่อมา 💼",
      story:
        "เป็นวันดีเหมือนเดิมงับส่งกำลังใจมาแต่เช้าเยยย น่ารักมากเลยอะฮึบๆๆๆ สู้ตายยย"
    },

    {
      cover: img5,
      images: [
        img5
      ],
      date: "1 March 2026",
      title: "เดือน March แล้ว",
      story:
        "เป็นเดือนที่ดีมากๆๆ เลยมีอ้วนให้กำลังใจตลอดเป็นช่วงตลอดเลยอะขอบคุณน้าอ้วน"
    },

    {
      cover: img36,
      images: [
        img37
      ],
      date: "14 March 2026",
      title: "เพลงที่ชอบด้วยกัน",
      story:
        "อ้วนส่งมาเค้าเอาไปตั้งสะเลยน่ารักมากกกกกกกก"
    },
    {
      cover: img22,
      images: [
        img22
      ],
      date: "23 March 2026",
      title: "สัมงานหลายแน่ๆเลยอันนี้",
      story:
        "ขอบคุณน้าอ้วน เค้าตื่นเต้นมาจำได้เลยทุดการสัมอะเค้าตื่นเต้นตลอดอะ แล้วกะจะมาบ่นให้อ้วนฟังตลอด  ิ ิ"
    }

    ,
    {
      cover: img23,
      images: [
        img23
      ],
      date: "31 March 2026",
      title: "สัมงานอีกที่นึง หลายที่มากช่วงนั้น",
      story:
        "ใช้ JIB ปะอ้วนที่มันไกลๆๆแล้วเค้ากลับมาแบบอารมณ์เสียอะ เค้ากะจำไม่ได้นะ แต่กำลังใจอ้วนมราตลอดอะ ไม่มีอ้วนเค้าแย่กว่านั้นแน่วันนั้นอะ"
    }
    ,
    {
      cover: img25,
      images: [
        img25
      ],
      date: "1 April 2026",
      title: "เริ่มเดือนใหม่แล้วเย้ๆๆ อ้วนกะไม่พลฃาดที่กะอวยพรเค้าตลอดเลย",
      story:
        "เป็นกำลังที่ดีมากเยยต้นเดือนอ้วนเค้ากะมีตลอดเลยอะน่ารักจังเยยออ้วน ขอบคุรมากๆเลยน้าช่วงนี้เค้าไปสมัครสตาบัคมั้ยนะ"
    }
    ,
    {
      cover: img27,
      images: [
        img27
      ],
      date: "14 April 2026",
      title: "ครบรอบ 2 เดือนแล้ว",
      story:
        "แล้วผ่านมาไวมากช่วงนั้นอะอ้วนแปบเดียวเองอะไวสุดๆๆเลยอะ จุ้บๆๆน้าอ้วน"
    }
    ,
    {
      cover: img27,
      images: [
        img27
      ],
      date: "1 May 2026",
      title: "เดือน May แล้วไวมากเลยอะ",
      story:
        "เดือนที่เท่าไหร่แล้วนะแต่นานอะอ้วนนน ขอบคุณน้าอ้วนที่อญุ่ดเ้วยกันมานานขนาดนี้"
    }

    ,
    {
      cover: img30,
      images: [
        img30
      ],
      date: "5 May 2026",
      title: "เริ่มงาน SSCS วันแรก",
      story:
        "เดือนที่เท่าไหร่แล้วนะแต่นานอะอ้วนนน ขอบคุณน้าอ้วนที่อญุ่ดเ้วยกันมานานขนาดนี้"
    },

    {
      cover: img32,
      images: [
        img32
      ],
      date: "1 July 2026",
      title: "เดือน July ไวมากเลยอะ",
      story:
        "เป็นเดือนที่ดีเหมือนเดิมเลยได้ออกจากงานสตาบัคมะแล้วกะได้พักผ่อนทั้งเดืออะเสาร์อาทิตยืสบายยยย"
    }
  ];

  return (

    <div className="gallery">

      <h1>📸 Our Memories</h1>

      <div className="gallery-grid">

        {memories.map((item, index) => (

          <div
            className="photo"
            key={index}
            onClick={() => setSelected(item)}
          >

            <img
              src={item.cover}
              alt={item.title}
            />

            <p className="photo-date">
              📅 {item.date}
            </p>

          </div>

        ))}

      </div>

      {selected && (

        <div
          className="gallery-overlay"
          onClick={() => setSelected(null)}
        >

          <div
            className="gallery-popup"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-btn"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <h2>{selected.title}</h2>

            <p className="popup-date">
              📅 {selected.date}
            </p>

            <div className="popup-images">

              {selected.images.map((img, index) => (

                <img
                  key={index}
                  src={img}
                  alt={`memory-${index}`}
                  className="popup-gallery-image"
                />

              ))}

            </div>

            <p className="popup-story">
              {selected.story}
            </p>

          </div>

        </div>

      )}

    </div>

  );

}

export default Gallery;
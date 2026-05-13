import { useState, useEffect } from "react";

function CarouselPage() {
  // ✅ First Carousel Images
  const images1 = [
    "https://rukminim1.flixcart.com/fk-p-flap/1000/490/image/bb1addeec928d125.png?q=80",
    "https://rukminim1.flixcart.com/fk-p-flap/1000/490/image/0953c32048824115.png?q=80",
    "https://rukminim1.flixcart.com/fk-p-flap/1000/490/image/1f52ca8af063cc29.png?q=80",
  ];

  // ✅ Second Carousel Images
  const images2 = [
    "https://rukminim2.flixcart.com/fk-p-flap/970/320/image/99c8719e1fd7c020.png?q=80",
    "https://rukminim2.flixcart.com/fk-p-flap/1000/490/image/004adee9af69379b.png?q=80",
    "https://rukminim1.flixcart.com/fk-p-flap/1000/490/image/0953c32048824115.png?q=80",
  ];

  const [current1, setCurrent1] = useState(0);
  const [current2, setCurrent2] = useState(0);

  // 🔄 Auto slide first
  useEffect(() => {
    const interval1 = setInterval(() => {
      setCurrent1((prev) => (prev + 1) % images1.length);
    }, 3000);

    return () => clearInterval(interval1);
  }, []);

  // 🔄 Auto slide second
  useEffect(() => {
    const interval2 = setInterval(() => {
      setCurrent2((prev) => (prev + 1) % images2.length);
    }, 4000);

    return () => clearInterval(interval2);
  }, []);

  return (
    <div className="w-full bg-gray-100 py-2 space-y-6">

      {/* ✅ First Carousel */}
      <div className="relative w-full overflow-hidden bg-white rounded-xl">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${current1 * 100}%)` }}
        >
          {images1.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="w-full h-[220px] md:h-[400px] object-cover flex-shrink-0"
            />
          ))}
        </div>
      </div>
      <br /><br /><br />

      {/* ✅ Second Carousel */}
      <div className="relative w-full overflow-hidden bg-white rounded-xl">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${current2 * 100}%)` }}
        >
          {images2.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="w-full h-[180px] md:h-[300px] object-cover flex-shrink-0"
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default CarouselPage;
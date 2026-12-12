"use client";

import Image from "next/image";
import Link from "next/link";

const brandContent = [
  {
    delayAnimation: "0",
    hoverBg: "#F3DF4D",
    imgHeight: "100px",
    imgName: "man-rock",
    anchor: "man-rock",
    title: "Man Rock",
  },
  {
    delayAnimation: "100",
    hoverBg: "#DF5929",
    imgHeight: "100px",
    imgName: "tdne",
    anchor: "there-does-not-exist",
    title: "There Does Not Exist",
  },
  {
    delayAnimation: "200",
    hoverBg: "#006B5D",
    imgHeight: "100px",
    imgName: "humdinger",
    anchor: "humdinger",
    title: "Humdinger",
  },
  {
    delayAnimation: "300",
    hoverBg: "#F3DF4D",
    imgHeight: "100px",
    imgName: "liquid-gravity",
    anchor: "liquid-gravity",
    title: "Liquid Gravity",
  },
  {
    delayAnimation: "400",
    hoverBg: "#DF5929",
    imgHeight: "100px",
    imgName: "matthews-vineyard",
    anchor: "matthews-vineyard",
    title: "Matthew's Vineyard",
  },
  {
    delayAnimation: "500",
    hoverBg: "#006B5D",
    imgHeight: "100px",
    imgName: "antigua-brewing",
    anchor: "antigua-brewing",
    title: "Antigua Brewing Company",
  },
  {
    delayAnimation: "600",
    hoverBg: "#F3DF4D",
    imgHeight: "100px",
    imgName: "kelsea-sea-canyon-vineyards",
    anchor: "kelsey-sea-canyon",
    title: "Kelsea Sea Canyon Vineyards",
  },
];

const Brand = () => {
  return (
    <div
      className="row justify-content-center"
      style={{ "--bs-gutter-y": "2rem" }}
    >
      {brandContent.map((item, i) => (
        <div
          className="col-6 col-md-5 col-lg-3 d-flex align-items-center"
          key={i}
        >
          {/* <!--Animated Block--> */}
          <div
            className="ptf-animated-block w-100"
            data-aos="fade"
            data-aos-delay={item.delayAnimation}
          >
            {/* <!--Partner Box--> */}
            <Link
              href={`/#on-tap-${item.anchor}`}
              className="ptf-partner-box mx-auto d-block text-decoration-none"
              style={{
                "--ptf-hover-background": item.hoverBg,
                "--ptf-image-height": item.imgHeight,
              }}
            >
              <div className="ptf-partner-box__image">
                <Image
                  width={200}
                  height={200}
                  style={{
                    width: "108px",
                    height: "90px",
                    objectFit: "contain",
                  }}
                  src={`/assets/img/root/on-tap/${item.imgName}.png`}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              <h6 className="ptf-partner-box__title">{item.title}</h6>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Brand;

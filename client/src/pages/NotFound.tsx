import React, { useEffect } from "react";

const Ghost404: React.FC = () => {
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const pageX = window.innerWidth;
      const pageY = window.innerHeight;
      const mouseY = event.pageY;
      const mouseX = event.pageX;

      const yAxis = ((pageY / 2 - mouseY) / pageY) * 300;
      const xAxis = -(mouseX / -pageX) * 100 - 100;

      const eyes = document.querySelector<HTMLElement>(".box__ghost-eyes");
      if (eyes) {
        eyes.style.transform = `translate(${xAxis}%, -${yAxis}%)`;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="box">
      <div className="box__ghost">
        <div className="symbol"></div>
        <div className="symbol"></div>
        <div className="symbol"></div>
        <div className="symbol"></div>
        <div className="symbol"></div>
        <div className="symbol"></div>

        <div className="box__ghost-container">
          <div className="box__ghost-eyes">
            <div className="box__eye-left"></div>
            <div className="box__eye-right"></div>
          </div>
          <div className="box__ghost-bottom">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        <div className="box__ghost-shadow"></div>
      </div>

      <div className="box__description">
        <div className="box__description-container">
          <div className="box__description-title">Whoops!</div>
          <div className="box__description-text">
            It seems like we couldn't find the page you were looking for
          </div>
        </div>

        <a href="/home" className="box__button">
          Go back
        </a>
      </div>

      {/* CSS */}
      <style>{`
        @import url("https://fonts.googleapis.com/css?family=Ubuntu");

        html,
        body {
          background: #28254c;
          font-family: "Ubuntu", sans-serif;
        }
        * {
          box-sizing: border-box;
        }

        .box {
          width: 350px;
          max-height: 600px;
          min-height: 450px;
          background: #332f63;
          border-radius: 20px;
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          padding: 30px 50px;
        }

        .box__ghost {
          padding: 15px 25px 25px;
          position: absolute;
          left: 50%;
          top: 30%;
          transform: translate(-50%, -30%);
        }

        .symbol:nth-child(1) {
          opacity: 0.2;
          animation: shine 4s ease-in-out 3s infinite;
        }
        .symbol:nth-child(1)::before,
        .symbol:nth-child(1)::after {
          content: "";
          width: 12px;
          height: 4px;
          background: #fff;
          position: absolute;
          border-radius: 5px;
          bottom: 65px;
          left: 0;
        }
        .symbol:nth-child(1)::before {
          transform: rotate(45deg);
        }
        .symbol:nth-child(1)::after {
          transform: rotate(-45deg);
        }

        .symbol:nth-child(2) {
          position: absolute;
          left: -5px;
          top: 30px;
          height: 18px;
          width: 18px;
          border: 4px solid #fff;
          border-radius: 50%;
          opacity: 0.2;
          animation: shine 4s ease-in-out 1.3s infinite;
        }

        .symbol:nth-child(3) {
          opacity: 0.2;
          animation: shine 3s ease-in-out 0.5s infinite;
        }
        .symbol:nth-child(3)::before,
        .symbol:nth-child(3)::after {
          content: "";
          width: 12px;
          height: 4px;
          background: #fff;
          position: absolute;
          border-radius: 5px;
          top: 5px;
          left: 40px;
        }
        .symbol:nth-child(3)::before {
          transform: rotate(90deg);
        }
        .symbol:nth-child(3)::after {
          transform: rotate(180deg);
        }

        .symbol:nth-child(4) {
          opacity: 0.2;
          animation: shine 6s ease-in-out 1.6s infinite;
        }
        .symbol:nth-child(4)::before,
        .symbol:nth-child(4)::after {
          content: "";
          width: 15px;
          height: 4px;
          background: #fff;
          position: absolute;
          border-radius: 5px;
          top: 10px;
          right: 30px;
        }
        .symbol:nth-child(4)::before {
          transform: rotate(45deg);
        }
        .symbol:nth-child(4)::after {
          transform: rotate(-45deg);
        }

        .symbol:nth-child(5) {
          position: absolute;
          right: 5px;
          top: 40px;
          height: 12px;
          width: 12px;
          border: 3px solid #fff;
          border-radius: 50%;
          opacity: 0.2;
          animation: shine 1.7s ease-in-out 7s infinite;
        }

        .symbol:nth-child(6) {
          opacity: 0.2;
          animation: shine 2s ease-in-out 6s infinite;
        }
        .symbol:nth-child(6)::before,
        .symbol:nth-child(6)::after {
          content: "";
          width: 15px;
          height: 4px;
          background: #fff;
          position: absolute;
          border-radius: 5px;
          bottom: 65px;
          right: -5px;
        }
        .symbol:nth-child(6)::before {
          transform: rotate(90deg);
        }
        .symbol:nth-child(6)::after {
          transform: rotate(180deg);
        }

        .box__ghost-container {
          background: #fff;
          width: 100px;
          height: 100px;
          border-radius: 100px 100px 0 0;
          position: relative;
          margin: 0 auto;
          animation: upndown 3s ease-in-out infinite;
        }

        .box__ghost-eyes {
          position: absolute;
          left: 50%;
          top: 45%;
          height: 12px;
          width: 70px;
        }

        .box__eye-left,
        .box__eye-right {
          width: 12px;
          height: 12px;
          background: #332f63;
          border-radius: 50%;
          position: absolute;
        }

        .box__eye-left {
          left: 0;
        }
        .box__eye-right {
          right: 0;
        }

        .box__ghost-bottom {
          display: flex;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
        }
        .box__ghost-bottom div {
          flex-grow: 1;
          position: relative;
          top: -10px;
          height: 20px;
          border-radius: 100%;
          background-color: #fff;
        }
        .box__ghost-bottom div:nth-child(2n) {
          top: -12px;
          border-top: 15px solid #332f63;
          background: transparent;
        }

        .box__ghost-shadow {
          height: 20px;
          box-shadow: 0 50px 15px 5px #3b3769;
          border-radius: 50%;
          margin: 0 auto;
          animation: smallnbig 3s ease-in-out infinite;
        }

        .box__description {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
        }
        .box__description-container {
          color: #fff;
          width: 200px;
          font-size: 16px;
          margin: 0 auto;
        }
        .box__description-title {
          font-size: 24px;
          letter-spacing: 0.5px;
        }
        .box__description-text {
          color: #8c8aa7;
          line-height: 20px;
          margin-top: 20px;
        }

        .box__button {
          display: block;
          background: #ff5e65;
          border-radius: 50px;
          height: 50px;
          text-align: center;
          text-decoration: none;
          color: #fff;
          line-height: 50px;
          font-size: 18px;
          padding: 0 70px;
          margin-top: 25px;
          transition: background 0.5s ease;
          position: relative;
          overflow: hidden;
        }
        .box__button::before {
          content: "";
          position: absolute;
          width: 20px;
          height: 100px;
          background: #fff;
          bottom: -25px;
          left: 0;
          border: 2px solid #fff;
          transform: translateX(-50px) rotate(45deg);
          transition: transform 0.5s ease;
        }
        .box__button:hover {
          background: transparent;
          border: 1px solid #fff;
        }
        .box__button:hover::before {
          transform: translateX(250px) rotate(45deg);
        }

        @keyframes upndown {
          0% {
            transform: translateY(5px);
          }
          50% {
            transform: translateY(15px);
          }
          100% {
            transform: translateY(5px);
          }
        }
        @keyframes smallnbig {
          0% {
            width: 90px;
          }
          50% {
            width: 100px;
          }
          100% {
            width: 90px;
          }
        }
        @keyframes shine {
          0% {
            opacity: 0.2;
          }
          25% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.2;
          }
          100% {
            opacity: 0.2;
          }
        }
      `}</style>
    </div>
  );
};

export default Ghost404;

import React, { useState } from 'react';
import './styles.css';

function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [imagesShown, setImagesShown] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });

  const handleEnvelopeClick = () => {
    setEnvelopeOpen(true);
  };

  const handleYesClick = () => {
    setConfettiKey((key) => key + 1);
    if (!imagesShown) {
      setImagesShown(true);
    }
  };

  return (
    <div className={`page ${envelopeOpen ? 'envelope-opened' : ''}`}>
      {!envelopeOpen ? (
        <div className="envelope-container" onClick={handleEnvelopeClick}>
          <div className="envelope">
            <div className="envelope-back"></div>
            <div className="envelope-front">
              <div className="envelope-flap"></div>
            </div>
          </div>
          <p className="envelope-hint">Click to open 💌</p>
        </div>
      ) : (
        <div className="proposal-container">
          <div className="proposal-card">
            <h1>Will You Be My Valentine?</h1>
            {imagesShown && (
              <div className="photo-fan">
                <img
                  src="/images/Kendra.jpeg"
                  alt="Kendra enjoying dessert"
                  className="photo-fan-image photo-fan-image-1"
                />
                <img
                  src="/images/couple-photo.jpg.jpeg"
                  alt="A special memory of us together"
                  className="photo-fan-image photo-fan-image-2"
                />
                <img
                  src="/images/Ryan.jpeg"
                  alt="Ryan enjoying dessert"
                  className="photo-fan-image photo-fan-image-3"
                />
              </div>
            )}
            <p className="proposal-note">
              From the moment you walked into my life, everything changed. You make the ordinary feel magical, the hard days easier, and the good days unforgettable.
              <br />
              Loving you feels effortless, and choosing you feels natural. Every laugh, every late-night conversation, every quiet moment — they all lead me back to one simple truth:
              <br />
              I want to keep choosing you.
            </p>
            <div className="button-container">
              <button 
                className="yes-button"
                onClick={handleYesClick}
              >
                Yes! 💖
              </button>
              <button
                className="no-button"
                onMouseEnter={() => {
                  const randomX = (Math.random() - 0.5) * 260;
                  const randomY = (Math.random() - 0.5) * 140;
                  setNoOffset({ x: randomX, y: randomY });
                }}
                style={{ transform: `translate(${noOffset.x}px, ${noOffset.y}px)` }}
              >
                No
              </button>
            </div>
          </div>

          {confettiKey > 0 && (
            <div className="confetti-container" aria-hidden="true">
              {Array.from({ length: 120 * confettiKey }).map((_, index) => {
                const randomLeft = Math.random() * 100; // 0–100%
                const randomDelay = Math.random() * 0.7; // 0–0.7s
                const randomDuration = 1.8 + Math.random() * 1.2; // 1.8–3.0s
                const randomX = -40 + Math.random() * 80; // -40vw to 40vw

                return (
                  <div
                    key={index}
                    className="confetti-piece"
                    style={{
                      left: `${randomLeft}%`,
                      animationDelay: `${randomDelay}s`,
                      animationDuration: `${randomDuration}s`,
                      '--confetti-x': `${randomX}vw`,
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;



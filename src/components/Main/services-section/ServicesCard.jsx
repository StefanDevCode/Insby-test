import React, { useState, useEffect, useRef } from "react";
import "./ServicesCard.css";

const ServiceCard = ({ service, disableOverlay }) => {
  const [showOverlay, setShowOverlay] = useState(false);
  const cardRef = useRef(null);

  // Klik van kartice → zatvori overlay
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setShowOverlay(false);
      }
    };
    if (showOverlay) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showOverlay]);

  const toggleOverlay = () => {
    if (!disableOverlay) {
      setShowOverlay(!showOverlay);
    }
  };

  return (
    <div className="service-card-wrapper" ref={cardRef} onClick={toggleOverlay}>
      <div className="service-card">
        <img src={service.src} alt={service.title} />

        {/* Naslov prikazuj samo kad overlay NIJE otvoren */}
        {!showOverlay && <h3>{service.title}</h3>}
      </div>

      {showOverlay && (
        <div className="service-overlay">
          <div className="service-overlay-content">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <button className="service-btn">Learn more</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;

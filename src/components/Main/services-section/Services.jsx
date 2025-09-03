import React from "react";
import "./Services.css";
import paw from "../../../assets/pictures/Paws/coloredPaws.png";

import { servicesLeft, adoptionService } from "./ServicesData";
import ServiceCard from "./ServicesCard"; //koristi overlay karticu

const Services = () => {
  return (
    <section className="main-sections">
      <div className="services-section-container container">
        {/* Header */}
        <div className="service-header align-items-center">
          <div className="service-image">
            <img src={paw} alt="paw print" />
          </div>
          <h2 className="section-title">Services</h2>
        </div>

        {/* Services Grid */}
        <div className="services-grid-products tight-grid">
          <div className="container my-5">
            <div className="row g-3 align-items-stretch">
              {/* Leva strana */}
              <div className="col-md-8">
                <div className="row g-3">
                  {servicesLeft.map((service) => (
                    <div className="col-6" key={service.id}>
                      <ServiceCard service={service} /> {/*  overlay */}
                    </div>
                  ))}
                </div>
              </div>

              {/* Desna strana */}
              <div className="col-md-4 adoption-col">
                <ServiceCard
                  service={adoptionService}
                  disableOverlay={true} // adoption bez overlaya
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

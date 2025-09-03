import React from "react";
import "./Team.css"; //

import teamMembers from "./TeamMembers";
import { socialIcons } from "./SocialIcons";
import paw from "../../../assets/pictures/Paws/coloredPaws.png";

const Team = () => {
  return (
    <section className="main-sections container">
      {/* Header */}
      <div className="team-header align-items-center mb-4">
        <div className="team-image-container">
          <img src={paw} alt="paw print" />
        </div>
        <h2 className="section-title">Our Team</h2>
      </div>

      {/* Team Members */}
      <div className="row g-4 text-center text-lg-start">
        {teamMembers.map((member) => (
          <div key={member.id} className="col-6 col-lg-3 team-member">
            <img
              src={member.img}
              className="img-fluid rounded"
              alt={member.name}
            />
            <h5 className="mt-2">{member.name}</h5>
            <p className="text-muted">{member.role}</p>
            <div className="social-icons">
              {socialIcons.map((icon, index) => (
                <img key={index} src={icon} alt="social icon" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;

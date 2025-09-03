import React from "react";
import "./About.css";
import paw from "../../../assets/pictures/Paws/coloredPaws.png";
import AboutImg from "../../../assets/pictures/About us/About.png";

const About = () => {
  return (
    <section className="main-sections">
      <div className="container">
        {/* Header */}
        <div className="about-header align-items-center">
          <div className="about-image">
            <img src={paw} alt="paw print" />
          </div>
          <h2 className="section-title">About Us</h2>
        </div>

        {/* Content */}
        <div className="about-content-container row-border">
          <div className="row about-content align-items-start">
            {/* Left side (text) */}
            <div className="col-lg-7 about-text">
              <p>
                At Paws n’ Play, our journey began with a simple yet profound
                love for animals. Inspired by the unwavering companionship and
                joy they bring to our lives, we embarked on a mission to create
                a haven where pets and their owners alike could experience
                unparalleled happiness and care.
              </p>
              <p>
                Driven by our passion for animal welfare, we hand-select each
                product and service with meticulous attention to quality and
                sustainability. From nutritious food and enriching toys to
                expert grooming and healthcare, every offering is carefully
                curated to meet the unique needs of our beloved furry friends.
              </p>
              <p>
                But our commitment doesn't end there. We're dedicated to
                fostering a community that celebrates the bond between pets and
                their human companions. Through educational resources,
                compassionate support, and memorable experiences, we strive to
                empower pet owners to provide the best possible care for their
                furry family members.
              </p>
              <p>
                At Paws n’ Play, customer satisfaction isn't just a goal – it's
                our guiding principle. We go above and beyond to ensure every
                interaction leaves tails wagging and hearts smiling. From
                personalized recommendations to attentive service, we're here to
                make your journey with your pet as joyful and fulfilling as
                possible. Join us in our mission to create a world where every
                pet is cherished, every need is met, and every tail wags with
                happiness. Welcome to Paws n’ Play, where pets are family, and
                love knows no bounds.
              </p>
            </div>

            {/* Right side (images) */}
            <div className="col-lg-5 about-images text-center d-none d-lg-block">
              <div className="position-relative">
                <img
                  src={AboutImg}
                  alt="Cat with cake"
                  className="img-fluid rounded about-main-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

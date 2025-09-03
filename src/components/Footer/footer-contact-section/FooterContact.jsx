import React from "react";
import "./FooterContact.css";
import chatIcon from "../../../assets/pictures/Contact icons/Chat icon.png";
import emailIcon from "../../../assets/pictures/Contact icons/Email icon.png";
import locationIcon from "../../../assets/pictures/Contact icons/Location icon.png";
import phoneIcon from "../../../assets/pictures/Contact icons/Phone icon.png";

const FooterContact = () => {
  return (
    <div className="footer-section-one-contact-form">
      <div className="container">
        {/* Header */}
        <div className="footer-header align-items-center mb-4">
          <div className="svg-paw-image">
            <svg
              width="28"
              height="25"
              viewBox="0 0 28 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.78088 0.459961C6.44088 0.459961 7.62488 0.663961 7.62488 2.28896C7.62488 3.91396 6.45288 4.53896 5.78088 4.53896C5.10888 4.53896 4.07788 3.90096 4.07788 2.28896C4.07788 0.675961 5.21088 0.459961 5.78088 0.459961ZM2.15588 2.49996C2.81588 2.49996 3.99988 2.70296 3.99988 4.32796C3.99988 5.95296 2.82788 6.57796 2.15588 6.57796C1.48388 6.57796 0.452881 5.94096 0.452881 4.32796C0.452881 2.71596 1.58588 2.49996 2.15588 2.49996ZM11.9999 2.28896C11.9999 0.663961 10.8159 0.460961 10.1559 0.460961C9.58588 0.460961 8.45288 0.675961 8.45288 2.28896C8.45288 3.90096 9.48388 4.53896 10.1559 4.53896C10.8279 4.53896 11.9999 3.91396 11.9999 2.28896ZM13.7029 2.49996C14.3629 2.49996 15.5469 2.70296 15.5469 4.32796C15.5469 5.95296 14.3749 6.57796 13.7029 6.57796C13.0309 6.57796 11.9999 5.94096 11.9999 4.32796C11.9999 2.71596 13.1329 2.49996 13.7029 2.49996ZM12.9839 10.469C12.9839 7.54696 11.0939 5.01596 7.99988 5.01596C4.90588 5.01596 3.04688 7.48396 3.04688 10.469C3.04688 12.953 6.00788 12.953 7.99288 12.953H7.99988C10.2029 12.953 12.9839 12.875 12.9839 10.469ZM14.1559 14.547C14.8159 14.547 15.9999 14.75 15.9999 16.375C15.9999 18 14.8279 18.625 14.1559 18.625C13.4839 18.625 12.4529 17.987 12.4529 16.375C12.4529 14.762 13.5859 14.547 14.1559 14.547ZM19.6249 14.336C19.6249 12.711 18.4409 12.508 17.7809 12.508C17.2109 12.508 16.0779 12.723 16.0779 14.336C16.0779 15.948 17.1089 16.586 17.7809 16.586C18.4529 16.586 19.6249 15.961 19.6249 14.336ZM22.1559 12.508C22.8159 12.508 23.9999 12.711 23.9999 14.336C23.9999 15.961 22.8279 16.586 22.1559 16.586C21.4839 16.586 20.4529 15.948 20.4529 14.336C20.4529 12.723 21.5859 12.508 22.1559 12.508ZM27.5469 16.375C27.5469 14.75 26.3629 14.547 25.7029 14.547C25.1329 14.547 23.9999 14.762 23.9999 16.375C23.9999 17.987 25.0309 18.625 25.7029 18.625C26.3749 18.625 27.5469 18 27.5469 16.375ZM19.9999 17.063C23.0939 17.063 24.9839 19.593 24.9839 22.516C24.9839 24.922 22.2039 25 19.9999 25H19.9919C18.0079 25 15.0469 25 15.0469 22.516C15.0469 19.531 16.9069 17.063 19.9999 17.063Z"
                fill="white"
              />
            </svg>
          </div>
          <h2 className="section-title-footer">Get in touch</h2>
        </div>

        <div className="footer-contact">
          <div className="row g-5 align-items-center">
            {/* Contact Form */}
            <div className="col-lg-6 order-2 order-md-1">
              <form
                className="contact-form py-5 px-3 rounded bg-light"
                action={"/#"}
              >
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="first-name">First name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="First name"
                      required
                      id="first-name"
                      name="first-name"
                      autoComplete="given-name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="last-name">Last name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Last name"
                      id="last-name"
                      name="last-name"
                      autoComplete="family-name"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="you@company.com"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="message-text-area">Message</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      id="message-text-area"
                      name="messege-text-area"
                      required
                    ></textarea>
                  </div>
                  <div className="col-12 d-flex align-items-center">
                    <input
                      type="checkbox"
                      className="me-2 checkbox-custom"
                      id="checkxob-agreement"
                      name="checkxob-agreement"
                      required
                    />
                    <span className="span-privacy-policy">
                      You agree to our friendly <a href="#">privacy policy</a>.
                    </span>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn-send-message w-100">
                      Send message
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="col-lg-6 order-1 order-md-2">
              <div className="row g-4 contact-info">
                <div className="col-6 ">
                  <img src={emailIcon} alt="" />
                  <h5>Email</h5>
                  <p>Our friendly team is here to help.</p>
                  <a href="mailto:hello@pawsnplay.com">hello@pawsnplay.com</a>
                </div>
                <div className="col-6">
                  <img src={chatIcon} alt="" />
                  <h5>Live chat</h5>
                  <p>Our friendly team is here to help.</p>
                  <a href="#">Start new chat</a>
                </div>
                <div className="col-6">
                  <img src={locationIcon} alt="" />
                  <h5>Office</h5>
                  <p>Come say hello at our office HQ.</p>
                  <p>123, Yaya Abatan st, Ogba Lagos.</p>
                </div>
                <div className="col-6">
                  <img src={phoneIcon} alt="" />
                  <h5>Phone</h5>
                  <p>Mon–Fri from 8am to 5pm.</p>
                  <a href="tel:+234901234384">+234 901234 384</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterContact;

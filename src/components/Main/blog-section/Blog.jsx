import React, { useEffect } from "react";
import "./Blog.css";
import paw from "../../../assets/pictures/Paws/coloredPaws.png";
import playVideoImg from "../../../assets/pictures/Play video image/PlayVideo.png";

const Blog = () => {
  useEffect(() => {
    const modal = document.getElementById("videoModal");
    const iframe = modal.querySelector("iframe");

    const handleHide = () => {
      // resetujemo src da bi se video pauzirao
      iframe.src = iframe.src;
    };

    modal.addEventListener("hidden.bs.modal", handleHide);

    return () => {
      modal.removeEventListener("hidden.bs.modal", handleHide);
    };
  }, []);

  return (
    <section className="main-sections">
      <div className="container">
        {/* Header */}
        <div className="blog-header align-items-center mb-4">
          <div className="blog-image-container">
            <img src={paw} alt="paw print" />
          </div>
          <h2 className="section-title">Blog</h2>
        </div>

        {/* Content */}
        <div className="row align-items-start g-4">
          {/* Left side (Text) */}
          <div className="col-lg-7 blog-content">
            <h3 className="blog-milestone">Milestone: 20,000 Pets Treated</h3>
            <hr />
            <p>
              Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat
              mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu
              quis fusce augue enim. Quis at habitant diam at. Suscipit
              tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum
              molestie aliquet sodales id est ac volutpat. Eget quis mi enim,
              leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat
              lectus velit, sed auctor. Porttitor fames arcu quis fusce augue
              enim. Quis at habitant diam at. Suscipit tristique risus, at
              donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet
              sodales id est ac volutpat.
            </p>
            <h4>Renewed target</h4>
            <p>
              Pharetra morbi libero id aliquam elit massa integer tellus. Quis
              felis aliquam ullamcorper porttitor. Pulvinar ullamcorper sit
              dictumst ut eget a, elementum eu. Maecenas est morbi mattis id in
              ac.
            </p>
            <button className="btn-read-more">Read more</button>
          </div>

          {/* Right side (Video / Image) */}
          <div className="col-lg-5 blog-image text-center">
            <div className="video-thumbnail position-relative">
              <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal">
                <img
                  src={playVideoImg}
                  alt="Dog with toys"
                  className="img-fluid rounded"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Modal with video */}
        <div
          className="modal fade"
          id="videoModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content bg-dark">
              {/* Header with close button */}
              <div className="modal-header border-0">
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe
                    src="https://www.youtube.com/embed/_Rmem_59NI0"
                    title="YouTube video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;

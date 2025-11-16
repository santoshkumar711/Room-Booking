import React from 'react'

const Home = () => {
  return (
    <div id="carouselExample" className= "carousel slide" data-bs-ride="carousel">

      <div className= "carousel-inner">

        <div className= "carousel-item active">
          <img
            src="/hotel-photo1.jpg"
            className= "d-block w-100"
            style={{ height: "650px", objectFit: "cover" }}
            alt="Slide 1"
          />
        </div>

        <div className= "carousel-item">
          <img
            src="/hotel-photo2.jpg"
            className= "d-block w-100"
            style={{ height: "650px", objectFit: "cover" }}
            alt="Slide 2"
          />
        </div>

        <div className= "carousel-item">
          <img
            src="/hotel-photo3.jpg"
            className= "d-block w-100"
            style={{ height: "650px", objectFit: "cover" }}
            alt="Slide 3"
          />
        </div>

        <div className= "carousel-item">
          <img
            src="/hotel-photo4.jpg"
            className= "d-block w-100"
            style={{ height: "650px", objectFit: "cover" }}
            alt="Slide 4"
          />
        </div>

      </div>

      {/* Previous Button */}
      <button
        className= "carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className= "carousel-control-prev-icon" aria-hidden="true"></span>
        <span className= "visually-hidden">Previous</span>
      </button>

      {/* Next Button */}
      <button
        className= "carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className= "carousel-control-next-icon" aria-hidden="true"></span>
        <span className= "visually-hidden">Next</span>
      </button>

    </div>
  );
};

export default Home;

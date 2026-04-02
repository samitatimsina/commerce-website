import React from 'react'
import ProfilePic from '../Assets/john-doe-image.png';
import { AiFillStar } from "react-icons/ai";

const Testimonials = () => {
  return (
    <div className="work-section-wrapper">
        <div className="work-section-top">
            <p className="primary-subheading">Testimonials</p>
            <h1 className="primary-heading">What are they saying?</h1>
            <p className="primary-text">
                lorem
            </p>
        </div>
        <div className="testimonial-section-botttom">
            <img src={ ProfilePic } alt=""/>
            <p>
                hello
            </p>
            <div className="testimonials-stars-container">
            </div>
              <AiFillStar /> 
              <AiFillStar /> 
              <AiFillStar /> 
              <AiFillStar /> 
              <AiFillStar />  
        </div>
        <h2>Johncena</h2>
    </div>
  );
};

export default Testimonials;
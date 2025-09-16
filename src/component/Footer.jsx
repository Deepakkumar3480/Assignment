import React from "react";

const Footer = () => {
  return (
    <div className="w-full h-70 absolute bottom-0 left-0 flex flex-col bg-white p-18">
      <div className="flex w-full justify-around">
        <div>
          <div>
            <img
              src="https://www.empireblue.in/_next/image?url=%2Flogo1.png&w=1920&q=75"
              alt=""
              width={150}
              height={150}
            />
          </div>
          <div className="w-60">
            <p>
              Providing clean and safe water solutions for a healthier tomorrow.
              Our commitment to quality and innovation makes us the trusted
              choice in water treatment.
            </p>
          </div>
          <div></div>
        </div>
        <div>
          <h2>Quick Links</h2>
          <ul>
            <li>About us</li>
            <li>Our services</li>
            <li>Latest News</li>
          </ul>
        </div>
        <div>
          <h2>Our services</h2>
          <ul>
            <li>Water testing</li>
            <li>Water Purification</li>
            <li>Water treatment</li>
            <li>Expert Consulation</li>
          </ul>
        </div>
        <div className="flex flex-col">
          <h2>Contact us</h2>
          <span>Empire Blue Pvt. Ltd.</span>
          <span> Chhindwara, Madhya Pradesh </span>
          <span>India</span>
          <p>+91 8867268719</p>
          <a href="">
            <span>info@empireblue.in</span>
          </a>{" "}
        </div>
      </div>
      <br />
      <div className="">
        <hr />
      </div>
      <div></div>
    </div>
  );
};

export default Footer;

import React from "react";
const Homepageupper = () => {
  return (
    // <div className="h-full w">
      <div className="bg-[#E4E9ED] w-[1120px] h-[619px] mt-[80px] flex shadow-2xl shadow-blue-300 rounded-[50px]">
        <div className="w-[50%] mt-[90px]">
          <img
            src="https://www.empireblue.in/_next/image?url=%2Fcan1.png&w=1920&q=75"
            alt=""
          />
        </div>
        <div className="w-[50%] p-8 relative">
          <div className="w-[70%] mt-6">
            <img
              src="https://www.empireblue.in/_next/image?url=%2Fimage.png&w=1920&q=75"
              alt=""
            />
          </div>
          <div className="mt-5">
            <h1 className="text-5xl font-bold">
              World's <span className="text-blue-800">First Non-Expiry</span>{" "}
              Water
            </h1>
            <p className="text-gray-800 mt-4 text-xl">
              Empire Blue Pvt. Ltd. We prioritize health, innovation, and
              sustainability we are committed to seating new industry standards
              and providing a safe, reliable and beneficial hydration solution
              for people worldwide.
            </p>
          </div>
          <div className="">
            <button className="bg-blue-900 py-3 px-6 text-2xl text-white font-semibold rounded-4xl absolute right-50 bottom-30">Contact Us</button>
          </div>
        </div>
      </div>
    // </div>
  );
};

export default Homepageupper;

import React from "react";

const Homesecondportion = () => {
  return (
    <div className=" w-[80%] h-full flex justify-center">
      <div className="w-[60%] flex flex-col justify-center  mt-6">
        <div className=" ">
          <h1 className="text-6xl p-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-green-400 font-bold">About Us</h1>
        </div>
        <div>
          <p className="text-2xl mb-2">
            Empire Blue Pvt. Ltd. Established July 2025 Based on Chhindwara
            Madhya Pradesh is a pioneering company in the bottled water industry
            recognized as the world's first manufacturer of non-expiry bacteria
            free water bottles.
          </p>
          <p className="text-2xl my-6">
            Our mission is to revolutionize the way people consume water by
            ensuring purity, longevity, and health benefits in every drop.
          </p>
        </div>
        <div>
          <button className="text-2xl py-3 px-6 bg-blue-900 rounded-2xl text-white">Learn More</button>
        </div>
      </div>
      <div className="w-[40%] flex items-center justify-center ">
        <img
          src="https://www.empireblue.in/_next/image?url=%2Fabout.jpeg&w=1920&q=75"
          alt=""
          className="w-[95%] h-[75%] rounded-4xl border-6 border-white"
        />
      </div>
    </div>
  );
};

export default Homesecondportion;

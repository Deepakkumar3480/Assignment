import React from "react";

const Homesixthportion = () => {
  return (
    <div className="w-full h-screen  relative py-12 px-8 mt-12 mx-auto flex justify-center mb-12">
      <div className="h-[1200px] w-[80%] shadow-2xl rounded-4xl bg-[url('https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg')] bg-cover">
        <div className="w-[80%] h-full py-24 mx-auto">
          <div className="absolute -top-8 left-0 right-0 w-full z-25">
            <svg
              class="w-full h-[140px] sm:h-[280px] transform scale-y-[-1] mt-12 sm:mt-0"
              viewBox="0 0 1440 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0  C320,320 1120,320 1440,0"
                stroke="#fff"
                stroke-width="16"
                fill="none"
              ></path>
              <path
                d="M0,0  C320,320 1120,320 1440,0  L1440,480 L0,480 Z"
                fill="#D7E0E7"
                filter="drop-shadow(0px -5px 10px rgba(0, 84, 231, 0.1))"
              ></path>
            </svg>
          </div>
          <div className="mb-12">
            <h2 className="text-center text-blue-700 mt-5 text-5xl font-bold">
              <span className="">Health </span>
              <span className="bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
                Benefits
              </span>
              <p className="text-2xl text-gray-800 text-center font-semibold mt-4">
                Discover the key nutrients and their powerful effects on your
                health
              </p>
            </h2>
          </div>
          <div className="absolute w-[76.6%] h-full">
            <div className="absolute top-8 -left-18 w-80 rounded-md p-5">
              <h3 className="font-bold text-2xl text-blue-800 mb-2">
                Anthoxanthin
              </h3>
              <h6 className="text-blue-700">Healthy Bone</h6>
              <p>
                Antioxidant properties beneficial for cancer treatment and heart
                health. Improves blood flow and reduces oxidative stress.
              </p>
            </div>
            <div className="absolute top-8 right-26 w-80 rounded-md p-5">
              <h3 className="font-bold text-2xl text-blue-800 mb-2">
                Chlorophyll
              </h3>
              <h6 className="text-blue-700">Healthy Lungs</h6>
              <p>
                Strengthens the immune system and helps block cancer-causing
                chemicals. Aids in weight loss and lowers cholesterol levels.
              </p>
            </div>
            <div className="absolute bottom-8 right-26 w-80 rounded-md p-5">
              <h3 className="font-bold text-2xl text-blue-800 mb-2">
                Carotenoids
              </h3>
              <h6 className="text-blue-700 mt-2">Healthy Bone</h6>
              <p>
                Essential for vitamin A production supporting immune health.
                Reduces inflammation and promotes eye health while aiding hair
                growth.
              </p>
            </div>
            <div className="absolute bottom-8 -left-18 w-80 rounded-md p-5">
              <h3 className="font-bold text-2xl text-blue-800 mb-2">
                Lycopene
              </h3>
              <h6 className="text-blue-700">Healthy Heart</h6>
              <p>
                Powerful antioxidant that reduces oxidative damage and
                inflammation. Protects against various cancers and supports
                heart health.
              </p>
            </div>
            <div className="absolute -bottom-46 left-[30%] w-80 rounded-md p-5">
              <h3 className="font-bold text-2xl text-blue-800 mb-2">
                Anthocyanin
              </h3>
              <h6 className="text-blue-700">Healthy Brains</h6>
              <p>
                Lowers blood pressure and reduces the risk of heart disease.
                Protects brain function and may slow cancer growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homesixthportion;

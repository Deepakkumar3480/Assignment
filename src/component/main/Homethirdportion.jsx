import React from "react";

const Homethirdportion = () => {
  return (
    <div className="w-full h-[60vh] flex justify-center mb-28">
      <div className="w-[80%] h-[90%] flex justify-center border-2 border-white p-6 rounded-4xl shadow-2xl">
        <div className="w-[40%]">
          <h2 className="text-4xl">Current Situation</h2>
          <p className="text-xl">
            Approximately 2.2 billion people do not have access to safe drinking
            water and 3.5 billion people do not have access to clean drinking
            water. This problem is increasing due to the rapidly increasing
            population. Poor water management has further aggravated the crisis.
          </p>
          <p className="text-xl">
            The top countries facing severe water crisis include Lebanon,
            Pakistan, Afghanistan, Syria, Yemen, and Ethiopia.{" "}
          </p>
        </div>
        <div className="w-[15%] h-[15%] relative flex items-center justify-center">
          <div className="absolute top-20 bg-blue-400/20 animate-pulse rounded-full">
            {" "}
            <img
              src="https://www.empireblue.in/_next/image?url=%2Fwater-droplet.png&w=3840&q=75"
              alt=""
              className="animate-bounce object-contain opacity-80 "
               style={{ animationDuration: '5s' }}
            />
          </div>
        </div>
        <div className="w-[40%]">
          <h2 className="text-4xl text-end font-bold">Health Impact of</h2>
          <h2 className="text-4xl text-end font-bold"> contaminated water</h2>
          <p className="text-xl text-end">
            Every 33 seconds a person dies from heart disease across the
            worldwide and around 26,300 people die from cancer every day.
          </p>
          <p className="text-xl text-end">
            Contaminated water releases harmful bacteria and micro plastics
            which is lead to health problems like cancer and also cause high
            blood pressure and heart problems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Homethirdportion;

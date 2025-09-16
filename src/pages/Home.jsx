import React from "react";
import Homepageupper from "../component/main/Homepageupper";
import Homesecondportion from "../component/main/Homesecondportion";
import Homethirdportion from "../component/main/Homethirdportion";
import Homefourthportion from "../component/main/Homefourthportion";
import HomefifthPortion from "../component/main/HomefifthPortion";
import Homesixthportion from "../component/main/Homesixthportion";

const Home = () => {
  return (
    <div className="h-full w-full  flex flex-col">
      <div className="relative h-full flex flex-col justify-center items-center rounded-b-[40%] border-b-4 border-white overflow-clip">
        <Homepageupper />
      </div>
      <div className="w-full h-full flex item-center justify-center">
        <Homesecondportion/>
      </div>
      
        <Homethirdportion/>
        <Homefourthportion/>
        <HomefifthPortion/>
        <div className="w-full h-[240vh]">
            <Homesixthportion/>
        </div>

    </div>
  );
};

export default Home;

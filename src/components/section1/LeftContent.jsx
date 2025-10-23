import React from "react";
import "remixicon/fonts/remixicon.css";

const LeftContent = () => {
  return (
    <div className="flex flex-col justify-between  h-full w-[30%] ">
      <div className="flex flex-col gap-10 pr-9">
        <h1 className="text-6xl font-bold tracking-wide">
          Prospective <br /> customer <br />
          segmentation
        </h1>
        <h2 className="text-lg font-medium text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates
          saepe aperiam molestiae qui mollitia possimus voluptatibus nulla
          distinctio porro labore.
        </h2>
      </div>

      <div className="text-9xl">
        <i className="ri-arrow-right-up-line"></i>
      </div>
    </div>
  );
};

export default LeftContent;

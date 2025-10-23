import React from "react";

const Card = (props) => {
  console.log(props);
  
  return (
    <div className=" relative h-full w-[30%]  rounded-4xl overflow-hidden shrink-0 overflow-x-auto">
      <img
        className="h-full w-full object-cover"
        src={props.img}
        alt=""
      />

      <div className=" absolute  top-0 flex flex-col justify-between h-full w-full p-5  ">
        <div className="bg-white h-12 w-12 flex items-center justify-center rounded-full text-center">
          <h1 className="text-xl font-bold ">{props.id+1}</h1>
        </div>
        <div className="flex flex-col gap-10">
          <h3 className="text-lg tracking-wide text-white ">
            {props.info}
          </h3>
          <div className="flex justify-between">
            <button style={{backgroundColor:props.color}} className="text-sm  text-white py-2 px-5 rounded-full font-medium">
              {props.tagline}
            </button>
            <button style={{backgroundColor:props.color}} className="text-sm  text-white py-2 px-3 rounded-full font-medium">
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;

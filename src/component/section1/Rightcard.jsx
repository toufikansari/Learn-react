import React from "react";

const Rightcard = (props) => {
  return (
    <div className="h-full w-70 bg-blue-500 rounded-4xl overflow-hidden">
      <div
        className="h-screen bg-cover bg-center p-7 flex flex-col gap-50"
        style={{
          backgroundImage: `url(${props.img})`,
          filter: "brightness(60%)",
        }}
      >
        <h2 className=" font-extrabold  bg-white w-11 h-11 flex justify-center items-center rounded-4xl">
          {" "}
          {props.id}
        </h2>
        <div>
          <p className=" font-medium text-lg leading-normal mb-10 text-black">
            {props.content}
          </p>
          <div className="flex flex-row justify-between">
            <button className="bg-blue-800 py-2 px-7 rounded-4xl font-medium text-lg text-white">
              {props.button}
            </button>
            <button className="bg-blue-800 font-bold py-2 px-4 rounded-4xl text-lg text-white">
              <i class="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rightcard;

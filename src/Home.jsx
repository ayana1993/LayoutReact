import React from "react";

const Home = () => {
  return (
    <div className="bg-blue-500 min-h-screen flex  justify-center items-center">
      <div className="bg-blue-600 w-[350px] p-4 border-2 border-blue-900 rounded-lg text-white text-center flex flex-col gap-3 shadow-md transition-all duration-300">
        <h1 className="text-3xl font-semibold">Profile Card</h1>
        <div className="flex justify-center">
          <img
            className="h-[150px] w-[150px] rounded-full"
            src="https://www.w3schools.com/howto/img_avatar2.png"
          />
        </div>
        <h2 className="text-2xl font-bold">AYANA V A</h2>
        <h3 className="text-lg">FullStack Developer</h3>
        <button className="px-4 py-2 bg-blue-500 rounded-lg text-white font-bold hover:bg-blue-800 hover:scale-105">
          Follow
        </button>
      </div>
    </div>
  );
};

export default Home;

import React from "react";

const Header = () => {
  
  return (
    <header>
      <div className="bg-slate-900 p-9 h-13 items-center flex justify-between text-2xl text-white capitalize shadow-[0px_0px_19px_rgba(0,0,0,5.8)]">
        {/* desktop view  */}
        <div className="ml-8">
          <h1>yash website</h1>
        </div>
        {/* desktop navigation */}
        <ul
          className="hidden md:flex md:gap-x-10 text-center items-center
        lg:mr-30"
        >
          <li className=" px-4 hover:cursor-pointer duration-300 py-1 rounded-full hover:bg-white hover:text-slate-900">
            home
          </li>
          <li className=" px-4 hover:cursor-pointer duration-300 py-1 rounded-full hover:bg-white hover:text-slate-900">
            blog
          </li>
          <li className=" px-4 hover:cursor-pointer duration-300 py-1 rounded-full hover:bg-white hover:text-slate-900">
            contact
          </li>
        </ul>

        {/* mobile view bar */}
        <div className="flex flex-col gap-1 md:hidden mr-9" id="btn">
          <div className="border-white border w-4"></div>
          <div className="border-white border w-4"></div>
          <div className="border-white border w-4"></div>
        </div>
      </div>
      {/* mobile view navigation */}
      <nav
        className=" md:hidden w-50 h-50 mt-7 mr-6 overflow-hidden float-right text-center text-xl capitalize  rounded-xl  text-white bg-slate-600 "
        id="moblieViewNavigation"
      >
        <ul className="flex flex-col gap-y-10 mt-3">
          <li>home</li>
          <li>blog</li>
          <li>contact</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

import React from "react";

function Header() {
  return (
    <header className="header grid grid-cols-2 bg-white p-[8px_15px] rounded-2xl">
      <div className="flex items-center justify-start">
        <i className="fa-solid fa-magnifying-glass text-[25px] p-1"></i>
      </div>
      <div className="flex items-center justify-end gap-[10px]">
        <i className="fa-solid fa-bell text-[25px] p-1"></i>
        <img src="https://www.shutterstock.com/image-vector/young-smiling-man-avatar-brown-600nw-2261401207.jpg" alt="" className="rounded-full h-[50px] w-[50px] object-cover"/>
        {/* <i className="fa-solid fa-circle-user text-[25px] p-1"></i> */}
      </div>
    </header>
  );
}

export default Header;

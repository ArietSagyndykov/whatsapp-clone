import React from "react";
import { MessageCircle } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex justify-between p-4">
      {/* Logo */}
      <div className="flex space-x-2">
        <MessageCircle className="text-green-500" />
        <p className="font-bold  text-xl text-green-500">Whatsapp</p>
      </div>
      {/*  Links*/}
      <div className="flex justify-between space-x-8">
        <p>About Us</p>
        <p>Privacy Policy</p>
        <p>Join Our Team</p>
      </div>
      {/* Authentificaiton */}
      <div className="space-x-2 flex">
        <button>Sign In</button>
        <button>Sign Out</button>
      </div>
    </div>
  );
};

export default Navbar;

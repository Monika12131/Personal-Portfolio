import React from 'react';
import { FaExternalLinkAlt } from "react-icons/fa";

export default function LiveProjectButton({liveLink}) {
  return (
    <a
      href={liveLink}
      target="_blank"
      rel="noopener noreferrer"
      className=" 
        rounded-xl
        px-4
        py-2
        sm:px-3
        
        sm:py-2
        font-medium
        uppercase
        tracking-widest
        text-md
        
        border-2
        border-[#d5d5d6]
        text-[#D7E2EA]
        transition-all
        duration-200
        hover:bg-[#D7E2EA]/10
        inline-flex
        items-center
        justify-center
        cursor-pointer
        lg:px-5 lg:py-3
       
        
      "
    >
    <FaExternalLinkAlt />
    </a>
  );
}
import React from 'react';

export default function LiveProjectButton({liveLink}) {
  return (
    <a
      href={liveLink}
      target="_blank"
      rel="noopener noreferrer"
      className=" 
        rounded-2xl
        px-4
        py-5
        sm:px-2
        
        sm:py-5
        font-medium
        uppercase
        tracking-widest
        text-md
        
        border-2
        border-[#D7E2EA]
        text-[#D7E2EA]
        transition-all
        duration-200
        hover:bg-[#D7E2EA]/10
        inline-flex
        items-center
        justify-center
        cursor-pointer
        lg:px-8 lg:py-3
        
      "
    >
      Live Project
    </a>
  );
}
import Image from 'next/image'
import React from 'react'
import LogoImg from "@/assets/images/logo.png"

function Logo() {
  return (
    <div className='flex items-center justify-center gap-1'>
        <Image
            src={LogoImg}
            alt="GOLGI logo"
            width={34}
            height={34}
            className="h-10 w-10 object-contain"/>
            <p>GOLGI</p>
    </div>
  )
}

export default Logo
import React from 'react'
import Link from 'next/link'
import Logo from './logo'


function SiteNav() {
  return (
    <nav className='max-w-480 shadow py-3'>
      <div className='w-[90%] mx-auto flex justify-between items-center'>
            <Link href="/">
          <Logo/>
        </Link>
            <p>About</p>
            <p>Blog</p>
            <p>Contact</p>
            <p>Donate</p>  
      </div>        
    </nav>
  )
}

export default SiteNav
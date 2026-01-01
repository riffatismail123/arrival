import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
        <Link href="/about">about me</Link>
        <Link href="/contact">contact us</Link>
    </div>
  )
}

export default Navbar
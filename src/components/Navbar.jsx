import React from 'react'
import { FaCartShopping } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
const Navbar = () => {
    return (
        <div className='flex justify-between  bg-slate-700 p-5 text-white'>
            <h1 className='font-bold text-3xl text-black'>SN Store</h1>
            <nav>
                <ul className='flex gap-5'>
                    <Link to='/'><li className='font-medium  text-2xl   cursor-pointer  '>Home</li></Link>
                    <Link to='/contact'><li className='font-medium  text-2xl   cursor-pointer '>Contact us</li></Link>
                    <Link to='/login' ><li className='font-medium  text-2xl   cursor-pointer '>Login</li></Link>
                    <Link to='/carts' ><li className='font-medium  text-2xl   cursor-pointer flex items-center gap-1 '>
                        Carts
                        <FaCartShopping  className='text-black'/>
                    </li></Link>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar

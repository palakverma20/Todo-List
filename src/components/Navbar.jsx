const Navbar = () => {
  return (
    <nav className="flex justify-between bg-purple-400 text-white px-7 py-1.5">
        <div className="logo">
            <span className="font-semibold md:text-xl sm:text-lg text-sm">iTask</span>
        </div>
        <ul className="flex gap-5">
            <li className="cursor-pointer hover:font-bold transition-all md:text-lg text-sm">Home</li>
            {/* <li className="cursor-pointer hover:font-bold transition-all">Your Tasks</li> */}
        </ul>
    </nav>
  )
}

export default Navbar

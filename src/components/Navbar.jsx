const Navbar = () => {
  return (
    <nav className="flex justify-between bg-emerald-950 text-white px-7 py-2">
        <div className="logo">
            <span className="font-semibold md:text-xl sm:text-lg">iTask</span>
        </div>
        <ul className="flex gap-5">
            <li className="cursor-pointer hover:font-bold transition-all md:text-lg">Home</li>
            {/* <li className="cursor-pointer hover:font-bold transition-all">Your Tasks</li> */}
        </ul>
    </nav>
  )
}

export default Navbar

export default function Navbar(){
    return(
        <div className="flex gap-4 pt-7 text-white items-center justify-center">
            <div className="flex flex-col items-start">
                <div className="flex gap-1 items-center ">
                    <div className="bg-rose-600 w-9 h-7 rounded-md"></div>
                    <h1>cinema city</h1>
                </div>
                <a href="#">Online or Download</a>
            </div>
            <div className="bg-white h-14 w-0.5 rounded "></div>
            <nav className="flex items-center p-0.5 gap-6">
                <a className="focus:border-b-2 focus:border-rose-600 focus:font-bold" href="#">Home</a>
                <a className=" focus:font-bold flex gap-4 items-center" href="#">Movie
                    <img className="w-6 h-6 mt-1.5" src="/public/img/mingcute--down-line.png" alt="" />
                </a>
                <a className=" focus:font-bold flex gap-4 items-center" href="#">Series
                    <img className="w-6 h-6 mt-1.5" src="/public/img/mingcute--down-line.png" alt="" />
                </a>
                <a className="focus:font-bold flex gap-4 items-center" href="#">Actors
                    <img className="w-6 h-6 mt-1.5" src="/public/img/mingcute--down-line.png" alt="" />
                </a>
                <a className="focus:border-b-2 focus:border-rose-600 focus:font-bold" href="#">About Us</a>
            </nav>
            <form action="#" method="GET">
          <div className="relative">
            <input type="text" placeholder="Search..." className="rounded-lg placeholder-white bg-neutral-800 py-1 px-4 pr-10 w-64 focus:outline-none"/>
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><g fill="none" stroke="#fff" strokeWidth="2"><circle cx="10.5" cy="10.5" r="5.5"/><path strokeLinecap="round" d="M15.414 15L19 18.586"/></g></svg>
            </button>
          </div>
        </form>
        <button><a href="#" className="border-2 rounded-md px-10 py-2 border-rose-600 text-rose-600">Login</a></button>
        <button><a href="#" className="bg-rose-600 rounded-md px-10 py-2">Sign up</a></button>
        </div>
    )
}
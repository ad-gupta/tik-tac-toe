"use client"

import { useState } from "react"

const Home = () => {
    const [email, setEmail] = useState<string>("");
    const arrow = ">"
  return (
    <div className='h-screen text-white' style={{backgroundImage: "url('/netflix-background.jpg')"}}>
      {/* Navbar */}
      {/* <Navbar /> */}

      {/* Home Page Content */}
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
            <h2 className="text-4xl font-bold">
                Unlimited movies, <br />
                shows, and more
            </h2>
            <h3 className="text-sm py-2">Start at $149. Cancel at any time.</h3>
            <h3 className="text-sm py-2 text-slate-300">Ready to watch? Enter your email or restart your subsription.</h3>
            <div className="flex items-center justify-center gap-2">
                <input type="text" placeholder='Email address' className='p-2 w-44 border-1 border-slate-500' value={email} onChange={(e) => setEmail(e.target.value)}/>
                <button className='bg-red-600 font-bold p-2.5 px-5 cursor-pointer' onClick={() => alert(`Welcome to Netflix ${email}`)}>Get Started {arrow}</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Home

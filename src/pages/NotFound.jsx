import React from 'react'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center bg-slate-100">
       <img src="404_NotFound.png" alt="404 Not Found" className="max-w-full mb-6 w-96" />
       <h1 className="text-2xl font-bold text-slate-800">Page Not Found</h1>
       <p className="text-slate-600 mt-2">The page you are looking for does not exist.</p>


       <a href="/" className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
         Go to Home
       </a>
    </div>
  )
}

export default NotFound
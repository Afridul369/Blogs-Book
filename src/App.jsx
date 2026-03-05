import { useEffect, useState } from 'react'
import './App.css'
import Blogs from './components/Blogs/Blogs'
import Navbar from './components/Navbar/Navbar'

function App() {
    const [bookMarked,setBookMarked] = useState([])
    const [readCount,setReadCount] = useState(0)
  
    const handleBookmark = (blog)=>{
      // console.log('bookmark clicked',blog);
      const markedBlogs = [...bookMarked,blog]
      setBookMarked(markedBlogs)
    }
    const handleMarkAsRead =(time,id)=>{
        // console.log('Clicked',time,id)
        const totalReadCount = readCount + time
        setReadCount(totalReadCount)
        const remainingBlogs = bookMarked.filter(blog => blog.id !== id)
        setBookMarked(remainingBlogs)
    }

  return (
    <>
        <nav className='w-10/12 mx-auto'>
          <Navbar></Navbar>
          <h1 className='mt-5 text-xl'>BLOGS : {bookMarked.length}</h1>
          <section className='flex gap-5 mt-12'>
              <div className="left-side w-[70%]">
                  <Blogs handleBookmark={handleBookmark} handleMarkAsRead={handleMarkAsRead} />
              </div>
              {/* ======= Right Side */}
              <div className="right-side w-[30%] bg-teal-200 p-10 rounded-lg">
                  <h1 className='text-xl text-black font-semibold'>Blogs Reading Time : {readCount}</h1>
                  <h1 className='text-xl text-black font-semibold'>BookMarked Blogs : {bookMarked.length}</h1>
                  {
                    bookMarked.map(marked=> <div key={marked.id} className='bg-red-600 text-white p-5 rounded-lg mt-5'>
                      <h1 className='text-lg font-semibold'>{marked.title}</h1>
                    </div>)
                  }
              </div>
          </section>
        </nav>
    </>
  )
}

export default App

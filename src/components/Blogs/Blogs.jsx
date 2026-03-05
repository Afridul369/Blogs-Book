import { useEffect, useState } from 'react'
import Blog from '../Blog/Blog'

const Blogs = ({handleBookmark,handleMarkAsRead}) => {

    // console.log(blogs);
    const [blogs, setBlogs] = useState([])
    useEffect(()=>{
        fetch('blogs.json').then(res=>res.json()).then(data=>setBlogs(data))  
     
    },[])
    // console.log(blogs)
  return (
    <div>
        <div className="grid grid-cols-2 gap-10">
            {
            blogs.map((blog)=> <Blog 
            handleBookmark={handleBookmark} 
            key={blog.id} 
            blog={blog}
            handleMarkAsRead={handleMarkAsRead}
            ></Blog>)
            }
        </div>
    </div>
  )
}

export default Blogs

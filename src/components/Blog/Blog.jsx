import { FaBookmark } from "react-icons/fa";


const Blog = ({blog,handleBookmark,handleMarkAsRead}) => {
    // console.log(blog);
    const {id,title, author, postedDate, coverImage,hashtags,readingTime} = blog

  return (
    <div>
        <div className="card bg-base-100 w-[500px] shadow-sm">
  <figure>
    <img
      src={coverImage}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{title}</h2>
    <div className="flex items-center gap-5">
        <div className="avatar">
            <div className="w-16 rounded-full">
                <img src={author.image} />
            </div>
        </div>
        <div className="">
            <div className="text-xl"><h1>{author.name}</h1></div>
            <div className="text-base"><h2>{postedDate}</h2></div>
        </div>
        <button className="cursor-pointer" onClick={()=>handleBookmark(blog)}><FaBookmark size={25}/></button>
    </div>
    <div className="flex m-2 text-base font-semibold">
        {
            hashtags.map((hash,index)=> <p key={index}>{hash}</p>)
        }
    </div>
    <div className="card-actions justify-end">
      <button onClick={()=>handleMarkAsRead(readingTime,id)} className="btn btn-primary">Mark As Read</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Blog
    
import React, { useEffect, useState } from 'react'
//
const ApiPosts = () => {
    const [posts, setPosts]=useState([])
    useEffect(()=>{
      fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => setPosts(data))
   
  },[])
    
  return (
    <div>
      <h1>Generating posts via API</h1>
      {posts.length===0?(//?():()--> if else 
        <p>Loading posts..</p>
      ):(
        <ul>
        {posts.map(post=> (//map-->loop/one by one 
          <li>{post.title}</li>
        ))}
      </ul>
      )}
    </div>
  )
}

export default ApiPosts

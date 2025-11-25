import React, { useEffect, useState } from 'react'

const ApiImage = () => {
    const [images, setImages]=useState([])
    useEffect(()=>{
      fetch('https://picsum.photos/v2/list?page=1&limit=100')
      .then(response => response.json())
      .then(data => setImages(data))
   
  },[])
    
  return (
    <div>
      <h1>Generating Images via API</h1>
      {images.length===0?(
        <p>Loading images..</p>
      ):(
        <ul>
        {images.map(image=> (//map-->loop/one by one 
          <div>
            <img src={image.download_url} height='300' width='300'/>
          </div>
        ))}
      </ul>
      )}
    </div>
  )
}

export default ApiImage

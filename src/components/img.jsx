import React from 'react'

const Img = ({data}) => {
    console.log(data.download_url)
  return (
    <div className='bg-white w-50 h-50 m-3 rounded-2xl  '>
        <img className='w-full h-full object-cover rounded-2xl' src={data.download_url} alt="" />
      
    </div>
   
  )
}

export default Img

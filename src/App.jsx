import React, { useEffect, useState } from 'react'
import Img from './components/img'
import axios from 'axios'


const App = () => {
  const [datas, setdatas] = useState([])
  
  

    const getDaa=async()=>{
    const response=await axios.get("https://picsum.photos/v2/list");
    setdatas(response.data)
   

  }
  useEffect(()=>{
    getDaa();
  },[])
  const [curentPage, setcurentPage] = useState(1)
  const items=10;
  const indexOflastitem=curentPage*items;
  const indexfirst=indexOflastitem-items;
  const currentItems=datas.slice(indexfirst,indexOflastitem);
  
 


  return (
    <div className= 'w-screen h-screen p-14 flex flex-wrap '>
      
      <div className='w-300 h-2/3 flex flex-row flex-wrap p-6'>
         {
      currentItems.map(function(elem,idx){
       return <Img key={idx} data={elem} />
      })
      }

      </div>
     
      <div className=' w-full h-1/3 flex justify-center items-center g-2 '>
        <button onClick={()=>{
          setcurentPage(prev=>prev-1)
        } 
        } disabled={curentPage==1}  className=' border-2 w-30 p-1 bg-white capitalize m-3 '>previous page</button>
     <h1>Current Page ={curentPage}</h1>
       
      <button onClick={()=>{
          setcurentPage(prev=>prev+1)
        }} disabled={curentPage==3} className='border-2 w-30 p-1 bg-white capitalize m-3'>Next page</button>

      </div>
      


      
      
    </div>
  )
}

export default App

import React, { createContext, useContext, useEffect, useState } from 'react'
import TopContainer from './components/TopContainer'
import FilterContainer from './components/FilterContainer'
import FoodContainer from './components/FoodContainer'

const FoodContext =createContext();

const BASE_URL=" http://127.0.0.1:5000/foods"
const App = () => {
  const[data,setData]=useState([]);
  const [loading,setLoading]=useState(true);
  const[error,setError]=useState("");
  const[search,setSearch]=useState("")
  const[category,setCategory]=useState("All");



  useEffect(()=>{
    const fetchdata=async()=>{
      try{
      const response= await fetch(BASE_URL)
      if(!response.ok) throw new Error("Network Error")
      const data = await response.json()
       setData(data)
      }
      catch(err)
      {
        setError(err.message);
      }
      finally{
        setLoading(false);
      }
    }

    fetchdata();
  },[])

  if(loading) return <h1> Loading ....</h1>
  if(error) return <h1>Error: {error} </h1>


  console.log(data);

  
  return (
    <div className='container'>
    <div className='main'>
     <TopContainer setSearch={setSearch}/>
     <FilterContainer  category={category} setCategory={setCategory}/>
    </div>
       <FoodContext.Provider value={{data,search,category}}>
          <FoodContainer/>
       </FoodContext.Provider>
      
    </div>
  )
}
export {FoodContext};
export default App
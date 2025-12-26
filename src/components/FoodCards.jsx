import React, { useContext } from 'react'
import { FoodContext } from '../App'
import styles from "./FoodCards.module.css";

const   FoodCards = () => {
    const {data,search,category} =useContext(FoodContext);



    const filterData=data.filter((food)=>{
      const searchFood=     food.name.toLowerCase().includes(search.toLowerCase());
      const categoryFood= category === "All" || food.category.toLowerCase() === category.toLowerCase();
      return searchFood && categoryFood
})

    if(!data || data.length===0) return  <p>No meals found!</p>
return (
<div >
    
      <div className={styles.foodCards} >
      {filterData.map((food) => (
        <div key={food.id} className={styles.card}>
            <img src={food.image} alt={food.name} className={styles.foodImage} />
          <h3>{food.name}</h3>
          <p>{food.category}</p>

        </div>
      ))}
    </div>
</div>
  )
}

export default FoodCards

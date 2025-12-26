import React from 'react'
import styles from "./FilterContainer.module.css";

const FilterContainer = ({category,setCategory}) => {
    const categories = ["All", "Breakfast", "Lunch", "Dinner"];
  return (
    <div className={styles.FilterContainer}>
      {categories.map(cat=>
        <button key={cat} onClick={()=> setCategory(cat)}  className={`${styles.button} ${category===cat? styles.selected:""}`} >{cat}</button>
      )}
    </div>
  )
}

export default FilterContainer
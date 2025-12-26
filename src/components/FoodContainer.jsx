import React from 'react'
import styles from "./FoodContainer.module.css";
import FoodCards from './FoodCards';
const FoodContainer = () => {
  return (
    <div className={styles.FoodContainer}>
      <FoodCards/>
    </div>
  )
}

export default FoodContainer
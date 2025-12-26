import React, { useState } from 'react'
import styles from "./TopContainer.module.css";
import FilterContainer from './FilterContainer';
const TopContainer = ({setSearch}) => {
    
  return (
    <div className={styles.TopContainer}>
         <div>
             <img src="/images/Foody Zone.svg" alt="logo" />
         </div>

        <div className={styles.search}>
            <input type="text"  placeholder='Search' onChange={(e)=>setSearch(e.target.value)}/>
        </div>

        
    </div>
  )
}

export default TopContainer
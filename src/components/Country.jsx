import React from 'react'

import style from './Country.module.css'
const Country = (props) => {
  const handleRemove=(name)=>{
    props.onRemoveCountry(name);
  }
    const {country}=props;
    const{name,flags,capital,population,area}=country;
  return (
    <article className={style.country}>
        <img src={flags.png}alt={name.common} className={style.flag}></img>
        <h3>{name.common}</h3>
        <h3>Capital:{capital}</h3>
        <h3>Population:{population}</h3>
        <h3>Area:{area} km²</h3>
        <button className={style.btn} onClick={()=>handleRemove(name.common)}>Remove Country</button>
    </article>
  )
}

export default Country

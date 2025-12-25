import React from 'react'

import Country from './Country.jsx'
import style from './Countries.module.css'
import { v4 as uuidv4 } from 'uuid';

const Countries = (props) => {
  return (
    <section className={style.countries}>
        {props.countries.map((country, index) => {
            const countrynew={country,id:uuidv4()}
            return <Country {...countrynew} key={countrynew.id} onRemoveCountry={props.onRemoveCountry}/>

        })}

    </section>
  )
}

export default Countries

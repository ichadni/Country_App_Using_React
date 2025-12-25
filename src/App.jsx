import React,{useState,useEffect, use} from 'react'

import Countries from './components/Countries.jsx'
import Search from './components/Search.jsx'
import './App.css'

const url='https://restcountries.com/v3.1/all?fields=name,capital,region,population,area,flags'



const App = () => {
  const [isloading,setIsloading]=useState(true)
  const [countries,setCountries]=useState([])
  const [error,setError]=useState(null)
  const [namefilter,setnamefilter]=useState('countries')
  const fetchdata=async(url)=>{
    setIsloading(true)
  
  try{
    
    const response=await fetch(url)
    const data=await response.json()
    setCountries(data)
    setnamefilter('countries')
    setIsloading(false)
    setError(null)
    
  }

  
    catch(error){
    setIsloading(false)
    setError('Failed to fetch data')
  }
}

    

  useEffect(()=>{
    fetchdata(url)
  },[])
  const handleRemoveCountry=(name)=>{
    const filteredCountries=countries.filter((country)=>country.name.common!==name)
    setCountries(filteredCountries)
  }
  const handlecharge=(searchValue)=>{
    let value=searchValue.toLowerCase();
    const newcountries=countries.filter((country)=>{
      const countryName=country.name.common.toLowerCase();
      return countryName.startsWith(value);
  });
  setCountries(newcountries);
    

  }
  return (
    <>
      <h1>Country App</h1>

      <Search oncharge={handlecharge}/>
      {isloading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}
      {!isloading && !error && <Countries countries={countries} onRemoveCountry={handleRemoveCountry}/>}
    </>
  )
}


export default App

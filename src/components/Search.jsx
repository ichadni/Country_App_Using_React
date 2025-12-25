import React,{useState,useEffect} from 'react'

const Search = (props) => {
    const [searchText,setSearchText]=useState('');
    const handlechange=(e)=>{
        setSearchText(e.target.value);
        
    }
    useEffect(()=>{
      props.oncharge(searchText)
    },[searchText]);
  return (
    <div style={{textAlign:'center'}}>
      <input type="text" placeholder="Search for a country..."value={searchText} onChange={handlechange} />
    </div>
  )
}

export default Search

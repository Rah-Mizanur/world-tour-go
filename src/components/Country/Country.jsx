import React, { useState } from 'react'
import './Country.css'
const Country = ({country , handleVisitedCountries , handleFlag}) => {
    // console.log(country.area.area)
    
    const [visited, setVisit] = useState(false);
    const handleButton = ()=>{
        setVisit(visited ? false : true)   
        handleVisitedCountries(country)
        handleFlag(country.flags.flags.png)
    // setVisit(!visited)

    }

  return (
    <div className={`country ${visited && 'country-visited'}`} >
    <img className='img' src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h1> name :{country.name.common} </h1>
      <p>Population :{country.population.population} </p>
      <p> Area :{country.area.area} {country.area.area > 400000 ? " Big Country" : "Small country"} </p>
        <button onClick={handleButton}>{visited ? "Visited" : "Not Visited"} </button>
        {/* <button onClick={()=>}> add flag to visited</button> */}
    </div>
  )
}
export default Country

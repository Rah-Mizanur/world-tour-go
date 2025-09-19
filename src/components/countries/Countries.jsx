import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'
const Countries = ({ countriesPromise }) => {
    const [visitedCountry, setVisitedCountry] = useState([])
    // const [visitedFlag, setVisitedFlag] = useState([])
    const handleVisitedCountries = (country) => {
        if (!visitedCountry.includes(country)) {
            const newVisitedCountry = [...visitedCountry, country]
            setVisitedCountry(newVisitedCountry)
        }
      
    }
     const [visitedFlag, setVisitedFlag] = useState([])
    const handleFlag = (flag) => {
          if(!visitedFlag.includes(flag)){
         const newVisitedflag = [...visitedFlag , flag]
        setVisitedFlag(newVisitedflag)

        }
    }
    const countriesData = use(countriesPromise)
    const countries = countriesData.countries
    return (
        <div>
            <h1> Total Countries : {countries.length}</h1>
            <h2> total visited countries :{visitedCountry.length}</h2>
            <h3> total visited flag : {visitedFlag.length}</h3>
            <ol>
                {
                    visitedCountry.map(country => <li
                        key={country.cca3.cca3}
                    >{country.name.common}</li>)
                }
            </ol>
            <div className='img-div'>
                {
                    visitedFlag.map((flag, idx) => <img className='visited-img' key={idx} src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}
                        handleVisitedCountries={handleVisitedCountries}
                        handleFlag={handleFlag}
                        country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;
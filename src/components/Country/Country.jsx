import React from 'react';  
import './Country.css'

const Country = ({ country, handleVisitedCountry, handleVisitedFlag }) => {
    // console.log(country.name.common);
    // console.log(country.flags.flags.png);
    // console.log(country.population.population);
    // console.log(country.capital.capital);
    // console.log(country.area.area);

    const [Visited, setVisited] = React.useState(false);
    // console.log(Visited);        
    
    const handleVisited = () => {
        // if(Visited){
        //     setVisited(false);
        // }
        // else{
        //     setVisited(true);
        // }
        
        setVisited(Visited ? false : true);
        // setVisited(!Visited);
        handleVisitedCountry(country);
    }
    return (
        <div className={`country ${Visited &&'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <h3>Population: {country.population.population}</h3>
            <h3>Capital: {country.capital.capital}</h3>
            <h3>Continent: {country.continents.continents}</h3>
            <p>{country.area.area}
                {
                    country.area.area > 1000000 ? <span> - Large Country</span> : <span> - Small Country</span>
                }
            </p>
            <button onClick={handleVisited}>
                {Visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => {handleVisitedFlag (country.flags.flags.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;
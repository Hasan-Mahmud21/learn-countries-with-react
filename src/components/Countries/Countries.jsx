import React, { use } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise); // unwraps promise
  const countries = countriesData.countries;
  const [visitedCountries, setVisitedCountries] = React.useState([]);
  const [visitedFlags, setVisitedFlags] = React.useState([]);
  //console.log(countries);

  const handleVisitedCountry = (country) => {
    console.log('visited',country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };
  const handleVisitedFlag = (flag) =>{
    console.log('flag',flag);
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags);
  }

  return (
    <div className="">
      <h1>In the Countries: {countries.length}</h1>
      <h2>Total Countries Visited: {visitedCountries.length}</h2>
      <h3>Total Flags Visited: {visitedFlags.length}</h3>
      <ol>
        {
            visitedCountries.map(country => <li>key={country.cca3.cca3} {country.name.common}</li>)
        }
      </ol>

      <div className="visited-flags">
        {
            visitedFlags.map((flag, index) => <img key={index} src={flag} alt="" />)
        }
      </div>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountry={handleVisitedCountry}
            handleVisitedFlag={handleVisitedFlag}
          ></Country>
        ))}
        
      </div>
    </div>
  );
};

export default Countries;

/*

    1. inline CSS (style object)
    2. CSS file
*/

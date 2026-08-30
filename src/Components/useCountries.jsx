import  { useContext } from 'react'
import {CountriesContext} from '../Components/Context/CountriesContext'
export  function useCountries() {
    const context=useContext(CountriesContext)
    if(!context){
        throw new Error("CountriesContext must be used in CountriesProvider");
    }
    return context;
}

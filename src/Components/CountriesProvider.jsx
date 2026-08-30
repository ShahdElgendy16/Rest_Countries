import { useEffect, useState } from 'react';
import { CountriesContext } from './Context/CountriesContext';
const API_KEY=import.meta.env.VITE_API_KEY;

export const CountriesProvider = ({ children }) => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoader] = useState(true);

    useEffect(() => {
        fetch(
            'https://api.restcountries.com/countries/v5?limit=25&pretty=1',
            { headers: { Authorization: `Bearer ${API_KEY}` } }
        )
            .then((response) => response.json())
            .then((data) => {
                console.log(data.data.objects);
                setCountries(data.data.objects);
                setLoader(false);
            })
            .catch((err) => {
                console.error('Error', err);
                setLoader(false);
            });
    }, []);

    return (
        <CountriesContext.Provider value={{ countries, loading }}>
            {children}
        </CountriesContext.Provider>
    );
};
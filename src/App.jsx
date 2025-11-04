import {   useEffect,useState } from 'react'
import MovieCard from './components/MovieCard.jsx';
import './App.css'
import  Search  from './components/Search.jsx'
import Spinner from './components/Spinner.jsx';

//defining base url for the movie database API
const API_BASE_URL = 'https://api.themoviedb.org/3';

// access api key from .env file

const API_KEY = import.meta.env.VITE_TMBD_API_KEY;

// define api options

const API_OPTIONS = {
  method: 'GET',
  headers: {
    //defines what output format to expect
    accept: 'application/json', 

    // Authentication using bearer token it verifies the identity of the user making the request
    Authorization: `Bearer ${API_KEY}`,
  }
};

const App = () => {

  // State to hold search query
  const [searchterm , setSearchterm] = useState('')
  // passing the search term to when a user searchees for a movie or types in the search bar

  const [errorMessage, setErrorMessage] = useState('');

  // State to hold list of movies
  const [movieList, setMovieList] = useState([])

//setting loading state fetching data from the API can take time
const [isLoading, setIsLoading] = useState (true);

  const fetchMovies = async () => {

    setIsLoading(true); // set loading to true when starting to fetch
    setErrorMessage(''); // nothing failed yet...


    try {
      // makes an endpoint to fetch all the movies
    const endpoint = `  ${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

    
    const response = await fetch(endpoint, API_OPTIONS);

    //checking if response is ok
    if (!response.ok) {
      throw new Error ('Network response was not ok');  
    }

    // get data from the response
    const data = await response.json();

    if(data.Response === 'False'){
      setErrorMessage(data.Error || 'An error occurred while fetching movies.');  
      setMovieList([]);
      return; // if there's an error, exit the function early
    }
    // populating the movieList with real movies
    setMovieList(data.results || []); // updating the movieList state with fetched movies if successful
   } catch (error) {
      console.error(`Error fetching movies:, ${error}`);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    }
    finally {
      setIsLoading(false); // set loading to false when fetch is done so no matter what happens 
    }
  }

  useEffect(() => {
    // side effects or data fetching can be handled here
    fetchMovies();
  }, [])
  

  return (
    <main>
     <div className='pattern' />
{/* wrapping header */}
     <div className="wrapper" >
     <header > 
     <img src="./hero.png" alt='Hero Banner' />
     <h1> Find Your Favorite <span className='text-gradient'>Movies</span></h1>
    <Search searchterm = {searchterm} setSearchterm ={setSearchterm} /> 
    </header> 

<section className='all-movies'>
<h2 className='mt-[40px]'> All Movies</h2>

{isLoading ? (
  <p className='text-white'> <Spinner /></p>
): errorMessage ?  (
  <p className='text-red-500'>{errorMessage}</p>
): (
  <ul>
    {movieList.map((movie) => (
      <MovieCard key={movie.id} movie={movie} />
    ))}
  </ul>
)}
</section>
     
     {/* <h1 className='text-white'>{searchterm} </h1> */}
     </div> 
      </main>
   
  )
} 

export default App

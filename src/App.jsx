import {  useEffect,useState } from 'react'
import { useDebounce } from 'react-use';
import MovieCard from './components/MovieCard.jsx';
import './App.css'
import  Search  from './components/Search.jsx'
import Spinner from './components/Spinner.jsx';
import { getTrendingMovies } from './appwrite.js';


import { updateSearchCount } from './appwrite.js';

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
  // have to track the changes in the searchTerm
  //whenever it gets searched have to have a manadatory search query
  const [searchTerm , setSearchTerm] = useState('')
  // passing the search term to when a user searchees for a movie or types in the search bar

  const [errorMessage, setErrorMessage] = useState('');

  // State to hold list of movies
  const [movieList, setMovieList] = useState([])

  const[trendingMovies , setTrendingMovies] = useState([])

//setting loading state fetching data from the API can take time
const [isLoading, setIsLoading] = useState (false);

// debounced search term to limit API calls
// puts a delay on updating the search term state
// helps with performance optimization by reducing the number of API requests made as the user types
const[DebounceSearchTerm, setDebounceSearchTerm] =useState('')
// waits for the user to stop typing for 500 milliseconds before updating the debounced search term
useDebounce( ()=>setDebounceSearchTerm(searchTerm), 500, [searchTerm]);

// add query as a parameter adn then we can pass searchTerm to fetchMovies in useeffect
  const fetchMovies = async (query = '') => {

    setIsLoading(true); // set loading to true when starting to fetch
    setErrorMessage(''); // nothing failed yet...


    try {
      // makes an endpoint to fetch all the movies
    const endpoint =  query 
    
    // if query exists use search endpoint
    // encoding the query to make it URL safe
    ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent (query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
    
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

    if (query && data.results.length > 0) {
      await updateSearchCount(query, data.results[0]);
    }

    updateSearchCount();
   } catch (error) {
      console.error(`Error fetching movies:, ${error}`);
      setErrorMessage('Failed to fetch movies. Please try again later.');
    }
    finally {
      setIsLoading(false); // set loading to false when fetch is done so no matter what happens 
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies);
    } catch (error) {
      console.error('Error loading trending movies:', error);
    }
  }

  useEffect(() => {
    // side effects or data fetching can be handled here
    fetchMovies(DebounceSearchTerm);
  }, [DebounceSearchTerm])
  //^ calling fetchMovies whenever searchTerm changes with updated query
  // dependency array with searchTerm
  
  useEffect(() => {
    loadTrendingMovies();
  }, []); // empty dependency array to run only once on mount

  return (
    <main>
     <div className='pattern' />
{/* wrapping header */}
     <div className="wrapper" >
     <header > 
     <img src="./hero.png" alt='Hero Banner' />
     <h1> Find Your Favorite <span className='text-gradient'>Movies</span></h1>
    <Search searchterm = {searchTerm} setSearchterm ={setSearchTerm} /> 
    </header> 
    
      {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}
<section className='all-movies'>
<h2> All Movies</h2>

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

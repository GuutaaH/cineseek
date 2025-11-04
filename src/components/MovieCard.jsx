import React from 'react'; 

// this is a presentional component that displays 
// individual movie details does not handle any logic it just accpets what I pass to it and renders them
// destructuring movie prop to get movie data
const MovieCard = ({movie : {title , vote_average , poster_path, release_date , original_language} 
} ) => {

    return(
            <div className="movie-card">
       <img src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` :
       './no-movie.png'}
        alt={title}
       />
      

        <div className="mt-4">
      <h3>
        {title}
      </h3>
        <div className="content">
            <div className='rating'>
            <img src="star.svg" alt="star" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>

      
                </div>
                <span>•</span>
                <p className='lang'> {original_language}</p>
                <span>•</span>
                <p className='year'>{release_date ? release_date.split('-')[0] : 'N/A'}</p>
            </div>
        </div>
    </div>
    )
    // Base URL for movie posters
} 

export default MovieCard;
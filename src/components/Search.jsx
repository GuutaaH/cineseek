import React from 'react';

const Search = ({searchTerm , setSearchTerm}) => {

    return (    
    <div className="search">

    <div>
        <img src="./public/search.svg" alt ="search" />
        {/* creating search input field */}
        <input 
        type="text" 
        placeholder="Search for a movie..."
        // setting the value of the input to searchTerm state
        value={searchTerm}
        // updating the searchTerm state on input change
        // imput handles events
        onChange={(e) => setSearchTerm (e.target.value)}
         />
    </div>
    {/* //rendering the search term */}
   {/* {} destructuring props to get searchTerm */} 
  {searchTerm}
    </div>
)

}      


export default Search;
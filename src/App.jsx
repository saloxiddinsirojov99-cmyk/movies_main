import React, { useState, useEffect } from 'react';
import './index.css';

let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e';

function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('popular');
  
  const [searchInput, setSearchInput] = useState('');
  const [minInput, setMinInput] = useState('');
  const [maxInput, setMaxInput] = useState('');
  const [scoreInput, setScoreInput] = useState('');



  useEffect(() => {
    let url = '';
    
    if (searchInput) {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchInput}&page=${page}`;
    } else if (minInput || maxInput || scoreInput) {
      url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${page}`;
      if (minInput) url += `&primary_release_date.gte=${minInput}-01-01`;
      if (maxInput) url += `&primary_release_date.lte=${maxInput}-12-31`;
      if (scoreInput) url += `&vote_average.gte=${scoreInput}`;
    } else {
      url = `https://api.themoviedb.org/3/movie/${category || 'popular'}?api_key=${API_KEY}&page=${page}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.results) {
          let filtered = data.results;
          if (searchInput) {
             if (minInput) filtered = filtered.filter(m => m.release_date && m.release_date.substring(0, 4) >= minInput);
             if (maxInput) filtered = filtered.filter(m => m.release_date && m.release_date.substring(0, 4) <= maxInput);
             if (scoreInput) filtered = filtered.filter(m => m.vote_average >= parseFloat(scoreInput));
          }
          setMovies(filtered);
        } else {
          setMovies([]);
        }
      })
      .catch(err => console.error(err));
  }, [category, page, searchInput, minInput, maxInput, scoreInput]);

  const handleCategoryClick = (newCategory) => {
    setCategory(newCategory);
    setSearchInput('');
    setMinInput('');
    setMaxInput('');
    setScoreInput('');
    setPage(1);
  };



  return (
    <div>
      <div className="header-inner">
          <div className="container rel">
                <div className="category-group">
                  <button className="btns" onClick={() => handleCategoryClick('top_rated')}>Top kinolar</button>
                  <button className="btns" onClick={() => handleCategoryClick('popular')}>popular</button>
                  <button className="btns" onClick={() => handleCategoryClick('upcoming')}>upcoming</button>
                </div>
                <div className="filter-group">
                  <input 
                    type="text" 
                    placeholder="search" 
                    id="search"
                    className="search-input"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setCategory('');
                      setPage(1);
                    }}
                  />
                  <div className="year-inputs">
                    <input 
                      type="number" 
                      placeholder="min" 
                      id="min" 
                      className="small-input"
                      value={minInput}
                      onChange={(e) => {
                        setMinInput(e.target.value);
                        setCategory('');
                        setPage(1);
                      }}
                    />
                    <input 
                      type="number" 
                      placeholder="max" 
                      id="max" 
                      className="small-input"
                      value={maxInput}
                      onChange={(e) => {
                        setMaxInput(e.target.value);
                        setCategory('');
                        setPage(1);
                      }}
                    />
                  </div>
                  <input 
                    type="number" 
                    placeholder="score" 
                    id="score" 
                    className="small-input score-input"
                    value={scoreInput}
                    onChange={(e) => {
                      setScoreInput(e.target.value);
                      setCategory('');
                      setPage(1);
                    }}
                  />
                </div>
          </div>
      </div>
    
      <div className="container">
          <div className="append">
              {movies.map((movie, index) => (
                <div className="movie" key={index}>
                    <img 
                      src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} 
                      alt={movie.title} 
                    />
      
                    <div className="movie-info">
                        <h3>{movie.title}</h3>
                        <span className="orange">{movie.vote_average}</span>
                    </div>
                    
                    <div className="overview">
                        {movie.overview}
                    </div>

                    <span className="date">{movie.release_date}</span> 
                </div>
              ))}
          </div>
          
          <div className="pn">
              <button className="prev" onClick={() => setPage(p => Math.max(1, p - 1))}>prev</button>
              <span className="title">{page}</span>
              <button className="next" onClick={() => setPage(p => p + 1)}>next</button>
          </div>
      </div>
    </div>
  );
}

export default App;

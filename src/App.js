import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  //  Les variables de l'Authentification
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // 2. Les variables dyal l'API
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const BEARER_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0NGU1NWNkYTZiN2M5ZjMwMjU1MDA4NjcyN2Y4MmMxMCIsIm5iZiI6MTc5NjEyOTAzNC41OTUsInN1YiI6IjZiMGVjMTBhYWEyOTJkMGNmN2Y4MjM0ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.xUEQCaCcKz9I_iqvclnKw9CChi8qmdBsXEelYeWM5s8';

  // fonction de Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() === '' || password.trim() === '') {
      setError('Veuillez entrez l\'email et le password !');
    } else {
      setError('');
      setIsAuthenticated(true); 
    }
  };

  // l'films depuis l'API
  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      
      fetch('https://api.themoviedb.org/3/movie/popular?language=fr-FR&page=1', {
        headers: {
          'Authorization': `Bearer ${BEARER_TOKEN}`,
          'accept': 'application/json',
        },
      })
        .then((res) => res.json())
        .then((data) => {
          // ouvrir les  data de l'API  
          if (data.results) {
            setMovies(data.results);
          } else {
            console.log("Erreur API: Ma kaynch des résultats");
          }
          setLoading(false);
        })
        .catch((err) => {
          console.log("Erreur API:", err);
          setLoading(false);
        });
    }
  }, [isAuthenticated]);

  //   L'PAGE de LOGIN  
  if (!isAuthenticated) {
    return (
      <div className="login-wrapper">
        <div className="login-container">
          <h2>Connexion</h2>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <span className="icon">📧</span>
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
              <span className="icon">🔒</span>
              <input type={showPassword ? "text" : "password"} placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
              <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                {/* Hna dert l'icone dyal l'3in (m7lola w mchdoda) */}
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </span>
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="login-btn">Se connecter</button>
          </form>
        </div>
      </div>
    );
  }

  //   L'PAGE de MOVIES 
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Films Populaires</h1>
        <button className="logout-btn" onClick={() => setIsAuthenticated(false)}>Logout</button>
      </header>

      {loading ? (
        <p style={{ textAlign: 'center', fontSize: '20px' }}>Chargement des films...</p>
      ) : movies.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'red' }}>Ma kaynch des films (l'API makhdamch wla l'Token makhdamch).</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title} 
                className="movie-image" 
              />
              <div className="movie-info">
                <h3>{movie.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
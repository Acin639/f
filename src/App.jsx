import React from 'react'

const FeaturedCard = ({title, year, img, tag}) => (
  <div className="card">
    <div className="poster" style={{backgroundImage:`url(${img})`}} />
    <div className="meta">
      <h3>{title}</h3>
      <p className="sub">{year} • {tag}</p>
    </div>
  </div>
)

export default function App(){
  const posters = [
    {title:'Midnight Chase', year:2024, tag:'Thriller', img:'https://images.unsplash.com/photo-1517604931442-4b9f3d5b1a9b?auto=format&fit=crop&w=800&q=60'},
    {title:'Neon City', year:2025, tag:'Sci-fi', img:'https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=800&q=60'},
    {title:'The Last Note', year:2023, tag:'Drama', img:'https://images.unsplash.com/photo-1542204625-7a96b5b1d8b6?auto=format&fit=crop&w=800&q=60'},
    {title:'Skyline Heist', year:2022, tag:'Action', img:'https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=800&q=60'},
    {title:'Retro Love', year:2021, tag:'RomCom', img:'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=800&q=60'},
    {title:'Forest Echoes', year:2020, tag:'Horror', img:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60'}
  ]

  return (
    <div className="app">
      <nav className="nav">
        <div className="brand">
          <div className="logo">LS</div>
          <div className="name">lonestream</div>
        </div>
        <div className="links">
          <button className="btn ghost">Browse</button>
          <button className="btn">Join</button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-grid">
          <div className="hero-left">
            <h1>Welcome to <span className="accent">LoneStream</span></h1>
            <p className="lead">A curated cinema experience — discover handpicked movies, immersive previews and hyper-personal suggestions.</p>
            <div className="actions">
              <a className="cta" href="#explore">Explore Now</a>
              <a className="cta ghost" href="#trailers">Watch Trailer</a>
            </div>
            <div className="search-pill">
              <input placeholder="Search titles, actors, genres..." />
              <button>Search</button>
            </div>
          </div>
          <div className="hero-right">
            <div className="video-mock">
              <div className="play">▶</div>
              <div className="vid-info">
                <h4>Featured: Neon City</h4>
                <p>Watch the exclusive trailer — cinematic visuals redefined.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container" id="explore">
        <section className="section intro">
          <h2>Handpicked for the night</h2>
          <p>We've curated a selection of films to fuel your next binge.</p>
        </section>

        <section className="grid" aria-label="movie suggestions">
          {posters.map((p, i) => <FeaturedCard key={i} {...p} />)}
        </section>

        <section className="cta-strip" id="trailers">
          <div>
            <h3>Not sure what to watch?</h3>
            <p>Tell us your mood and we'll build a two-hour cinematic journey.</p>
          </div>
          <button className="btn big">Generate Suggestions</button>
        </section>

        <footer className="footer">
          <div>© {new Date().getFullYear()} LoneStream</div>
          <div className="foot-links">Privacy • Terms • Contact</div>
        </footer>
      </main>
    </div>
  )
}

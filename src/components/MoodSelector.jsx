import React, { useState } from 'react'

const moods = [
  { emoji: '😄', label: 'Happy', color: 'from-yellow-400 to-orange-400', genreId: 35, bg: 'bg-yellow-500/10', border: 'border-yellow-400/40', shadow: 'shadow-yellow-400/20' },
  { emoji: '😢', label: 'Sad', color: 'from-blue-400 to-indigo-500', genreId: 18, bg: 'bg-blue-500/10', border: 'border-blue-400/40', shadow: 'shadow-blue-400/20' },
  { emoji: '😱', label: 'Scared', color: 'from-red-500 to-rose-600', genreId: 27, bg: 'bg-red-500/10', border: 'border-red-400/40', shadow: 'shadow-red-400/20' },
  { emoji: '🤩', label: 'Excited', color: 'from-pink-500 to-purple-500', genreId: 28, bg: 'bg-pink-500/10', border: 'border-pink-400/40', shadow: 'shadow-pink-400/20' },
  { emoji: '😌', label: 'Relaxed', color: 'from-green-400 to-teal-400', genreId: 10749, bg: 'bg-green-500/10', border: 'border-green-400/40', shadow: 'shadow-green-400/20' },
  { emoji: '🤔', label: 'Curious', color: 'from-cyan-400 to-blue-500', genreId: 878, bg: 'bg-cyan-500/10', border: 'border-cyan-400/40', shadow: 'shadow-cyan-400/20' },
  { emoji: '😂', label: 'Bored', color: 'from-amber-400 to-yellow-500', genreId: 12, bg: 'bg-amber-500/10', border: 'border-amber-400/40', shadow: 'shadow-amber-400/20' },
  { emoji: '🥺', label: 'Nostalgic', color: 'from-violet-400 to-purple-500', genreId: 16, bg: 'bg-violet-500/10', border: 'border-violet-400/40', shadow: 'shadow-violet-400/20' },
]

const API_KEY = 'd13d57198f75730d486713493c9d22b8'

function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState(null)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)

  function handleMoodClick(mood) {
    setSelectedMood(mood)
    setLoading(true)
    fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${mood.genreId}&sort_by=popularity.desc&page=1`
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results || [])
        setLoading(false)
      })
      .catch((err) => {
        console.error('Error:', err)
        setLoading(false)
      })
  }

  function handleBack() {
    setSelectedMood(null)
    setMovies([])
  }

  return (
    <div className='min-h-screen bg-gray-950 px-6 py-10'>
      {/* Header - Now only shows if NO mood is selected */}
      {!selectedMood && (
        <div className='text-center mb-10'>
          <h1 className='text-4xl font-bold text-white mb-3'>
            🎭 How are you feeling?
          </h1>
          <p className='text-gray-400 text-lg'>
            Pick your mood and we'll find the perfect movies for you
          </p>
        </div>
      )}

      {/* Mood Grid */}
      {!selectedMood && (
        <div className='max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5'>
          {moods.map((mood) => (
            <button
              key={mood.label}
              onClick={() => handleMoodClick(mood)}
              className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl 
                         border ${mood.border} ${mood.bg} backdrop-blur-sm
                         hover:scale-105 hover:shadow-lg ${mood.shadow}
                         transition-all duration-300 cursor-pointer`}
            >
              <span className='text-5xl group-hover:scale-125 transition-transform duration-300'>
                {mood.emoji}
              </span>
              <span className='text-white font-semibold text-lg'>{mood.label}</span>
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${mood.color} opacity-0 
                              group-hover:opacity-10 transition-opacity duration-300`} />
            </button>
          ))}
        </div>
      )}

      {/* Results */}
      {selectedMood && (
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center justify-between mb-8'>
            <div className='flex items-center gap-3'>
              <span className='text-4xl'>{selectedMood.emoji}</span>
              <div>
                <h2 className='text-2xl font-bold text-white'>
                  Feeling {selectedMood.label}?
                </h2>
                <p className='text-gray-400'>Here are some movies for you</p>
              </div>
            </div>
            <button
              onClick={handleBack}
              className='px-5 py-2.5 bg-gray-800 text-white rounded-xl hover:bg-gray-700 
                         transition-colors font-medium border border-gray-700'
            >
              ← Change Mood
            </button>
          </div>

          {loading ? (
            <div className='flex justify-center items-center py-20'>
              <div className='w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin' />
            </div>
          ) : (
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5'>
              {movies.slice(0, 10).map((movie) => (
                <div
                  key={movie.id}
                  className='group relative rounded-xl overflow-hidden shadow-lg 
                             hover:shadow-2xl hover:scale-105 transition-all duration-300'
                >
                  <img
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : 'https://via.placeholder.com/500x750?text=No+Image'
                    }
                    alt={movie.title}
                    className='w-full h-[280px] object-cover'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent 
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                                  flex flex-col justify-end p-4'>
                    <h3 className='text-white font-bold text-sm leading-tight mb-1'>
                      {movie.title}
                    </h3>
                    <div className='flex items-center gap-2'>
                      <span className='text-yellow-400 text-sm'>⭐ {movie.vote_average?.toFixed(1)}</span>
                      <span className='text-gray-400 text-xs'>
                        {movie.release_date?.slice(0, 4)}
                      </span>
                    </div>
                    <p className='text-gray-300 text-xs mt-2 line-clamp-3'>
                      {movie.overview}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default MoodSelector
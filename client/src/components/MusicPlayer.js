import React, { useState, useMemo } from 'react';
import { Heart, HeartOff, LogOut } from 'lucide-react';
import './MusicPlayer.css';
import { songs } from '../data/songs';

const MusicPlayer = ({ onSongSelect, currentSong, likedSongs, onToggleLike, showOnlyLiked, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSongs = useMemo(() => {
    let baseSongs = songs;
    if (showOnlyLiked) {
      baseSongs = songs.filter(song => likedSongs.includes(song.id));
    }
    if (!searchQuery.trim()) {
      return baseSongs;
    }
    const query = searchQuery.toLowerCase();
    return baseSongs.filter(song => 
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
  }, [searchQuery, showOnlyLiked, likedSongs]);

  return (
    <div className="music-player">
      <div className="music-header">
        <div className="header-top">
          <h1>Music Library</h1>
          <div className="header-controls">
            <button className="logout-btn-header" onClick={onLogout}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search songs, artists, or albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              className="clear-search"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {filteredSongs.length === 0 ? (
        <div className="loading" style={{fontSize: '1.2rem', color: '#b3b3b3', textAlign: 'center', marginTop: '40px'}}>
          {searchQuery ? `No songs found for "${searchQuery}"` : 'No songs available'}
        </div>
      ) : (
        <div className="songs-grid">
          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className={`song-card${currentSong?.id === song.id ? ' active' : ''}`}
              onClick={() => onSongSelect(song)}
            >
              <div className="song-cover">
                <img src={song.cover} alt={song.title} />
                <div className="song-overlay">
                  <button className="play-button">
                    <span role="img" aria-label="play">▶️</span>
                  </button>
                </div>
              </div>
              <div className="song-info">
                <h3 className="song-title">{song.title}</h3>
                <p className="song-artist">{song.artist}</p>
                <p className="song-album">{song.album}</p>
              </div>
              <div className="song-duration">{song.duration}</div>
              <button
                className={`like-btn${likedSongs.includes(song.id) ? ' liked' : ''}`}
                onClick={e => { e.stopPropagation(); onToggleLike(song.id); }}
                aria-label={likedSongs.includes(song.id) ? 'Unlike' : 'Like'}
              >
                {likedSongs.includes(song.id) ? <Heart fill="#e255a3" color="#e255a3" /> : <HeartOff />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MusicPlayer; 
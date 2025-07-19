import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Shuffle, Repeat } from 'lucide-react';
import './PlayerBar.css';

const PlayerBar = ({ 
  currentSong, 
  isPlaying, 
  onTogglePlayPause, 
  onNextSong,
  onPreviousSong,
  volume, 
  onVolumeChange, 
  currentTime, 
  duration, 
  onProgressChange 
}) => {
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget;
    const clickPosition = (e.clientX - progressBar.getBoundingClientRect().left) / progressBar.offsetWidth;
    const newTime = clickPosition * duration;
    onProgressChange(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    onVolumeChange(newVolume);
  };

  return (
    <div className="player-bar">
      <div className="song-info">
        {currentSong ? (
          <>
            <div className="song-cover">
              <img src={currentSong.cover} alt={currentSong.title} />
            </div>
            <div className="song-details">
              <div className="song-title">{currentSong.title}</div>
              <div className="song-artist">{currentSong.artist}</div>
            </div>
          </>
        ) : (
          <div className="empty-message">No song selected</div>
        )}
      </div>
      <div className="controls">
        <button className="control-btn" disabled={!currentSong}>
          <Shuffle size={18} />
        </button>
        <button className="control-btn" onClick={onPreviousSong} disabled={!currentSong}>
          <SkipBack size={22} />
        </button>
        <button className="play-pause-btn" onClick={onTogglePlayPause} disabled={!currentSong}>
          {isPlaying ? <Pause size={28} /> : <Play size={28} />}
        </button>
        <button className="control-btn" onClick={onNextSong} disabled={!currentSong}>
          <SkipForward size={22} />
        </button>
        <button className="control-btn" disabled={!currentSong}>
          <Repeat size={18} />
        </button>
      </div>
      <div className="progress-container">
        <div className="time-display">{formatTime(currentTime)}</div>
        <div className="progress-bar" onClick={handleProgressClick}>
          <div 
            className="progress-fill" 
            style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
          ></div>
        </div>
        <div className="time-display">{formatTime(duration)}</div>
      </div>
      <div className="volume-controls">
        <button className="volume-btn" disabled={!currentSong}>
          <Volume2 size={18} />
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
        />
      </div>
    </div>
  );
};

export default PlayerBar; 
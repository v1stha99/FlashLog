import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { Slider } from '../components/Slider';
import { calculatePace } from '../utils/format';
import { getSettings, saveLog } from '../utils/storage';

export const QuickLog: React.FC = () => {
  const [distance, setDistance] = useState(0);
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState('Ready');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const settings = getSettings();
    setDistance(settings.defaultDistance);
    setTime(settings.defaultTime);
  }, []);

  const pace = calculatePace(distance, time);

  const handleLogRun = () => {
    if (distance > 0 && time > 0) {
      const timestamp = new Date(`${date}T12:00:00`).getTime();
      saveLog({ distance, time, pace, timestamp });
      setStatus('Saved!');
      setTimeout(() => setStatus('Ready'), 2000);
    } else {
      setStatus('Invalid input');
      setTimeout(() => setStatus('Ready'), 2000);
    }
  };

  return (
    <div className="flex-col h-full">
      <div className="header">
        <h1>FlashLog Run Logger</h1>
        <button className="icon-btn" onClick={handleLogRun} aria-label="Log Run">
          <Play size={20} fill="currentColor" />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="squircle">
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{
              background: 'transparent',
              color: 'var(--text-muted)',
              border: 'none',
              fontFamily: 'inherit',
              fontSize: '0.875rem',
              outline: 'none',
              cursor: 'pointer',
              marginBottom: '1rem',
              textAlign: 'center'
            }}
          />
          <span className="huge-text">{pace}</span>
          <span className="subtitle">MINUTES / KM</span>
        </div>

        <div className="info-row mt-8">
          <div className="info-item">
            <span className="info-label text-muted">Pace</span>
            <span className="info-value">{pace}/km</span>
          </div>
          <div className="info-item">
            <span className="info-label text-muted">Status</span>
            <span className="info-value">{status}</span>
          </div>
        </div>

        <div className="controls-container">
          <Slider
            label="Distance (km)"
            value={distance}
            min={0}
            max={50}
            step={0.1}
            onChange={setDistance}
          />
          <Slider
            label="Time (min)"
            value={time}
            min={0}
            max={300}
            step={1}
            onChange={setTime}
          />
        </div>
      </div>
    </div>
  );
};

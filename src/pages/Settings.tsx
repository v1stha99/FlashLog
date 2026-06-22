import React, { useState, useEffect } from 'react';
import { Slider } from '../components/Slider';
import { getSettings, saveSettings, saveLog } from '../utils/storage';
import { calculatePace } from '../utils/format';

export const Settings: React.FC = () => {
  const [distance, setDistance] = useState(5);
  const [time, setTime] = useState(30);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = getSettings();
    setDistance(s.defaultDistance);
    setTime(s.defaultTime);
  }, []);

  const handleSave = () => {
    saveSettings({ defaultDistance: distance, defaultTime: time });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        
        let count = 0;
        // Skip header row if it contains letters
        const startIndex = lines[0].match(/[a-zA-Z]/) ? 1 : 0;

        for (let i = startIndex; i < lines.length; i++) {
          const parts = lines[i].split(',');
          if (parts.length >= 2) {
            const d = parseFloat(parts[0]);
            const t = parseFloat(parts[1]);
            
            if (!isNaN(d) && !isNaN(t) && d > 0 && t > 0) {
              let timestamp = Date.now();
              if (parts[2]) {
                const parsedDate = new Date(parts[2]).getTime();
                if (!isNaN(parsedDate)) {
                  timestamp = parsedDate;
                }
              }

              saveLog({
                distance: d,
                time: Math.round(t),
                pace: calculatePace(d, Math.round(t)),
                timestamp
              });
              count++;
            }
          }
        }
        alert(`Successfully imported ${count} logs!`);
        // Reset file input
        event.target.value = '';
      } catch (err) {
        alert("Failed to parse CSV file. Ensure format is: distance(km),time(min),date(optional)");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex-col h-full p-4 relative" style={{ paddingBottom: '80px' }}>
      <div className="header" style={{ padding: '0 0 1.5rem 0' }}>
        <h1>Smart Defaults</h1>
      </div>

      <p className="text-muted mb-8" style={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
        Set your typical run targets. FlashLog will automatically initialize the Quick-Log sliders to these values.
      </p>

      <div className="flex-col gap-8 mb-8">
        <Slider
          label="Default Dist (km)"
          value={distance}
          min={0}
          max={50}
          step={0.1}
          onChange={setDistance}
        />
        <Slider
          label="Default Time (min)"
          value={time}
          min={0}
          max={300}
          step={1}
          onChange={setTime}
        />
      </div>

      <button 
        onClick={handleSave}
        style={{
          backgroundColor: saved ? '#22c55e' : 'var(--primary-color)',
          color: 'white',
          border: 'none',
          padding: '1rem',
          borderRadius: '0.5rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'background-color 0.2s',
          marginBottom: '2rem'
        }}
      >
        {saved ? 'Saved!' : 'Save Preferences'}
      </button>

      <div className="header" style={{ padding: '1.5rem 0 0.5rem 0', borderTop: '1px solid var(--surface-border)' }}>
        <h1>Data Management</h1>
      </div>

      <div className="flex-col gap-4 mt-4">
        <label 
          style={{
            backgroundColor: 'var(--surface-color)',
            color: 'var(--text-main)',
            border: '1px solid var(--primary-color)',
            padding: '1rem',
            borderRadius: '0.5rem',
            fontWeight: 600,
            cursor: 'pointer',
            textAlign: 'center',
            display: 'block'
          }}
        >
          Import CSV Logs
          <input 
            type="file" 
            accept=".csv" 
            onChange={handleFileUpload} 
            style={{ display: 'none' }} 
          />
        </label>
        <p className="text-muted mb-2 text-center" style={{ fontSize: '0.75rem' }}>
          Format: distance(km),time(min),date(YYYY-MM-DD)
        </p>
      </div>
    </div>
  );
};

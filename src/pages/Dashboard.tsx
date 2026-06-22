import React, { useEffect, useState, useRef } from 'react';
import { getLogs, type RunLog } from '../utils/storage';
import { formatDate } from '../utils/format';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUp, ArrowDown } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [logs, setLogs] = useState<RunLog[]>([]);
  const [visibleCount, setVisibleCount] = useState(7);

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  const chartData = logs.slice(0, 7).reverse().map(log => ({
    date: new Date(log.timestamp).toLocaleDateString('en-US', { weekday: 'short' }),
    distance: log.distance
  }));

  const visibleLogs = logs.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, logs.length));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="flex-col h-full p-4 relative">
      <div className="header" style={{ padding: '0 0 1.5rem 0' }}>
        <h1>Progress Dashboard</h1>
      </div>

      <div style={{ height: '200px', width: '100%', marginBottom: '2rem', flexShrink: 0 }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="date" stroke="#a0a0a0" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#a0a0a0" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: '#333333' }}
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333333', borderRadius: '8px' }}
              />
              <Bar dataKey="distance" fill="#4378ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-muted">
            No running data yet.
          </div>
        )}
      </div>

      <h2 className="subtitle mb-4">RECENT SESSIONS</h2>
      
      <div 
        className="flex-col gap-4 custom-scrollbar" 
        style={{ paddingBottom: '2rem', paddingRight: '0.5rem' }}
      >
        {logs.length === 0 && <div className="text-muted text-center mt-4">Go log your first run!</div>}
        {visibleLogs.map(log => (
          <div key={log.id} className="flex justify-between items-center p-4" style={{ backgroundColor: 'var(--surface-color)', borderRadius: '1rem' }}>
            <div className="flex-col gap-2">
              <span className="font-medium">{log.distance} km in {log.time} min</span>
              <span className="text-muted" style={{ fontSize: '0.75rem' }}>{formatDate(log.timestamp)}</span>
            </div>
            <div className="font-bold text-primary">{log.pace}/km</div>
          </div>
        ))}

        {visibleCount < logs.length && (
          <button 
            onClick={handleLoadMore}
            style={{
              backgroundColor: 'transparent',
              color: 'var(--primary-color)',
              border: '1px solid var(--primary-color)',
              padding: '1rem',
              borderRadius: '0.5rem',
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            Load 10 More
          </button>
        )}
      </div>

      {logs.length > 5 && (
        <div style={{ position: 'fixed', bottom: '80px', right: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', zIndex: 50 }}>
          <button onClick={scrollToTop} className="icon-btn" style={{ backgroundColor: 'var(--primary-color)', opacity: 0.9 }}>
            <ArrowUp size={20} />
          </button>
          <button onClick={scrollToBottom} className="icon-btn" style={{ backgroundColor: 'var(--primary-color)', opacity: 0.9 }}>
            <ArrowDown size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

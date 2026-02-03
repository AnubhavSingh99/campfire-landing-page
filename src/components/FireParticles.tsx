import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  isEmber: boolean;
}

const FireParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 8 + Math.random() * 12,
        isEmber: Math.random() > 0.7,
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient overlay */}
      <div className="absolute inset-0 gradient-radial opacity-50" />
      
      {/* Glow orbs */}
      <div 
        className="glow-orb w-96 h-96 -top-48 left-1/4"
        style={{ animationDelay: '0s' }}
      />
      <div 
        className="glow-orb w-64 h-64 top-1/3 right-1/4"
        style={{ animationDelay: '2s' }}
      />
      
      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`particle ${particle.isEmber ? 'ember' : ''}`}
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FireParticles;

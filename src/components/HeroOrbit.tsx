import React from 'react';
import {
  Cpu,
  Code2,
  Database,
  Terminal,
  Sparkles,
  Bot,
  Server,
  Network,
  Layers,
  GitBranch,
  Binary,
  Workflow
} from 'lucide-react';

export const HeroOrbit: React.FC = () => {
  // Inner ring: 6 elements, 60s clockwise
  const innerItems = [
    { Icon: Cpu, color: '#3b82f6', angle: 0 },
    { Icon: Code2, color: '#10b981', angle: 60 },
    { Icon: Database, color: '#f59e0b', angle: 120 },
    { Icon: Terminal, color: '#ef4444', angle: 180 },
    { Icon: Sparkles, color: '#8b5cf6', angle: 240 },
    { Icon: Bot, color: '#06b6d4', angle: 300 },
  ];

  // Outer ring: 6 elements, 90s counter-clockwise
  const outerItems = [
    { Icon: Server, color: '#f97316', angle: 30 },
    { Icon: Network, color: '#ec4899', angle: 90 },
    { Icon: Layers, color: '#14b8a6', angle: 150 },
    { Icon: GitBranch, color: '#6366f1', angle: 210 },
    { Icon: Binary, color: '#84cc16', angle: 270 },
    { Icon: Workflow, color: '#eab308', angle: 330 },
  ];

  return (
    <div className="hero-background-container" aria-hidden="true">
      {/* Inner Orbit Circle */}
      <div className="hero-orbit orbit-inner">
        {innerItems.map((item, idx) => (
          <div
            key={`inner-${idx}`}
            className="orbit-item"
            style={{
              transform: `translate(-50%, -50%) rotate(${item.angle}deg)`,
            }}
          >
            <div
              className="orbit-icon-container"
              style={{
                transform: `rotate(-${item.angle}deg)`,
              }}
            >
              <div
                className="orbit-icon-wrapper"
                style={{ color: item.color }}
              >
                <item.Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Outer Orbit Circle */}
      <div className="hero-orbit-outer orbit-outer">
        {outerItems.map((item, idx) => (
          <div
            key={`outer-${idx}`}
            className="orbit-item"
            style={{
              transform: `translate(-50%, -50%) rotate(${item.angle}deg)`,
            }}
          >
            <div
              className="orbit-icon-container"
              style={{
                transform: `rotate(-${item.angle}deg)`,
              }}
            >
              <div
                className="orbit-icon-wrapper"
                style={{ color: item.color }}
              >
                <item.Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


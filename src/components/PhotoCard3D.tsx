import React, { useRef, useCallback } from 'react';

export const PhotoCard3D: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) / (rect.width / 2);
    const deltaY = (e.clientY - centerY) / (rect.height / 2);

    const rotateY = deltaX * 10;
    const rotateX = -deltaY * 8;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }, []);

  const handleMouseEnter = useCallback(() => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 0.1s linear';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    }
  }, []);

  return (
    <div className="photo-stage">
      {/* 3D Photo Card (Only image + overlay + name label inside) */}
      <div
        ref={cardRef}
        className="photo-card-3d"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img
          src="/profile.jpg"
          alt="Vipul Mali"
          loading="eager"
        />

        <div className="photo-overlay" />

        <div className="photo-label">
          <div className="photo-label-name">
            Vipul <em>Mali</em>
          </div>
          <div className="photo-label-role">
            AI &amp; SOFTWARE DEVELOPER
          </div>
        </div>
      </div>

      {/* Floating Top-Right Badge: Sibling of card, NOT clipped by overflow:hidden */}
      <div className="photo-badge-float">
        <span className="status-dot"></span>
        <span>B.Tech IT · 2028</span>
      </div>

      {/* Floating Left-Torso Badge: Positioned cleanly at bottom:100px so it never overlaps the name */}
      <div className="photo-badge-bottom">
        SVKM's IOT, Dhule
      </div>
    </div>
  );
};

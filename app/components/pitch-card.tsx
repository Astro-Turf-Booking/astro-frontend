"use client";

import type { Pitch } from "../lib/turfs";

interface PitchCardProps {
  pitch: Pitch;
  selectedSlot: string;
  onSelectSlot: (pitchId: string, slot: string) => void;
  onBookPitch: (pitch: Pitch) => void;
}

export function PitchCard({
  pitch,
  selectedSlot,
  onSelectSlot,
  onBookPitch,
}: PitchCardProps) {
  return (
    <article className="pitch-card">
      {/* Visual Card Header */}
      <div className="pitch-card-thumb">
        <svg className="pitch-mini-vector" viewBox="0 0 200 120" fill="none">
          <rect
            x="10"
            y="10"
            width="180"
            height="100"
            stroke="#f8f8ef"
            strokeWidth="2"
            rx="4"
          />
          <line
            x1="100"
            y1="10"
            x2="100"
            y2="110"
            stroke="#f8f8ef"
            strokeWidth="2"
          />
          <circle
            cx="100"
            cy="60"
            r="24"
            stroke="#f8f8ef"
            strokeWidth="2"
          />
          <rect
            x="10"
            y="32"
            width="36"
            height="56"
            stroke="#f8f8ef"
            strokeWidth="2"
          />
          <rect
            x="154"
            y="32"
            width="36"
            height="56"
            stroke="#f8f8ef"
            strokeWidth="2"
          />
        </svg>
        <span className="pitch-tag-topleft">
          {pitch.format.join(" • ").toUpperCase()}
        </span>
        <span className="pitch-tag-topright">
          ★ {pitch.rating} ({pitch.reviewCount})
        </span>
        <div className="pitch-thumb-center">
          <div className="pitch-thumb-surface">{pitch.surface}</div>
          <div className="pitch-thumb-sub">{pitch.city} Ground</div>
        </div>
      </div>

      {/* Card Content */}
      <div className="pitch-card-body">
        <div className="pitch-card-header">
          <h3 className="pitch-card-title">{pitch.name}</h3>
          <p className="pitch-card-location">
            📍 {pitch.location} •{" "}
            <span style={{ color: "#638747", fontWeight: 600 }}>
              {pitch.distance}
            </span>
          </p>
        </div>

        <p className="pitch-card-description">{pitch.description}</p>

        <div className="pitch-card-amenities">
          {pitch.amenities.map((amenity) => (
            <span key={amenity} className="amenity-pill">
              {amenity}
            </span>
          ))}
        </div>

        {/* Interactive Slot Selector */}
        <div className="pitch-card-slots">
          <div className="slots-label">
            <span>Today&apos;s Available Slots</span>
            <span style={{ color: "#638747" }}>● Live inventory</span>
          </div>
          <div className="slot-buttons-row">
            {pitch.slots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`slot-btn ${selectedSlot === slot ? "selected" : ""}`}
                onClick={() => onSelectSlot(pitch.id, slot)}
                aria-label={`Select slot at ${slot}`}
              >
                {slot}
              </button>
            ))}
          </div>

          {/* Price in Cedis & Book Action */}
          <div className="pitch-card-actions">
            <div className="pitch-price">
              <span className="pitch-price-val">GH₵{pitch.pricePerHour}</span>
              <span className="pitch-price-unit">per 60m session</span>
            </div>
            <button
              type="button"
              className="button button-green pitch-book-btn"
              onClick={() => onBookPitch(pitch)}
            >
              Book {selectedSlot} <span>↗</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

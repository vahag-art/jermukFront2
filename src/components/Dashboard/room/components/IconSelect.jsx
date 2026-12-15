"use client";
import { useState } from "react";
import { icons } from "@/data/icons";

export default function IconSelect({ value, onChange }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredIcons = Object.entries(icons).filter(([key]) =>
    key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="icon-select-wrapper">
      <input
        className="form-control"
        type="text"
        placeholder="Search icon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: "8px" }}
      />

      <div className="icon-select-grid">
        {filteredIcons.slice(0, 100).map(([key, IconComponent]) => (
          <div
            key={key}
            className={`icon-select-item ${
              value === key ? "selected" : ""
            }`}
            onClick={() => onChange(key)}
          >
            <IconComponent size={20} />
            <span>{key}</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        .icon-select-wrapper {
          border: 1px solid #ccc;
          padding: 10px;
          border-radius: 6px;
          max-height: 220px;
          overflow-y: auto;
        }
        .icon-select-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill);
          gap: 10px;
        }
        .icon-select-item {
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          padding: 6px;
          border-radius: 4px;
          border: 1px solid transparent;
          font-size: 12px;
        }
        .icon-select-item.selected {
          background: #eef;
          border-color: #88f;
        }
        .icon-select-item:hover {
          background: #f5f5f5;
        }
      `}</style>
    </div>
  );
}
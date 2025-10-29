import React from "react";
import { useThemeStore } from "../store/useThemeStore";
import { PaletteIcon } from "lucide-react";
import { THEMES } from "../constants/index.js";

const ThemeSelector = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="dropdown dropdown-end">
      {/* Button to open dropdown */}
      <button tabIndex={0} className="btn btn-ghost btn-circle">
        <PaletteIcon className="w-5 h-5" />
      </button>

      {/* Dropdown content */}
      <div
        tabIndex={0}
        className="dropdown-content mt-2 shadow-lg bg-base-100 rounded-2xl w-56 border border-base-content max-h-80 overflow-y-auto"
      >
        {THEMES.map((t) => {
          const isActive = theme === t.name;
          return (
            <div
              key={t.name}
              className={`flex items-center justify-between p-2 cursor-pointer rounded-xl transition-colors ${
                isActive
                  ? "bg-primary text-primary-content"
                  : "hover:bg-base-200"
              }`}
              onClick={() => setTheme(t.name)}
            >
              {/* Theme Label */}
              <span className="font-medium text-sm">{t.label}</span>

              {/* Color Palette */}
              <div className="flex gap-1">
                {t.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className="w-5 h-5 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSelector;

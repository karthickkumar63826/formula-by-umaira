"use client";

import { WEBINAR_THEME_NAMES, WEBINAR_THEMES } from "@/constants/webinarThemes";

export default function ThemeSelector({ value, onChange }) {
  return (
    <div className="space-y-4">
      {/* Header */}

      <div>
        <h3 className="text-sm font-semibold text-gray-900">Webinar Theme</h3>

        <p className="mt-1 text-sm text-gray-500">
          Choose a color palette for this webinar landing page.
        </p>
      </div>

      {/* Theme Grid */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {WEBINAR_THEME_NAMES.map((themeName) => {
          const theme = WEBINAR_THEMES[themeName];
          const isSelected = value === themeName;

          return (
            <button
              key={themeName}
              type="button"
              onClick={() => onChange(themeName)}
              className={`group relative overflow-hidden rounded-xl border p-3 text-left transition-all duration-200 ${
                isSelected
                  ? "border-gray-900 ring-2 ring-gray-900/10"
                  : "border-gray-200 hover:border-gray-400 hover:shadow-sm"
              }`}
              style={{
                backgroundColor: theme.background,
              }}
            >
              {/* Color Preview */}

              <div className="flex h-12 overflow-hidden rounded-lg border border-black/5">
                <div
                  className="flex-1"
                  style={{
                    backgroundColor: theme.primary,
                  }}
                />

                <div
                  className="flex-1"
                  style={{
                    backgroundColor: theme.secondary,
                  }}
                />

                <div
                  className="flex-1"
                  style={{
                    backgroundColor: theme.accent,
                  }}
                />
              </div>

              {/* Theme Name */}

              <div className="mt-3 flex items-center justify-between">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{
                    color: theme.text,
                  }}
                >
                  {themeName}
                </span>

                {isSelected && (
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                    style={{
                      backgroundColor: theme.primary,
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

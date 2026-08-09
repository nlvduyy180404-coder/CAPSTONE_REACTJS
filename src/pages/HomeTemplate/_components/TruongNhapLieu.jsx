import { useState } from "react";

export default function TruongNhapLieu({
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
  error,
  laMatKhau = false,
}) {
  const [hienMatKhau, setHienMatKhau] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-300">
        {label}
      </label>

      <div className="relative">
        <input
          type={laMatKhau && hienMatKhau ? "text" : type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full rounded-lg border bg-[#0b0b1a]/50 px-4 py-3 text-[15px] text-white placeholder-gray-500 outline-none transition-all duration-300 ${
            error
              ? "border-red-500 focus:border-red-500 focus:shadow-[0_0_10px_rgba(239,68,68,0.2)]"
              : "border-white/10 focus:border-orange-500 focus:shadow-[0_0_15px_rgba(249,115,22,0.3)]"
          }`}
        />

        {laMatKhau && (
          <button
            type="button"
            onClick={() => setHienMatKhau((truoc) => !truoc)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            aria-label={hienMatKhau ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15a3 3 0 100-6 3 3 0 000 6z"
              />
              {hienMatKhau && (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3l18 18"
                />
              )}
            </svg>
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

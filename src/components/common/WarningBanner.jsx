import React, { useState } from "react";

function WarningBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative w-full bg-yellow-400 px-6 py-3 text-center text-[13px] font-medium text-yellow-900">
      ⚠️ This is a <strong>student project</strong> and is <strong>not affiliated with Coinbase</strong> in any way. Do not enter real personal or financial information.
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-yellow-900 hover:text-black font-bold text-[16px]"
      >
        ✕
      </button>
    </div>
  );
}

export default WarningBanner;
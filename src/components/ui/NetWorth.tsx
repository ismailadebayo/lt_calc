import React, { useState } from "react";

interface NetWorthCardProps {
  amount: string;
  isMobile: boolean;
}

const NetWorthCard: React.FC<NetWorthCardProps> = ({ amount, isMobile }) => {
  const [isHidden, setIsHidden] = useState(false);

  const toggleVisibility = () => setIsHidden(!isHidden);
  const displayAmount = isHidden ? "₦ * * * * * * *" : amount;

  if (isMobile) {
    return (
      <div
        style={{
          backgroundImage: `url('/assets/images/RED.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="relative w-full h-[180px] text-white rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="absolute inset-0 z-10 pointer-events-none">
          <img
            src="/assets/images/offCut.png"
            alt=""
            className="w-full h-full object-cover opacity-70"
          />
        </div>

        <div className="relative z-20 h-full flex items-center justify-between p-4">
          <div className="flex flex-col justify-between h-full py-2">
            <div>
              <p className="text-xs font-medium mb-2">Your networth</p>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{displayAmount}</h1>
                <button
                  onClick={toggleVisibility}
                  className="bg-white/40 backdrop-blur-sm hover:bg-white/50 text-white rounded-full p-1.5 shadow-md transition-all flex-shrink-0"
                >
                  {isHidden ? (
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="w-[150px] relative mt-auto">
              <img
                src="/assets/images/graphLine.png"
                alt="Trend"
                className="w-full h-auto"
                style={{ marginBottom: "-10px", transform: "translateY(5px)" }}
              />
              <img
                src="/assets/images/graph.png"
                alt="Graph"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="flex items-end h-full pb-2">
            <img
              src="/assets/images/moneyBag.svg"
              alt="Money bag"
              className="w-[120px] h-auto opacity-95"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundImage: `url('/assets/images/RED.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="relative w-full max-w-[700px] h-[280px] text-white rounded-2xl shadow-lg overflow-hidden"
    >
      <div className="absolute inset-0 z-10 pointer-events-none">
        <img
          src="/assets/images/offCut.png"
          alt=""
          className="w-full h-full object-cover opacity-70"
        />
      </div>

      <div className="relative z-20 h-full flex justify-between p-6 lg:p-8">
        <div className="flex flex-col justify-between h-full">
          <div>
            <p className="text-base font-medium mb-4">Your networth</p>
            <h1 className="text-4xl lg:text-5xl font-bold">{displayAmount}</h1>
          </div>

          <div className="w-[240px] lg:w-[260px] relative">
            <img
              src="/assets/images/graphLine.png"
              alt="Trend"
              className="w-full h-auto"
              style={{ marginBottom: "-15px", transform: "translateY(8px)" }}
            />
            <img
              src="/assets/images/graph.png"
              alt="Graph"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="flex flex-col h-full items-end justify-between">
          <div
            onClick={toggleVisibility}
            className="bg-white/40 backdrop-blur-sm hover:bg-white/50 text-white rounded-full px-4 py-2 text-sm font-light shadow-md cursor-pointer transition-all select-none"
          >
            {isHidden ? "Show Networth" : "Hide Networth"}
          </div>
          <img
            src="/assets/images/moneyBag.svg"
            alt="Money bag"
            className="w-[200px] xl:w-[240px] h-auto opacity-95"
          />
        </div>
      </div>
    </div>
  );
};

export default NetWorthCard;

/* eslint-disable @next/next/no-img-element */
'use client';
import React from "react";
import { useRouter } from "next/navigation";

interface ActionCardProps {
  icon: string;
  title: string;
  afterBreak?: string;
  description: string;
  to?: string;
  disabled?: boolean;
  isMobile?: boolean;
}

const ActionCard: React.FC<ActionCardProps> = ({
  icon,
  title,
  afterBreak,
  description,
  to = "/",
  disabled = false,
  isMobile = false,
}) => {
  const router = useRouter();

  const handleClick = () => {
    if (!disabled && to) {
      router.push(to);
    }
  };

  return (
    <div 
      onClick={handleClick}
      className={`
        relative w-full rounded-2xl shadow-md flex flex-col justify-between
        transition-all duration-300 ease-in-out py-5
        ${isMobile ? 'p-3 h-[220px]' : 'p-4 h-[220px]'}
        ${disabled 
          ? 'bg-gray-100 cursor-not-allowed opacity-60' 
          : 'bg-white cursor-pointer hover:shadow-xl hover:-translate-y-1'
        }
      `}
    >
      {/* Icon */}
      <div className={`absolute top-3 right-3 bg-[#FFE4E3] rounded-xl flex items-center justify-center shadow-sm ${
        isMobile ? 'w-10 h-10' : 'w-12 h-12'
      }`}>
        <img 
          src={icon} 
          alt={title} 
          className={`object-contain ${isMobile ? 'w-5 h-5' : 'w-6 h-6'}`}
        />
      </div>

      {/* Coming Soon Badge */}
      {disabled && (
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center rounded-md font-medium bg-gray-200 text-gray-500 ${
            isMobile ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-xs'
          }`}>
            Coming Soon
          </span>
        </div>
      )}

      {/* Content */}
      <div className={`flex-1 flex flex-col justify-between ${
        disabled ? (isMobile ? 'pt-9' : 'pt-12') : (isMobile ? 'pt-2' : 'pt-2')
      }`}>
        {/* Title with proper padding to avoid icon overlap */}
        <h3 className={`font-bold leading-tight ${
          disabled ? 'text-gray-400' : 'text-[#BF0401]'
        } ${
          isMobile ? 'text-sm pr-12' : 'text-lg pr-14'
        }`}
        style={{
          wordBreak: 'break-word',
          overflowWrap: 'break-word',
          hyphens: 'auto',
        }}>
          {title}
          {afterBreak && <><br />{afterBreak}</>}
        </h3>

        <p className={`leading-relaxed ${
          disabled ? 'text-gray-400' : 'text-gray-600'
        } ${
          isMobile ? 'text-xs mt-3' : 'text-sm mt-2'
        }`}
        style={{
          wordBreak: 'break-word',
          overflowWrap: 'break-word',
        }}>
          {description}
        </p>
      </div>
    </div>
  );
};

export default ActionCard;
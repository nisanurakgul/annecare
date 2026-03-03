import React from 'react';
import { motion } from 'motion/react';
import { tokens } from '../theme/tokens';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const AppScreen: React.FC<{ children: React.ReactNode; className?: string; withGradient?: boolean }> = ({ children, className, withGradient = true }) => {
  return (
    <div 
      className={cn(
        "min-h-screen w-full max-w-md mx-auto relative overflow-hidden flex flex-col",
        withGradient ? "bg-gradient-to-br from-[#FF9A9E] to-[#FAD0C4]" : "bg-white",
        className
      )}
    >
      {children}
    </div>
  );
};

export const AppCard: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className, onClick }) => {
  return (
    <motion.div
      whileHover={onClick ? { scale: 0.98 } : {}}
      whileTap={onClick ? { scale: 0.95 } : {}}
      onClick={onClick}
      className={cn(
        "bg-white rounded-[22px] p-4 shadow-soft",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const PrimaryButton: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string; 
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  isLoading?: boolean;
}> = ({ children, onClick, className, variant = 'primary', isLoading }) => {
  const variants = {
    primary: "bg-[#FF7E8B] text-white shadow-md",
    secondary: "bg-[#FFB5B5] text-white",
    outline: "border-2 border-[#FF7E8B] text-[#FF7E8B]",
    danger: "bg-red-500 text-white",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={isLoading}
      className={cn(
        "w-full py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all",
        variants[variant],
        isLoading && "opacity-70 cursor-not-allowed",
        className
      )}
    >
      {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
      {children}
    </motion.button>
  );
};

export const IconTile: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  description?: string;
  onClick: () => void;
  className?: string;
}> = ({ icon, label, description, onClick, className }) => {
  return (
    <AppCard 
      onClick={onClick}
      className={cn("flex flex-col items-center justify-center text-center p-6 gap-3", className)}
    >
      <div className="w-14 h-14 rounded-2xl bg-[#FFF0F0] flex items-center justify-center text-[#FF7E8B]">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-[#2D3436] text-sm">{label}</h3>
        {description && <p className="text-xs text-[#636E72] mt-1">{description}</p>}
      </div>
    </AppCard>
  );
};

export const Chip: React.FC<{ 
  label: string; 
  active?: boolean; 
  onClick?: () => void;
  variant?: 'default' | 'success' | 'warning' | 'error';
}> = ({ label, active, onClick, variant = 'default' }) => {
  const variants = {
    default: active ? "bg-[#FF7E8B] text-white" : "bg-white text-[#636E72] border border-gray-100",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    error: "bg-red-100 text-red-700",
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-1.5 rounded-full text-xs font-medium transition-all shadow-sm",
        variants[variant]
      )}
    >
      {label}
    </button>
  );
};

export const LoadingState: React.FC = () => (
  <div className="flex-1 flex flex-col items-center justify-center gap-4 p-10">
    <Loader2 className="w-10 h-10 text-[#FF7E8B] animate-spin" />
    <p className="text-[#636E72] font-medium">Yükleniyor...</p>
  </div>
);

export const EmptyState: React.FC<{ message: string; onAction?: () => void; actionLabel?: string }> = ({ message, onAction, actionLabel }) => (
  <div className="flex-1 flex flex-col items-center justify-center text-center p-10 gap-6">
    <div className="w-20 h-20 rounded-full bg-white/50 flex items-center justify-center">
      <span className="text-4xl">🌸</span>
    </div>
    <p className="text-[#636E72] font-medium">{message}</p>
    {onAction && (
      <PrimaryButton onClick={onAction} className="max-w-[200px]">
        {actionLabel || 'Ekle'}
      </PrimaryButton>
    )}
  </div>
);

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy';
  const subColor = variant === 'light' ? 'text-silver-blue' : 'text-brand';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/optimized/logo-mark.png"
        alt="Daval Logistics DL logo"
        width="128"
        height="126"
        className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
      />
      <div className="leading-tight">
        <div className={`font-heading text-lg font-extrabold tracking-tight ${textColor}`}>
          Daval<span className={subColor}> Logistics</span>
        </div>
        <div className={`text-[0.625rem] font-medium uppercase tracking-[0.18em] ${variant === 'light' ? 'text-silver-blue/80' : 'text-silver-blue'}`}>
          Executive Transport
        </div>
      </div>
    </div>
  );
}

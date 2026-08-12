type BrandLogoProps = {
  className?: string;
  compact?: boolean;
};

export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <span className={`brand-avatar${compact ? " brand-avatar--compact" : ""} ${className}`}>
      <img src="/assets/pixelheads-avatar.svg" alt="" />
    </span>
  );
}

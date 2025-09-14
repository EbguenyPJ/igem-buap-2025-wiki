export function WaveDivider() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-[150px] overflow-hidden">
      <svg
        viewBox="0 0 500 150"
        preserveAspectRatio="none" 
        className="h-full w-full"
      >
        <path
          d="M0.00,49.98 C149.99,150.00 349.20,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
          className="stroke-none fill-[var(--color-background)]"
        ></path>
      </svg>
    </div>
  );
}
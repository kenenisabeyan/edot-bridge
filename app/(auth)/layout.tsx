export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center bg-[#151B30]">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 20%, rgba(14,165,233,0.14), transparent 55%)",
        }}
      />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

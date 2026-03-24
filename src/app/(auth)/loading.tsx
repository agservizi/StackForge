export default function AuthLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <div className="h-8 w-32 mx-auto bg-muted animate-pulse rounded-lg" />
          <div className="h-4 w-48 mx-auto bg-muted animate-pulse rounded" />
        </div>
        <div className="rounded-2xl border bg-card p-8 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-16 bg-muted animate-pulse rounded" />
              <div className="h-10 w-full bg-muted animate-pulse rounded-lg" />
            </div>
          ))}
          <div className="h-10 w-full bg-muted animate-pulse rounded-lg mt-2" />
        </div>
      </div>
    </div>
  );
}

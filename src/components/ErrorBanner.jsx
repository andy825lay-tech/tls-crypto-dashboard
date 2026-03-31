function ErrorBanner({ message }) {
  return (
    <div className="rounded-2xl border border-bear/30 bg-bear/10 px-4 py-3 text-sm text-rose-100">
      {message}
    </div>
  );
}

export default ErrorBanner;

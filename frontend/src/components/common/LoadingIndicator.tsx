export function LoadingIndicator({ label = "Loading" }: { label?: string }) {
  return (
    <span className="ui-loading" role="status" aria-live="polite">
      <span className="ui-loading-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {label}
    </span>
  );
}

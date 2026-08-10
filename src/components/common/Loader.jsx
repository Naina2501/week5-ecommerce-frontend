function Loader({ label = "Loading..." }) {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;

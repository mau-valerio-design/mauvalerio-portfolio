// Slow-moving mesh of blurred, morphing color blobs — an ambient gradient background.
export default function GradientMesh() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-void">
      <div className="mesh-blob mesh-blob-1" />
      <div className="mesh-blob mesh-blob-2" />
      <div className="mesh-blob mesh-blob-3" />
      <div className="mesh-blob mesh-blob-4" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-void/30 to-void/5" />
    </div>
  );
}

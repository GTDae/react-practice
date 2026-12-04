// The prop was being copied into state, and state only reads its starting
// value once. Use the prop directly and it always follows the parent.
export default function Clock({ color, time }) {
  return (
    <h1 style={{ color: color }}>
      {time}
    </h1>
  );
}

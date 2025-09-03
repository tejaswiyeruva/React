export default function Message({ text, theme}) {
  return (
    <div>
        <h2>The theme is <em>{theme}</em></h2>
      <span>{text}</span>
    </div>
  );
}
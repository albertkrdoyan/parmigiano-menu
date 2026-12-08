
import "../Styles/Snowfall.css";

const snowflakes = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  animationDuration: `${5 + Math.random() * 10}s`,
  animationDelay: `${Math.random() * 10}s`,
  size: `${3 + Math.random() * 5}px`,
  opacity: 0.3 + Math.random() * 0.7,
}));

export default function Snowfall() {
  return (
    <div className="snowfall">
      {snowflakes.map((snow) => (
        <span
          key={snow.id}
          className="snowflake"
          style={{
            left: snow.left,
            animationDuration: snow.animationDuration,
            animationDelay: snow.animationDelay,
            width: snow.size,
            height: snow.size,
            opacity: snow.opacity,
          }}
        />
      ))}
    </div>
  );
}

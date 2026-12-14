import "../Styles/Snowfall.css";

const snowflakeImages = [
  "/Snowflakes/snowflake-1.svg",
  "/Snowflakes/snowflake-2.svg",
  "/Snowflakes/snowflake-3.svg",
  "/Snowflakes/snowflake-4.svg",
  "/Snowflakes/snowflake-5.svg",
];

const shuffleImages = (count) => {
  const images = [];

  while (images.length < count) {
    images.push(...snowflakeImages);
  }

  return images.sort(() => Math.random() - 0.5).slice(0, count);
};

const createSnowflakes = (count, settings) => {
  const images = shuffleImages(count);

  return Array.from({ length: count }, (_, i) => ({
    id: i,
    image: images[i],

    left: Math.random() * 100,
    size: settings.minSize + Math.random() * settings.sizeRange,
    duration: settings.minDuration + Math.random() * settings.durationRange,
    delay: -Math.random() * 20,
    drift: -settings.wind + Math.random() * settings.wind * 2,

    sway: 10 + Math.random() * 30,

    opacity: Math.min(
      1,
      settings.minOpacity + Math.random() * settings.opacityRange,
    ),

    blur: settings.blur,
    rotation: Math.random() * 360,
  }));
};

const layers = [
  {
    name: "background",
    flakes: createSnowflakes(35, {
      minSize: 3,
      sizeRange: 3,
      minDuration: 15,
      durationRange: 12,
      wind: 35,
      minOpacity: 0.4,
      opacityRange: 0.35,
      blur: 0.4,
    }),
  },
  {
    name: "middle",
    flakes: createSnowflakes(35, {
      minSize: 5,
      sizeRange: 5,
      minDuration: 9,
      durationRange: 8,
      wind: 85,
      minOpacity: 0.65,
      opacityRange: 0.3,
      blur: 0.2,
    }),
  },
  {
    name: "foreground",
    flakes: createSnowflakes(30, {
      minSize: 10,
      sizeRange: 8,
      minDuration: 5,
      durationRange: 5,
      wind: 100,
      minOpacity: 0.65,
      opacityRange: 0.3,
      blur: 1,
    }),
  },
];

const setSnowflakeStyles = (element, snow) => {
  if (!element) return;

  element.style.setProperty("--left", `${snow.left}%`);
  element.style.setProperty("--size", `${snow.size}px`);
  element.style.setProperty("--duration", `${snow.duration}s`);
  element.style.setProperty("--delay", `${snow.delay}s`);
  element.style.setProperty("--drift", `${snow.drift}px`);
  element.style.setProperty("--sway", `${snow.sway}px`);
  element.style.setProperty("--opacity", snow.opacity);
  element.style.setProperty("--blur", `${snow.blur}px`);
  element.style.setProperty("--rotation", `${snow.rotation}deg`);
};

export default function Snowfall() {
  return (
    <div className="snowfall">
      {layers.map((layer) => (
        <div className={`snow-layer ${layer.name}`} key={layer.name}>
          {layer.flakes.map((snow) => (
            <img
              key={snow.id}
              ref={(element) => setSnowflakeStyles(element, snow)}
              src={snow.image}
              className="snowflake"
              alt=""
              draggable="false"
            />
          ))}
        </div>
      ))}
    </div>
  );
}

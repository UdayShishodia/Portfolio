// A car seen from above, nose up, for the NordLot drawing on Home. Paint
// colour comes from the `color` prop (see .car in pages.css).
export default function Car({ color = 'white', className = '' }) {
  return (
    <svg
      viewBox="0 0 200 400"
      className={`car car--${color} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="car-body"
        d="M22 128 4 138c-4 3-3 13 2 14l16 1ZM178 128l18 10c4 3 3 13-2 14l-16 1Z"
      />
      <path
        className="car-body"
        d="M56 8h88c28 0 38 18 40 46l4 112-4 178c-2 34-14 50-42 50H58c-28 0-40-16-42-50l-4-178 4-112C18 26 28 8 56 8Z"
      />
      <path
        className="car-glass"
        d="M36 130c42-20 86-20 128 0l-13 56c-34-9-68-9-102 0ZM48 314c34 9 70 9 104 0l9 34c-40 12-82 12-122 0ZM29 154l13 48v74l-13 38ZM171 154l-13 48v74l13 38Z"
      />
      <path
        className="car-light"
        d="M30 30c4-9 11-13 22-14l-4 14c-6 2-12 5-19 10ZM170 30c-4-9-11-13-22-14l4 14c6 2 12 5 19 10Z"
      />
    </svg>
  );
}

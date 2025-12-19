export function ChanhDaiMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 70 70"
      {...props}
    >
      <path
        fill="currentColor"
        d="
       M10 0h20v10H10V0Z
      M40 0h20v10H40V0Z
      M0 10h10v10H0V10Z
      M10 10h20v10H10V10Z
      M30 10h10v10H30V10Z
      M40 10h20v10H40V10Z
      M60 10h10v10H60V10Z
      M0 20h10v10H0V20Z
      M10 20h50v10H10V20Z
      M60 20h10v10H60V20Z
      M0 30h70v10H0V30Z
      M10 40h50v10H10V40Z
      M20 50h30v10H20V50Z
      M30 60h10v10H30V60Z
    "
      />
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 70 70"><path fill="${color}" d="M10 0h20v10H10V0ZM40 0h20v10H40V0ZM0 10h10v10H0V10ZM10 10h20v10H10V10ZM30 10h10v10H30V10ZM40 10h20v10H40V10ZM60 10h10v10H60V10ZM0 20h10v10H0V20ZM10 20h50v10H10V20ZM60 20h10v10H60V20ZM0 30h70v10H0V30ZM10 40h50v10H10V40ZM20 50h30v10H20V50ZM30 60h10v10H30V60Z"/></svg>`;
}

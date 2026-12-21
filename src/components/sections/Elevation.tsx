import s from "@/app/home.module.css";

// Decorative elevation. All marks are illustrative, with no implied dimensions.
export default function Elevation() {
  return (
    <svg
      aria-hidden="true"
      className={s.elevation}
      viewBox="0 0 880 160"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <g strokeWidth=".85" strokeDasharray="4 6" opacity=".38">
        <path d="M10 76H870M55 33H824M196 4V155M365 4V155M550 4V155M684 4V155" />
      </g>
      <g strokeWidth="1.7">
        <path
          pathLength="1"
          d="M12 139H868M120 139V81H196V139M684 139V81H752V139"
        />
        <path
          pathLength="1"
          d="M174 82H706V75H174ZM196 75V36L361 13L549 36V75M365 36V75M684 75V39H550"
        />
        <path
          pathLength="1"
          d="M171 34L361 7L568 34V39L361 13L171 39ZM550 33H700V39H566"
        />
        <path
          pathLength="1"
          d="M196 82V139H207V82M365 82V139H376V82M550 82V139H561V82M673 82V139H684V82"
        />
      </g>
      <g strokeWidth="1.05">
        <path
          pathLength="1"
          d="M219 75V43H336V75M390 75V43H525V75M577 75V48H653V75M219 139V94H336V139M390 139V94H525V139M577 139V94H653V139"
        />
        <path
          pathLength="1"
          d="M261 43V75M295 43V75M426 43V75M487 43V75M615 48V75M261 94V139M295 94V139M426 94V139M487 94V139M615 94V139M134 139V98H184V139M698 139V98H738V139"
        />
        <path
          pathLength="1"
          d="M208 61H540M208 65H540M225 61V75M280 61V75M331 61V75M393 61V75M456 61V75M520 61V75M394 136H520M387 139H532M380 142H539"
        />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} pathLength="1" d={`M${566 + i * 10} 41v33`} />
        ))}
      </g>
      <g stroke="var(--brand)" strokeWidth="1.2">
        <path
          pathLength="1"
          d="M111 151H763M116 155L124 147M192 155L200 147M361 155L369 147M546 155L554 147M680 155L688 147M748 155L756 147"
        />
        <path
          pathLength="1"
          d="M96 29V144M92 37L100 29M92 80L100 72M92 143L100 135M782 29V144M778 37L786 29M778 80L786 72M778 143L786 135"
        />
      </g>
    </svg>
  );
}

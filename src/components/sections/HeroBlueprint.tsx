import s from "@/app/home.module.css";

// Illustrative elevation aligned with the first construction photograph.
export default function HeroBlueprint() {
  return (
    <div className={s.blueprint} aria-hidden="true">
      <svg viewBox="0 0 800 447" preserveAspectRatio="xMidYMid slice">
        <g className={s.blueprintGuides}>
          <path d="M0 112H800M0 260H800M0 397H800M120 0V447M392 0V447M482 0V447M666 0V447" />
          <path d="M64 418H735M77 413V423M392 413V423M666 413V423M723 413V423M49 85V403M44 110H54M44 260H54M44 397H54" />
        </g>
        <g className={s.blueprintStructure}>
          <path
            pathLength="1"
            d="M74 101L441 15L442 30L75 116ZM442 30L431 100H447L463 46L731 105V118L463 58M75 116L120 133V111L390 109L382 44M390 109L469 110L482 119H666V237"
          />
          <path
            pathLength="1"
            d="M119 112V208H85V271L392 274V261L667 259V236H482V120M391 109V260M120 208H149V141H326V208M375 110V209H391M492 236V154H609V192H531V236"
          />
          <path
            pathLength="1"
            d="M102 272V388L391 398V274H375V390L117 381V273M406 261V389H469V260M481 259V391H643V259M665 260V396L714 401V311L666 285"
          />
          <path
            pathLength="1"
            d="M147 383V301H283V388M323 390V301H369V391M391 399L480 398L666 402"
          />
        </g>
        <g className={s.blueprintDetails}>
          <path
            pathLength="1"
            d="M97 258V219H381V259M169 219V258M240 219V258M311 219V258M147 258V210M218 141V256M230 141V256M394 148H459V228H391M436 149V228M392 105L380 46L429 34V102Z"
          />
          <path
            pathLength="1"
            d="M555 227H684M555 285H684M567 226V399M625 226V400M676 226V401M567 229L676 338L624 395M676 228L567 338L624 395M558 339H685M558 396H684"
          />
          <path
            pathLength="1"
            d="M168 302V384M210 302V386M265 302V386M407 360H467M407 353H467M407 346H467M407 339H467M407 332H467M407 325H467M532 205H607M532 218H607M552 192V205M577 205V218M552 218V234"
          />
        </g>
      </svg>
    </div>
  );
}

import s from "@/app/home.module.css";

/**
 * Perspective studies traced to the two exterior hero crops.
 * The linework is illustrative and contains no construction dimensions.
 */
export default function HeroBlueprint() {
  return (
    <div className={s.blueprint} aria-hidden="true">
      <svg
        className={s.blueprintWide}
        viewBox="0 0 1200 457"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className={s.blueprintGuides}>
          <path d="M0 194H1200M0 380H1200M573 0V457M824 0V457M1120 0V457" />
          <path d="M512 393L1200 414M533 283L1192 48M804 0V435M551 425H979M551 420V430M979 420V430" />
        </g>
        <g className={s.blueprintStructure}>
          <path
            pathLength="1"
            d="M573 199L809 3L1200 74M573 199L601 197L824 37L1200 101M824 37V193M601 197V231M824 51L910 66L1200 116"
          />
          <path
            pathLength="1"
            d="M539 290L824 181L1200 210M539 290V302L824 212L1200 233M824 212V384M1200 233V393M589 294V366"
          />
          <path
            pathLength="1"
            d="M572 365L1200 393V420L958 450L546 391V380L572 365M546 380L982 427L1200 405M557 390L975 438M960 448V424M982 427V401"
          />
          <path
            pathLength="1"
            d="M624 194V259M632 191V255M678 172V238M687 166V236M730 147V219M738 141V216M781 118V199M789 112V196M913 65V201M927 67V202M1015 83V208M1026 85V209M1105 92V210M1113 94V210"
          />
          <path
            pathLength="1"
            d="M632 277V367M641 274V366M686 258V371M694 255V371M737 246V373M744 243V373M808 227V379M824 226L832 226V383M915 240V384M923 240V384M982 244V388M989 244V388M1059 248V389M1068 248V390M1134 252V393"
          />
        </g>
        <g className={s.blueprintDetails}>
          <path
            pathLength="1"
            d="M842 76L904 87M842 88L904 99M842 100L904 111M842 112L904 123M842 124L904 135M842 136L904 147M842 148L904 159M842 160L904 171M842 172L904 183M842 184L904 195M937 94L1007 106M937 108L1007 120M937 122L1007 134M937 136L1007 148M937 150L1007 162M937 164L1007 176M937 178L1007 190"
          />
          <path
            pathLength="1"
            d="M695 272L729 261L729 328L695 336ZM748 259L785 247V325L748 333ZM931 252L974 254V363L931 362ZM1077 260L1125 264V371L1077 368ZM1138 355L1187 303M1150 355V343M1163 343V330M1176 330V317"
          />
        </g>
      </svg>
      <svg
        className={s.blueprintNarrow}
        viewBox="0 0 760 570"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className={s.blueprintGuides}>
          <path d="M0 158H760M0 270H760M0 423H760M211 0V570M385 0V570M580 0V570M95 460H662M95 454V466M662 454V466" />
          <path d="M70 447L690 447M165 165L600 76L680 140" />
        </g>
        <g className={s.blueprintStructure}>
          <path
            pathLength="1"
            d="M164 164L248 142V130L412 95L432 104L586 75L657 148L644 155L582 95L432 124L412 114L260 148L260 154L175 176Z"
          />
          <path
            pathLength="1"
            d="M212 180L412 130L431 137L581 111V241L212 272ZM581 111L637 155V277L581 241M212 272L581 241L630 282L94 278V294L581 256V423L94 417Z"
          />
          <path
            pathLength="1"
            d="M178 272L375 248L474 270V282L181 296V283ZM249 288V414H267V286M359 282V418H380V279M557 260V416H579V260"
          />
          <path
            pathLength="1"
            d="M95 417L248 418L380 420L581 416L662 437L372 442L91 427ZM219 421L219 430L384 435L384 425M205 431V438L390 444"
          />
          <path
            pathLength="1"
            d="M224 189L329 169V250L224 263ZM345 165L389 153V245L345 250ZM425 146L548 126V229L425 243ZM106 308L163 299V399L106 402ZM176 299L243 293V402L176 401ZM293 292V407M336 287V412M418 290L549 276V401L418 405Z"
          />
        </g>
        <g className={s.blueprintDetails}>
          <path
            pathLength="1"
            d="M245 185V260M273 180V256M300 174V253M449 142V240M478 138V236M510 132V232M134 303V402M198 298V402M223 296V402M445 288V404M476 283V403M512 280V402"
          />
          <path
            pathLength="1"
            d="M348 170L387 161M348 180L387 171M348 190L387 181M348 200L387 191M348 210L387 201M348 220L387 211M348 230L387 221M348 240L387 231M213 238L579 205M213 248L579 215M213 258L579 225"
          />
        </g>
      </svg>
    </div>
  );
}

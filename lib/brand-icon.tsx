/**
 * Renders the canonical square RN monogram SVG for Next.js icon routes.
 */
export function BrandMonogramSvg({ size }: { size: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="125 115 1000 1000"
      width={size}
      height={size}
    >
      <rect x="125" y="115" width="1000" height="1000" fill="#000000" />
      <g fill="#FFFFFF" fillRule="evenodd">
        <path d="M264 823 L333 756 L334 639 L564 638 L587 632 L600 626 L619 613 L633 599 L641 587 L649 569 L654 544 L654 527 L651 507 L641 483 L632 470 L619 457 L603 446 L579 436 L563 433 L239 431 L307 497 L559 497 L572 501 L584 512 L588 519 L591 531 L590 545 L583 560 L574 569 L559 575 L519 577 L265 576 Z" />
        <path d="M402 660 L581 823 L681 823 L629 774 L603 753 L500 660 Z" />
        <path d="M1015 393 L945 463 L944 671 L669 431 L670 781 L729 840 L731 568 L1014 815 Z" />
      </g>
    </svg>
  );
}

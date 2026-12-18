import { Link, useLocation } from "react-router-dom";

export default function PreviousButton(Props) {
  const { pathname } = useLocation();
  const isHindi = pathname.toLowerCase().includes("hindi");
  const label = isHindi
    ? Props.text.toLowerCase() === "home" ? "\u092e\u0941\u0916\u094d\u092f \u092a\u0943\u0937\u094d\u0920" : Props.text
    : `Back to ${Props.text}`;

  return (
    <>
      <Link to={Props.link} className="intro-navButton intro-prev">
        <span aria-hidden="true">&#8592;</span> {isHindi ? `${label} \u092a\u0930 \u0935\u093e\u092a\u0938 \u091c\u093e\u090f\u0901` : label}
      </Link>
    </>
  );
}

import { Link, useLocation } from "react-router-dom";

export default function NextButton(Props) {
  const { pathname } = useLocation();
  const isHindi = pathname.toLowerCase().includes("hindi");

  return (
    <>
      <Link to={Props.link} className="intro-navButton">
        {isHindi ? "\u0905\u0917\u0932\u093e:" : "Next:"} {Props.text} <span aria-hidden="true">&#8594;</span>
      </Link>
    </>
  );
}

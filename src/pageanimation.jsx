import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useLocation } from "react-router-dom";

const Animation = ({ children }) => {
  const PageRef = useRef(null);
  const Pages = useRef(null);
  const location = useLocation().pathname;

  useEffect(() => {
    const stairs = PageRef.current.querySelectorAll(".stair");
    const timeline = gsap.timeline({
      onComplete: () => {
        // Hide overlay after animation finishes
        gsap.set(PageRef.current, { display: "none" });
      },
    });

    // Make overlay visible
    gsap.set(PageRef.current, { display: "block" });

    // Stair animation
    timeline.from(stairs, {
      height: 0,
      stagger: { amount: -0.3 },
    })
    .to(stairs, {
      y: "100%",
      stagger: { amount: -0.3 },
      duration: 0.5,
    });

    // Animate the page content
    gsap.from(Pages.current, {
      opacity: 0,
      scale: 1.2,
      delay: 1, // match with overlay animation timing
      duration: 0.5,
    });

  }, [location]);

  return (
    <div>
      <div ref={PageRef} className="fixed top-0 left-0 h-screen w-full z-50">
        <div className="h-screen w-full flex">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-white"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-white"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>

      <div ref={Pages} className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default Animation;
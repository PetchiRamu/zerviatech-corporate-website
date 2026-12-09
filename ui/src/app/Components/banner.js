// "use client";

// export default function Banner() {
//   return (
//     <section className="banner w-full mt-14 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 lg:px-16">

//       {/* HEADER */}
//       <h1 className="reveal-text w-full text-[clamp(2.2rem,7vw,8rem)] font-extrabold leading-[1.1] sm:leading-[1.05] tracking-tight break-words">
//         Delivering
//         <br />
//         <span className="accent"> Digital Excellence </span>
//         <br />
//         Globally
//       </h1>

//       {/* SUBTEXT */}
//       <p className="mt-6 sm:mt-8 md:mt-10 text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl text-gray-600 para leading-relaxed">
//         Transforming business ambitions into digital excellence through intelligent technology, innovative engineering, and scalable digital ecosystems. We craft powerful solutions that drive growth, simplify complexity, and shape the future of your business.
//       </p>

//       <style jsx>{`
//         /* 🔥 WRAPPER BLOOM (controls both together) */
//         .banner {
//           animation: bloom 1.2s ease forwards;
//           transform-origin: center;
//           opacity: 0;
//         }

//         /* fade in base */
//         .banner {
//           animation: fadeIn 0.6s ease forwards, bloom 1.2s ease 0s forwards;
//         }

//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         /* 🌸 single shared bloom */
//         @keyframes bloom {
//           0% {
//             transform: scale(0.95);
//           }
//           50% {
//             transform: scale(1.08);
//           }
//           100% {
//             transform: scale(1);
//           }
//         }

//         /* TEXT EFFECT (no bloom here anymore) */
//         .reveal-text {
//           color: transparent;
//           background-image: linear-gradient(
//             to right,
//             #111827 0%,
//             #111827 50%,
//             rgba(17, 24, 39, 0.2) 50%
//           );
//           background-size: 200% 100%;
//           background-position: 100% 0;
//           -webkit-background-clip: text;
//           background-clip: text;

//           animation: fill 4.5s linear forwards;
//         }

//         .accent {
//           color: transparent;
//           background-image: linear-gradient(
//             to right,
//             #632e87 0%,
//             #632e87 50%,
//             rgba(99, 46, 135, 0.2) 50%
//           );

//           background-size: 200% 100%;
//           background-position: 100% 0;
//           -webkit-background-clip: text;
//           background-clip: text;

//           animation: fill 4.5s linear forwards;
//         }

//         @keyframes fill {
//           from {
//             background-position: 100% 0;
//           }
//           to {
//             background-position: 0 0;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }



"use client";

import { useEffect, useState } from "react";


const bannerContents = [
  {
    heading: "Delivering",
    accent: "Digital Excellence",
    ending: "Globally",
    description:
      "Transforming business ambitions into digital excellence through intelligent technology, innovative engineering, and scalable digital ecosystems. We craft powerful solutions that drive growth, simplify complexity, and shape the future of your business.",
  },
  {
    heading: "Creating",
    accent: "Smart Digital Solutions",
    ending: "",
    description:
      "We create smart digital solutions that help businesses grow and succeed. Through innovative technology, creative ideas, and reliable services, we simplify work, improve efficiency, and turn your business goals into reality.",
  },
  {
    heading: "Helping Businesses",
    accent: "Grow Digitally",
    ending: "",
    description:
      "We help businesses grow with modern technology and creative digital solutions. From websites to software development, we deliver reliable services that improve efficiency, strengthen your online presence, and support long-term business success.",
  },
];


export default function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let transitionTimer;

    const interval = setInterval(() => {
      // Fade out current content
      setVisible(false);

      // Change content after fade out
      transitionTimer = setTimeout(() => {
        setActiveIndex((prev) => {
          return (prev + 1) % bannerContents.length;
        });

        // Fade in next content
        setVisible(true);
      }, 800);

    }, 7000);

    return () => {
      clearInterval(interval);
      clearTimeout(transitionTimer);
    };
  }, []);

  const content = bannerContents[activeIndex];

  return (
    <section className="banner w-full mt-0 min-h-[700px] flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 lg:px-16 py-6">

      {/* CONTENT WRAPPER */}
      <div
        className={`content-wrapper w-full flex flex-col items-center ${visible ? "show" : "hide"
          }`}
      >

        {/* MAIN HEADING */}
        <h1 className="reveal-text w-full max-w-6xl mx-auto text-[clamp(2.2rem,7vw,8rem)] font-extrabold leading-[1.1] tracking-tight break-words">

          {content.heading}

          <br />

          <span className="accent">
            {content.accent}
          </span>

          <br />

          {content.ending}

        </h1>

        {/* DESCRIPTION */}
        <p className="mt-6 sm:mt-8 md:mt-10 mx-auto w-full max-w-3xl text-center text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">

          {content.description}

        </p>

      </div>

      <style jsx>{`

        /* BACKGROUND */
        .banner {
          background: linear-gradient(
            135deg,
            #ffffff 0%,
            #faf8fc 50%,
            #f7f3fa 100%
          );
        }

        /* FADE TRANSITION */
        .content-wrapper {
          transition:
            opacity 0.8s ease,
            transform 0.8s ease;
        }

        .show {
          opacity: 1;
          transform: translateY(0);
        }

        .hide {
          opacity: 0;
          transform: translateY(25px);
        }

        /* MAIN HEADING */
        .reveal-text {
          color: transparent;

          background-image: linear-gradient(
            to right,
            #111827 0%,
            #111827 50%,
            rgba(17, 24, 39, 0.2) 50%
          );

          background-size: 200% 100%;
          background-position: 100% 0;

          -webkit-background-clip: text;
          background-clip: text;

          animation: fill 4.5s linear forwards;
        }

        /* PURPLE ACCENT */
        .accent {
          color: transparent;

          background-image: linear-gradient(
            to right,
            #632e87 0%,
            #632e87 50%,
            rgba(99, 46, 135, 0.2) 50%
          );

          background-size: 200% 100%;
          background-position: 100% 0;

          -webkit-background-clip: text;
          background-clip: text;

          animation: fill 4.5s linear forwards;
        }

        /* TEXT FILL ANIMATION */
        @keyframes fill {
          from {
            background-position: 100% 0;
          }

          to {
            background-position: 0 0;
          }
        }

        /* REDUCED MOTION */
        @media (prefers-reduced-motion: reduce) {
          .content-wrapper {
            transition: none;
          }

          .reveal-text,
          .accent {
            animation: none;
            background-position: 0 0;
          }
        }

      `}</style>

    </section>
  );
}

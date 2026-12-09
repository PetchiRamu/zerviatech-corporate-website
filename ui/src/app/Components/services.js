


// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";

// import {
//   Palette,
//   Code2,
//   Smartphone,
//   Cloud,
//   BarChart3,
//   Megaphone,
// } from "lucide-react";

// const services = [
//   {
//     title: "UI/UX & Product Design",
//     desc: "We design simple, clear digital experiences that help people navigate effortlessly and engage confidently.",
//     icon: Palette,
//     link: "/service/uiux",
//     bg: "bg-[#F3ECFA]",
//   },
//   {
//     title: "Web & Digital Platform Development",
//     desc: "We build reliable websites and platforms that improve efficiency and drive consistent growth.",
//     icon: Code2,
//     link: "/service/webdigital",
//     bg: "bg-[#EAF3FC]",
//   },
//   {
//     title: "Mobile Application Development",
//     desc: "We create mobile apps that improve engagement and help grow your business.",
//     icon: Smartphone,
//     link: "/service/mobileapplicaion",
//     bg: "bg-[#EAF7EF]",
//   },
//   {
//     title: "Cloud & Infrastructure Solutions",
//     desc: "We manage secure cloud systems ensuring reliability and uninterrupted operations.",
//     icon: Cloud,
//     link: "/service/cloudinfra",
//     bg: "bg-[#FFF3E8]",
//   },
//   {
//     title: "Data & Analytics Solutions",
//     desc: "We turn your data into actionable insights for smarter decisions.",
//     icon: BarChart3,
//     link: "/service/dataanalytics",
//     bg: "bg-[#FFF0F3]",
//   },
//   {
//     title: "Digital Marketing & Growth",
//     desc: "We help you reach the right audience and grow your digital presence.",
//     icon: Megaphone,
//     link: "/service/digitalmarketing",
//     bg: "bg-[#F0F1FF]",
//   },
// ];

// export default function Services() {
//   return (
//     <section className="w-full bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16">

//       <div className="max-w-7xl mx-auto">

//         {/* SECTION HEADER */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//           className="max-w-2xl mx-auto text-center mb-12 sm:mb-16"
//         >
//           <span className="inline-block text-sm font-semibold tracking-[0.2em] text-[#4B2E78] uppercase mb-4">
//             What We Do
//           </span>

//           <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
//             Our <span className="text-[#4B2E78]">Core</span> Services
//           </h2>

//           <p className="mt-5 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
//             Specialized expertise tailored for high-growth enterprises and digital disruptors.
//           </p>
//         </motion.div>

//         {/* SERVICE GRID */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

//           {services.map((service, index) => {
//             const Icon = service.icon;

//             return (
//               <motion.div
//                 key={service.title}
//                 initial={{ opacity: 0, y: 35 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.15 }}
//                 transition={{
//                   duration: 0.6,
//                   delay: (index % 3) * 0.12,
//                   ease: "easeOut",
//                 }}
//                 className="h-full"
//               >

//                 <Link
//                   href={service.link}
//                   className={`${service.bg} group relative flex flex-col h-full min-h-[270px] sm:min-h-[290px] p-6 sm:p-7 md:p-8 rounded-2xl border border-transparent hover:border-[#4B2E78]/20 hover:shadow-xl hover:shadow-[#4B2E78]/10 hover:-translate-y-2 transition-all duration-300 overflow-hidden`}
//                 >

//                   {/* DECORATIVE CIRCLE */}
//                   <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/40 group-hover:scale-150 transition-transform duration-500" />

//                   {/* ICON */}
//                   <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">

//                     <Icon
//                       size={32}
//                       strokeWidth={1.8}
//                       color="#4B2E78"
//                       className="shrink-0"
//                     />

//                   </div>

//                   {/* CONTENT */}
//                   <div className="relative z-10 mt-6 flex-1">

//                     <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug group-hover:text-[#4B2E78] transition-colors duration-300">
//                       {service.title}
//                     </h3>

//                     <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
//                       {service.desc}
//                     </p>

//                   </div>

//                   {/* VIEW MORE */}
//                   <div className="relative z-10 mt-6 flex items-center justify-between">

//                     <span className="text-sm font-semibold text-[#4B2E78]">
//                       View More
//                     </span>

//                     <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#4B2E78] group-hover:bg-[#4B2E78] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
//                       →
//                     </span>

//                   </div>

//                 </Link>

//               </motion.div>
//             );
//           })}

//         </div>

//       </div>

//     </section>
//   );
// }



"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  Palette,
  Code2,
  Smartphone,
  Cloud,
  BarChart3,
  Megaphone,
} from "lucide-react";

const THEME = "#5C2F81";

const services = [
  {
    title: "UI/UX & Product Design",
    desc: "We design simple, clear digital experiences that help people navigate effortlessly and engage confidently.",
    icon: Palette,
    link: "/service/uiux",
    bg: "bg-[#EDE4F5]",
  },
  {
    title: "Web & Digital Platform Development",
    desc: "We build reliable websites and platforms that improve efficiency and drive consistent growth.",
    icon: Code2,
    link: "/service/webdigital",
    bg: "bg-[#E8EAF6]",
  },
  {
    title: "Mobile Application Development",
    desc: "We create mobile apps that improve engagement and help grow your business.",
    icon: Smartphone,
    link: "/service/mobileapplicaion",
    bg: "bg-[#E5F0F2]",
  },
  {
    title: "Cloud & Infrastructure Solutions",
    desc: "We manage secure cloud systems ensuring reliability and uninterrupted operations.",
    icon: Cloud,
    link: "/service/cloudinfra",
    bg: "bg-[#F0EAF5]",
  },
  {
    title: "Data & Analytics Solutions",
    desc: "We turn your data into actionable insights for smarter decisions.",
    icon: BarChart3,
    link: "/service/dataanalytics",
    bg: "bg-[#F5EDF2]",
  },
  {
    title: "Digital Marketing & Growth",
    desc: "We help you reach the right audience and grow your digital presence.",
    icon: Megaphone,
    link: "/service/digitalmarketing",
    bg: "bg-[#F3EEF8]",
  },
];

export default function Services() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-12 sm:mb-16"
        >
          <span
            className="inline-block text-sm font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: THEME }}
          >
            What We Do
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight">
            Our{" "}
            <span style={{ color: THEME }}>
              Core
            </span>{" "}
            Services
          </h2>

          <p className="mt-5 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            Specialized expertise tailored for high-growth enterprises and digital disruptors.
          </p>
        </motion.div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.12,
                  ease: "easeOut",
                }}
                className="h-full"
              >

                <Link
                  href={service.link}
                  className={`${service.bg} group relative flex flex-col h-full min-h-[270px] sm:min-h-[290px] p-6 sm:p-7 md:p-8 rounded-2xl border border-transparent hover:-translate-y-2 transition-all duration-300 overflow-hidden`}
                  style={{
                    "--theme-color": THEME,
                    "--theme-light": "rgba(92, 47, 129, 0.10)",
                  }}
                >

                  {/* DECORATIVE CIRCLE */}
                  <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/40 group-hover:scale-150 transition-transform duration-500" />

                  {/* ICON */}
                  <div
                    className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300"
                  >
                    <Icon
                      size={32}
                      strokeWidth={1.8}
                      color={THEME}
                      className="shrink-0"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10 mt-6 flex-1">

                    <h3
                      className="text-lg sm:text-xl font-bold text-gray-900 leading-snug transition-colors duration-300 group-hover:text-[#5C2F81]"
                    >
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {service.desc}
                    </p>

                  </div>

                  {/* VIEW MORE */}
                  <div className="relative z-10 mt-6 flex items-center justify-between">

                    <span
                      className="text-sm font-semibold"
                      style={{ color: THEME }}
                    >
                      View More
                    </span>

                    <span
                      className="w-9 h-9 rounded-full bg-white flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#5C2F81] group-hover:text-white"
                      style={{ color: THEME }}
                    >
                      →
                    </span>

                  </div>

                  {/* HOVER BORDER */}
                  <div
                    className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#5C2F81]/20 pointer-events-none transition-all duration-300"
                  />

                </Link>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

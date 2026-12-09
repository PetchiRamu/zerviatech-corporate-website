// "use client";

// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";

// // ✅ FontAwesome
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//   faFacebookF,
//   faInstagram,
//   faLinkedinIn,
//   faTwitter,
// } from "@fortawesome/free-brands-svg-icons";
// import { faMapMarkerAlt, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

// const container = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.15 } },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 40 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: "easeOut" },
//   },
// };

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   const footerLinks = {
//     solutions: [
//       { name: "UI/UX & Product Design", href: "/service/uiux" },
//       { name: "Web & Digital Platform", href: "/service/webdigital" },
//       { name: "Mobile App Development", href: "/service/mobileapplicaion" },
//       { name: "Cloud & Infrastructure", href: "/service/cloudinfra" },
//       { name: "Data & Analytics", href: "/service/dataanalytics" },
//       { name: "Digital Marketing", href: "/service/digitalmarketing" },
//     ],
//     support: [
//       { name: "Terms Of Service", href: "/termsofservice" },
//       { name: "Privacy Policy", href: "/privacy-policy" },
//       { name: "GDPR Compliance", href: "/gdprcompliance" },
//       { name: "Cookie Policy", href: "/cookiepolicy" },
//     ],
//   };

//   const locations = [
//     {
//       title: "Location",
//       company: "Zervia Tech Solutions",
//       address: "773A/1, (Upstair) 8th Street",
//       area: "Indira Nagar 1st Cross, K.T.C. Nagar",
//       city: "Tirunelveli - 627 011",
//       state: "Tamil Nadu - 627011",
//     },
//     {
//       title: "Trusted Business Partner",
//       company: "MenThee Technologies Pvt Ltd",
//       address: "Plot No 14, Flat No G2, AVN Castle",
//       area: "Ponniamman Koil Street, Madipakkam",
//       city: "Chennai - 600 091",
//     },
//   ];

//   return (
//     <footer className="bg-[#1e2029] text-gray-400 py-16 sm:py-20 px-4 sm:px-6 lg:px-16">
//       <motion.div
//         variants={container}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="max-w-7xl mx-auto"
//       >
//         {/* 4 Column Grid - Equal Structure */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
//           {/* Column 1: Logo + Social Media */}
//           <motion.div
//             variants={fadeUp}
//             className="flex flex-col items-center sm:items-start text-center sm:text-left"
//           >
//             {/* Brand Logo */}
//             <div className="relative w-[140px] sm:w-[160px] h-[45px] sm:h-[50px] mb-4">
//               <Image
//                 src="/logooo.png"
//                 alt="Zervia Logo"
//                 fill
//                 className="object-contain opacity-80 hover:opacity-100 transition duration-300"
//                 priority
//               />
//             </div>

//             <p className="text-[15px] sm:text-[17px] leading-6 mb-6 max-w-[280px] text-gray-400">
//               Innovative tech solutions for modern businesses. From UI/UX to Enterprise Systems.
//             </p>

//             {/* Social Media Icons */}
//             <h3 className="text-white text-[14px] font-bold uppercase tracking-[0.2em] mb-4 w-full">
//               Follow Us
//             </h3>
//             <div className="flex justify-center sm:justify-start gap-3">
//               <a
//                 href="https://www.facebook.com/share/1A9agKPn2Z/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-105 hover:bg-blue-100 transition"
//                 title="Facebook"
//               >
//                 <FontAwesomeIcon icon={faFacebookF} className="text-blue-600 text-sm" />
//               </a>

//               <a
//                 href="https://www.instagram.com/zerviatechsolutions/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-105 hover:bg-pink-100 transition"
//                 title="Instagram"
//               >
//                 <FontAwesomeIcon icon={faInstagram} className="text-pink-500 text-sm" />
//               </a>

//               <a
//                 href="https://www.linkedin.com/company/zervia-tech-solutions/"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-105 hover:bg-blue-100 transition"
//                 title="LinkedIn"
//               >
//                 <FontAwesomeIcon icon={faLinkedinIn} className="text-blue-700 text-sm" />
//               </a>

//               <a
//                 href="https://x.com/Zerviaacademy"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-105 hover:bg-sky-100 transition"
//                 title="Twitter"
//               >
//                 <FontAwesomeIcon icon={faTwitter} className="text-sky-500 text-sm" />
//               </a>
//             </div>
//           </motion.div>

//           {/* Column 2: Solutions */}
//           <motion.div
//             variants={fadeUp}
//             className="text-center sm:text-left"
//           >
//             {/* Solutions */}
//             <div>
//               <h3 className="text-white text-[15px] sm:text-[16px] font-bold uppercase tracking-[0.2em] mb-6">
//                 Solutions
//               </h3>

//               <ul className="space-y-3">
//                 {footerLinks.solutions.map((link) => (
//                   <li key={link.name}>
//                     <Link
//                       href={link.href}
//                       className="text-[14px] sm:text-[15px] hover:text-white transition"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </motion.div>

//           {/* Column 3: Support */}
//           <motion.div
//             variants={fadeUp}
//             className="text-center sm:text-left"
//           >
//             {/* Support */}
//             <div>
//               <h3 className="text-white text-[15px] sm:text-[16px] font-bold uppercase tracking-[0.2em] mb-6">
//                 Support
//               </h3>

//               <ul className="space-y-3">
//                 {footerLinks.support.map((link) => (
//                   <li key={link.name}>
//                     <Link
//                       href={link.href}
//                       className="text-[14px] sm:text-[15px] hover:text-white transition"
//                     >
//                       {link.name}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </motion.div>

//           {/* Column 4: Addresses & Locations */}
//           <motion.div
//             variants={fadeUp}
//             className="text-center sm:text-left"
//           >
//             <h3 className="text-white text-[15px] sm:text-[16px] font-bold uppercase tracking-[0.2em] mb-6">
//               Locations
//             </h3>

//             <div className="space-y-6">
//               {locations.map((location, index) => (
//                 <div key={index}>
//                   <p className="text-[13px] font-semibold text-gray-300 mb-2 uppercase tracking-wide">
//                     {location.title}
//                   </p>
                  
//                   <p className="text-[14px] font-medium text-white mb-3">
//                     {location.company}
//                   </p>

//                   <div className="flex items-start gap-2">
//                     <FontAwesomeIcon 
//                       icon={faMapMarkerAlt} 
//                       className="text-gray-400 mt-1 text-xs flex-shrink-0"
//                     />
//                     <div className="text-[13px] leading-5 text-gray-400">
//                       <p>{location.address}</p>
//                       <p>{location.area}</p>
//                       <p>{location.city}</p>
//                       {location.state && <p>{location.state}</p>}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         {/* Bottom */}
//         <motion.div
//           variants={fadeUp}
//           className="text-center text-[13px] sm:text-[14px] text-gray-500 pt-6 sm:pt-8 border-t border-gray-700/50"
//         >
//           © {currentYear} Zervia Tech Solutions. All rights reserved.
//         </motion.div>
//       </motion.div>
//     </footer>
//   );
// };

// export default Footer;


"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

import {
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

const THEME = "#5C2F81";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    solutions: [
      { name: "UI/UX & Product Design", href: "/service/uiux" },
      { name: "Web & Digital Platform", href: "/service/webdigital" },
      { name: "Mobile App Development", href: "/service/mobileapplicaion" },
      { name: "Cloud & Infrastructure", href: "/service/cloudinfra" },
      { name: "Data & Analytics", href: "/service/dataanalytics" },
      { name: "Digital Marketing", href: "/service/digitalmarketing" },
    ],

    support: [
      { name: "Terms Of Service", href: "/termsofservice" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "GDPR Compliance", href: "/gdprcompliance" },
      { name: "Cookie Policy", href: "/cookiepolicy" },
    ],
  };

  const locations = [
    {
      title: "Location",
      company: "Zervia Tech Solutions",
      address: "773A/1, (Upstair) 8th Street",
      area: "Indira Nagar 1st Cross, K.T.C. Nagar",
      city: "Tirunelveli - 627 011",
      state: "Tamil Nadu - 627011",
    },
    {
      title: "Trusted Business Partner",
      company: "MenThee Technologies Pvt Ltd",
      address: "Plot No 14, Flat No G2, AVN Castle",
      area: "Ponniamman Koil Street, Madipakkam",
      city: "Chennai - 600 091",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: faFacebookF,
      href: "https://www.facebook.com/share/1A9agKPn2Z/",
    },
    {
      name: "Instagram",
      icon: faInstagram,
      href: "https://www.instagram.com/zerviatechsolutions/",
    },
    {
      name: "LinkedIn",
      icon: faLinkedinIn,
      href: "https://www.linkedin.com/company/zervia-tech-solutions/",
    },
    {
      name: "Twitter",
      icon: faTwitter,
      href: "https://x.com/Zerviaacademy",
    },
  ];

  return (
    <footer className="w-full bg-[#1e2029] text-gray-400 pt-14 sm:pt-16 md:pt-20 pb-6 sm:pb-8 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden">

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto"
      >

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-10 lg:gap-8 mb-12 sm:mb-14">

          {/* COLUMN 1 - BRAND */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center sm:items-start text-center sm:text-left min-w-0"
          >

            {/* LOGO */}
            <div className="relative w-[145px] sm:w-[160px] h-[50px] mb-5">
              <Image
                src="/logooo.png"
                alt="Zervia Tech Solutions"
                fill
                className="object-contain object-center sm:object-left opacity-90 hover:opacity-100 transition duration-300"
                priority
              />
            </div>

            {/* DESCRIPTION */}
            <p className="text-sm sm:text-[15px] leading-7 mb-6 max-w-[290px] text-gray-400">
              Innovative tech solutions for modern businesses. From UI/UX to Enterprise Systems.
            </p>

            {/* SOCIAL TITLE */}
            <h3
              className="text-white text-sm font-bold uppercase tracking-[0.2em] mb-4 w-full"
            >
              Follow Us
            </h3>

            {/* SOCIAL ICONS */}
            <div className="flex items-center justify-center sm:justify-start gap-3 flex-wrap">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl flex items-center justify-center text-[#5C2F81] hover:bg-[#5C2F81] hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-[#5C2F81]/30 transition-all duration-300"
                >
                  <FontAwesomeIcon
                    icon={social.icon}
                    className="text-base"
                  />
                </a>
              ))}

            </div>

          </motion.div>

          {/* COLUMN 2 - SOLUTIONS */}
          <motion.div
            variants={fadeUp}
            className="text-center sm:text-left min-w-0"
          >

            <h3 className="text-white text-sm sm:text-base font-bold uppercase tracking-[0.15em] mb-6">
              Solutions
            </h3>

            <ul className="space-y-3">

              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm sm:text-[15px] text-gray-400 hover:text-[#BFA1DE] hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </motion.div>

          {/* COLUMN 3 - SUPPORT */}
          <motion.div
            variants={fadeUp}
            className="text-center sm:text-left min-w-0"
          >

            <h3 className="text-white text-sm sm:text-base font-bold uppercase tracking-[0.15em] mb-6">
              Support
            </h3>

            <ul className="space-y-3">

              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm sm:text-[15px] text-gray-400 hover:text-[#BFA1DE] hover:translate-x-1 transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </motion.div>

          {/* COLUMN 4 - LOCATIONS */}
          <motion.div
            variants={fadeUp}
            className="text-center sm:text-left min-w-0"
          >

            <h3 className="text-white text-sm sm:text-base font-bold uppercase tracking-[0.15em] mb-6">
              Locations
            </h3>

            <div className="space-y-7">

              {locations.map((location, index) => (
                <div key={index}>

                  {/* LOCATION TITLE */}
                  <p className="text-xs sm:text-[13px] font-semibold text-[#BFA1DE] mb-2 uppercase tracking-wide">
                    {location.title}
                  </p>

                  {/* COMPANY NAME */}
                  <p className="text-sm font-semibold text-white mb-3">
                    {location.company}
                  </p>

                  {/* ADDRESS */}
                  <div className="flex items-start justify-center sm:justify-start gap-2">

                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="text-[#BFA1DE] mt-1 text-sm flex-shrink-0"
                    />

                    <div className="text-[13px] sm:text-sm leading-6 text-gray-400 break-words min-w-0">

                      <p>{location.address}</p>
                      <p>{location.area}</p>
                      <p>{location.city}</p>

                      {location.state && (
                        <p>{location.state}</p>
                      )}

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </motion.div>

        </div>

        {/* BOTTOM FOOTER */}
        <motion.div
          variants={fadeUp}
          className="border-t border-gray-700/60 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center"
        >

          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            © {currentYear} Zervia Tech Solutions. All rights reserved.
          </p>

        </motion.div>

      </motion.div>

    </footer>
  );
};

export default Footer;

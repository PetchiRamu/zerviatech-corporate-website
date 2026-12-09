// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "framer-motion";

// const blogs = [
//   {
//     path: "blogone",
//     title:
//       "Software Developer Career Guide: Skills, Tools, Growth Opportunities, and Future Scope in the Tech Industry",
//     category: "TECH",
//     image: "/developerblog.jpg",
//   },
//   {
//     path: "blogtwo",
//     title:
//       "Ignite User Hearts: Fusion of Strategic UI/UX & Graphic Design Thinking Conquers Digital Realms Today",
//     category: "TECH",
//     image: "/uxblog.png",
//   },
//   {
//     path: "blogthree",
//     title:
//       "Artificial Intelligence Powered Cloud Technology Redefining Innovation Efficiency and Smart Digital Transformation Across Global Industries",
//     category: "TECH",
//     image: "/cloudblog.png",
//   },
//   {
//     path: "blogfour",
//     title:
//       "Transforming Brand Visibility Through Strategic Digital Marketing, Advanced Analytics, and Immersive Customer Experience Design",
//     category: "TECH",
//     image: "/digitalblog.png",
//   },

//   {
//     path: "blogfive",
//     title:
//       "Custom Software Solutions for Lift Manufacturing Companies",
//     category: "TECH",
//     image: "/lift.jpeg",
//   },
//   {
//     path: "blogsix",
//     title:
//       "Transform Your Business with Powerful eCommerce Solutions",
//     category: "TECH",
//     image: "/ecom.jpeg",
//   },
// ];

// // Animation Variants
// const container = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 40 },
//   show: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.5,
//       ease: "easeOut",
//     },
//   },
// };

// export default function BlogsPage() {
//   return (
//     <motion.section
//       className="max-w-6xl mx-auto px-4 py-16"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.6 }}
//     >
//       {/* Header */}
//       <div className="mb-6 ml-0 sm:mb-10 sm:-ml-6 md:ml-3 lg:ml-5 xl:-ml-17 text-center sm:text-left">
//         <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-[#552e82] leading-tight">
//           Latest News
//         </h1>
//       </div>

//       {/* Blog List */}
//       <motion.div variants={container} initial="hidden" animate="show">
//         {blogs.map((blog) => (
//           <motion.div key={blog.path} variants={item}>
//             <Link href={`/blogs/${blog.path}`} className="block">
//               <motion.div
//                 whileHover={{ scale: 1.02 }}
//                 className="flex flex-col sm:flex-row gap-6 py-6 border-b hover:bg-gray-50 transition cursor-pointer"
//               >
//                 {/* Image */}
//                 <div className="w-full sm:w-[220px] h-[180px] sm:h-[140px] relative flex-shrink-0 overflow-hidden rounded">
//                   <motion.div
//                     whileHover={{ scale: 1.1 }}
//                     transition={{ duration: 0.4 }}
//                     className="w-full h-full"
//                   >
//                     <Image
//                       src={blog.image}
//                       alt={blog.title}
//                       fill
//                       className="object-cover"
//                     />
//                   </motion.div>
//                 </div>

//                 {/* Content */}
//                 <div className="flex flex-col justify-center">
//                   <p className="text-green-600 text-xs sm:text-sm font-semibold uppercase mb-1">
//                     {blog.category}
//                   </p>

//                   <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 hover:underline leading-snug">
//                     {blog.title}
//                   </h2>
//                 </div>
//               </motion.div>
//             </Link>
//           </motion.div>
//         ))}
//       </motion.div>
//     </motion.section>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const blogs = [
  {
    path: "blogone",
    title:
      "Software Developer Career Guide: Skills, Tools, Growth Opportunities, and Future Scope in the Tech Industry",
    category: "TECH",
    image: "/developerblog.jpg",
  },
  {
    path: "blogtwo",
    title:
      "Ignite User Hearts: Fusion of Strategic UI/UX & Graphic Design Thinking Conquers Digital Realms Today",
    category: "TECH",
    image: "/uxblog.png",
  },
  {
    path: "blogthree",
    title:
      "Artificial Intelligence Powered Cloud Technology Redefining Innovation Efficiency and Smart Digital Transformation Across Global Industries",
    category: "TECH",
    image: "/cloudblog.png",
  },
  {
    path: "blogfour",
    title:
      "Transforming Brand Visibility Through Strategic Digital Marketing, Advanced Analytics, and Immersive Customer Experience Design",
    category: "TECH",
    image: "/digitalblog.png",
  },
  {
    path: "blogfive",
    title:
      "Custom Software Solutions for Lift Manufacturing Companies",
    category: "TECH",
    image: "/lift.jpeg",
  },
  {
    path: "blogsix",
    title:
      "Transform Your Business with Powerful eCommerce Solutions",
    category: "TECH",
    image: "/ecom.jpeg",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function BlogsPage() {
  return (
    <motion.section
      className="w-full bg-[#fafafa] min-h-screen px-4 sm:px-6 lg:px-10 py-14 sm:py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[#632e87] text-sm font-bold uppercase tracking-[0.25em] mb-3">
            Zervia Tech Solutions / Insights
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Insights &{" "}
            <span className="text-[#632e87]">
              Innovations
            </span>
          </h1>

          <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
            Explore technology, design, software development and digital
            transformation. Discover ideas that shape the digital future.
          </p>

          <div className="w-16 h-1 bg-[#632e87] rounded-full mx-auto mt-6" />
        </motion.div>

        {/* BLOG GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {blogs.map((blog) => (
            <motion.div
              key={blog.path}
              variants={item}
              whileHover={{ y: -7 }}
              className="h-full"
            >

              {/* ENTIRE CARD CLICKABLE */}
              <Link
                href={`/blogs/${blog.path}`}
                className="group block h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >

                {/* BLOG IMAGE */}
                <div className="relative w-full h-[220px] sm:h-[230px] overflow-hidden bg-gray-100">

                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* CATEGORY */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-white text-[#632e87] text-xs font-bold tracking-wider px-4 py-2 rounded-full shadow-sm">
                      {blog.category}
                    </span>
                  </div>

                </div>

                {/* BLOG CONTENT */}
                <div className="p-5 sm:p-6 flex flex-col">

                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug line-clamp-3 group-hover:text-[#632e87] transition-colors duration-300">
                    {blog.title}
                  </h2>

                  {/* READ MORE */}
                  <div className="mt-5 flex items-center justify-between">

                    <span className="text-sm font-semibold text-[#632e87]">
                      Read Article
                    </span>

                    <span className="w-9 h-9 rounded-full bg-[#F3ECFA] text-[#632e87] flex items-center justify-center group-hover:bg-[#632e87] group-hover:text-white transition-all duration-300">
                      →
                    </span>

                  </div>

                </div>

              </Link>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}

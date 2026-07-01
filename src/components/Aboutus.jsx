import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';


const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};


const AnimatedCounter = ({ from, to, suffix, duration = 2 }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      animate(count, to, { duration: duration, ease: "easeOut" });
    }
  }, [count, inView, to, duration]);

  return (
    <span ref={ref} className="flex justify-center items-center">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

export default function AboutUs() {
  return (
    <div className="bg-[#fcfaf5] text-gray-800 font-sans min-h-screen overflow-hidden">
      <div className="max-w-[85rem] mx-auto px-4 md:px-8 py-16 md:py-24">

       
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32"
        >
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 uppercase tracking-wider">
              About Union Style
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              At Union Style — your trusted online fashion destination for stylish and comfortable clothing for Men, Women, and Kids.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Here, we believe fashion is more than just clothing — it is a way to express confidence, individuality, and lifestyle. Our collections are carefully selected to bring together modern trends, premium quality fabrics, and affordable pricing for every customer.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether you are looking for casual everyday wear, elegant outfits, trendy fashion, or seasonal collections, Union Style offers styles that fit every occasion and every generation. We are committed to delivering a seamless shopping experience with quality products, secure payments, fast delivery, and customer satisfaction at the heart of everything we do.
            </p>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
          
            <img 
              src="/about-hero-image.png" 
              alt="Union Style App Interface" 
              className="max-w-full h-auto rounded-xl object-cover shadow-lg" 
            />
          </div>
        </motion.div>

        
        <motion.div 
          variants={staggerContainer} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-24"
        >
     
          <motion.div variants={fadeInUp} className="flex justify-center h-full">
             <img 
               src="/about-vision-left.png" 
               alt="Fashion Models Jumping" 
               className="w-full h-full object-cover rounded-xl shadow-md min-h-[300px]" 
             />
          </motion.div>

       
          <motion.div variants={fadeInUp} className="px-2 py-8">
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                Our vision is to become a leading fashion lifestyle brand that inspires confidence and individuality through affordable, high-quality, and trend-focused clothing for families around the world. We aim to create a shopping experience where fashion is accessible, inclusive, and enjoyable for everyone.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 font-bold mb-3 text-sm lg:text-base">Our mission is to:</p>
              <ul className="list-disc list-outside ml-5 text-gray-600 space-y-2 text-sm lg:text-base">
                <li>Provide stylish and premium-quality fashion for Men, Women, and Kids</li>
                <li>Deliver excellent customer service and shopping experience</li>
                <li>Offer affordable pricing without compromising quality</li>
                <li>Stay updated with the latest fashion trends</li>
                <li>Build long-term trust and relationships with customers</li>
                <li>Promote confidence, comfort, and self-expression through fashion</li>
              </ul>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex justify-center h-full hidden md:flex">
             <img 
               src="/about-vision-right.png" 
               alt="Fashion Model Posing" 
               className="w-full h-full object-cover rounded-xl shadow-md min-h-[300px]" 
             />
          </motion.div>
        </motion.div>

        {/* Section 3: Animated Stats Row */}
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-50px" }}
          className="border-t border-gray-200 pt-16 pb-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200/50">
            <div>
              <h4 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                <AnimatedCounter from={50} to={120} suffix="+" duration={2} />
              </h4>
              <p className="text-sm text-gray-500 font-medium">Years of Experience</p>
            </div>
            <div>
              <h4 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                <AnimatedCounter from={40} to={100} suffix="M" duration={2} />
              </h4>
              <p className="text-sm text-gray-500 font-medium">Orders Delivered Safely</p>
            </div>
            <div>
              <h4 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                <AnimatedCounter from={40} to={100} suffix="K+" duration={2} />
              </h4>
              <p className="text-sm text-gray-500 font-medium">Verified 5-Star Reviews</p>
            </div>
            <div>
              <h4 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                <AnimatedCounter from={42} to={99} suffix="%" duration={2} />
              </h4>
              <p className="text-sm text-gray-500 font-medium">Customer Satisfaction</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
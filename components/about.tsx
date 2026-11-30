// client-side component
"use client";

// Import necessary dependencies and components.
import { motion } from "framer-motion";

import { useSectionInView } from "@/lib/hooks";

import SectionHeading from "./section-heading";

// Define the About component.
const About = () => {
  // Use the useSectionInView custom hook to track when the "About" section is in view.
  const { ref } = useSectionInView("About");

  // Return the About section, which uses framer-motion for animations.
  return (
    <motion.section
      ref={ref}
      id="about"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-36"
    >
      {/* Display the section heading for "About me." */}
      <SectionHeading>About me</SectionHeading>

      {/* Display a paragraph with information about the user's background and interests. */}
      <p className="mb-7">
        Full-Stack Software Engineer with experience developing and maintaining enterprise web applications using .NET Core, .NET MVC, 
React, and TypeScript. Hands-on experience across frontend, backend, and REST APIs, including authentication and authorization 
with a custom Identity Provider and OpenID Connect (OIDC). Contributed to application security remediation following penetration
testing findings using Aikido, including API access-control fixes, CAPTCHA-based controls for business-required public endpoints, 
and token validation involving IdP and audience claims. Experienced in production monitoring with Azure Application Insights and 
KQL, and collaborative development using Azure DevOps, GitHub Enterprise, Augment Code, and GitHub Copilot.

      </p>
    </motion.section>
  );
};

// Export the About component.
export default About;

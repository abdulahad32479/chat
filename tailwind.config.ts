import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {},
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
          container: {
        padding: "16px",
        center: true,
      },
          fontFamily: {
       industrial: ["Industrial", "sans-serif"],  // matches @font-face name
       spaceGrotesk: ["var(--font-space)"],
},
backgroundImage: {
        TokenomicsBg: "url('/assets/tokenomicbg.png')",
         FaqsBg: "url('/assets/faqbg.png')",
         StartedBg: "url('/assets/startedbg.png')",
         HeroBg: "url('/assets/videomask.png')",
         ChatBg: "url('/assets/chatbg.png')",
          LoginBg: "url('/assets/login-bg.png')",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

export const portfolioData = {
  profile: {
    name: "Alex Rivera",
    brand: "RIVERA.3D",
    role: "Creative Developer & 3D UI Designer",
    location: "San Francisco, CA",
    availability: "Available for freelance & select roles",
    headlineStart: "Designing",
    headlineAccent: "3D digital spaces",
    headlineEnd: "that feel effortless.",
    bio: "I build fast, tactile web experiences blending Vue, WebGL, and minimalist visual craft. Focused on clean interfaces, subtle depth, and products people genuinely enjoy using.",
    email: "hello@alexrivera.dev",
    avatarImage: "/images/profile-avatar.jpg",
    stats: [
      { value: "5+", label: "Years Experience" },
      { value: "30+", label: "Shipped Projects" },
      { value: "60fps", label: "WebGL Craft" },
    ],
    socials: [
      { name: "GitHub", url: "https://github.com", icon: "Github" },
      { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
      { name: "Dribbble", url: "https://dribbble.com", icon: "Globe" },
      { name: "Email", url: "mailto:hello@alexrivera.dev", icon: "Mail" },
    ],
  },

  projects: [
    {
      id: "spatial-pulse",
      title: "Spatial Pulse Analytics",
      category: "3D & WebGL",
      year: "2026",
      image: "/images/project-spatial.jpg",
      summary:
        "Real-time spatial telemetry dashboard with layered frosted glass views and GPU-accelerated wave charts.",
      details:
        "Built a responsive WebGL data canvas paired with a clean Vue 3 interface. Users can orbit multi-layered metric planes, inspect live cohorts at 60fps, and switch seamlessly between high-contrast dark and light themes.",
      tags: ["Vue 3", "Three.js", "GLSL", "TypeScript"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "kinetic-kicks",
      title: "Monolith Product Stage",
      category: "Product UI",
      year: "2026",
      image: "/images/project-commerce.jpg",
      summary:
        "Minimalist 3D product showcase featuring interactive lighting rigs and zero-clutter editorial checkout.",
      details:
        "Designed an ultra-clean e-commerce experience where every product sits on a sculpted 3D podium. Integrated smooth camera presets, subtle studio rim lighting, and instant variant switching.",
      tags: ["Three.js", "Vue 3", "GSAP", "Vite"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
    {
      id: "prism-studio",
      title: "Prism AI Creative Suite",
      category: "AI Tools",
      year: "2025",
      image: "/images/project-prism.jpg",
      summary:
        "Browser-native generative shader & color grading workspace wrapped in a calm, distraction-free UI.",
      details:
        "Crafted a node-free creative tool that lets designers refract gradients, preview procedural glass materials in real time, and export clean CSS/WebGL tokens in one click.",
      tags: ["WebGL", "Vue 3", "Shaders", "Pinia"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com",
    },
  ],

  skills: [
    {
      group: "Frontend & 3D",
      items: ["Vue 3", "Three.js", "WebGL / GLSL", "TypeScript", "Vite", "Tailwind / CSS3"],
    },
    {
      group: "Design & Motion",
      items: ["3D UI Systems", "Figma", "Blender", "Micro-interactions", "Glassmorphism"],
    },
    {
      group: "Engineering",
      items: ["Node.js", "REST & GraphQL", "Performance Tuning", "Accessibility", "Git"],
    },
  ],

  experience: [
    {
      period: "2024 — Present",
      role: "Senior Creative Frontend Engineer",
      company: "Studio Orbit",
      description:
        "Leading interactive 3D web experiences, design systems, and high-craft product launches.",
    },
    {
      period: "2022 — 2024",
      role: "UI / Frontend Developer",
      company: "Lumen Labs",
      description:
        "Built data-rich SaaS dashboards, motion prototypes, and reusable Vue component libraries.",
    },
    {
      period: "2021 — 2022",
      role: "Interactive Web Designer",
      company: "Freelance",
      description:
        "Partnered with early-stage founders to ship minimalist brand sites and 3D product previews.",
    },
  ],
};

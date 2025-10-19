export const colors = {
  deepTurquoise: "#006D77",
  turquoiseLight: "#83C5BE",
  darkBg: "#1a1a1a",
  darkBgLight: "#232323",
  silverMetallic: "#e0e0e0",
  silverDark: "#808080",
  white: "#FFFFFF",
  black: "#181818",
  gradient: {
    primary: "linear-gradient(135deg, #006D77 0%, #83C5BE 100%)",
    hover: "linear-gradient(135deg, #005c64 0%, #74b0a9 100%)",
    metallic:
      "linear-gradient(30deg, rgba(32, 32, 32, 0.9) 0%, rgba(48, 48, 48, 0.9) 45%, rgba(56, 56, 56, 0.9) 50%, rgba(48, 48, 48, 0.9) 55%, rgba(32, 32, 32, 0.9) 100%)",
    metallicHighlight:
      "linear-gradient(30deg, rgba(40, 40, 40, 0.95) 0%, rgba(56, 56, 56, 0.95) 45%, rgba(64, 64, 64, 0.95) 50%, rgba(56, 56, 56, 0.95) 55%, rgba(40, 40, 40, 0.95) 100%)",
  },
};

export const navItems = [
  { name: "Home", path: "/" },
  { name: "Photography", path: "/photography" },
  { name: "Game Development", path: "/game-development" },
];

export const animations = {
  subtle: "transition-all duration-300 ease-in-out",
  medium: "transition-all duration-500 ease-in-out",
  slow: "transition-all duration-700 ease-in-out",
};

export const highlights = {
  photography: {
    title: "Photography",
    description: "Capturing moments in unique perspectives",
    images: [
      "https://ik.imagekit.io/adam28/StLucia.jpg?tr=w-800,q-70",
      "https://ik.imagekit.io/adam28/Strasbourg.jpg?tr=w-800,q-70",
      "https://ik.imagekit.io/adam28/Curacao.jpg?tr=w-800,q-70",
    ],
  },
  gameDev: {
    title: "Game Development",
    description: "Creating interactive experiences",
    images: [
      "https://picsum.photos/800/600?random=4",
      "https://picsum.photos/800/600?random=5",
      "https://picsum.photos/800/600?random=6",
    ],
  },
};

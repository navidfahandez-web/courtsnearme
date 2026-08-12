tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: "#14161A",
        "ink-soft": "#3F4147",
        paper: "#FAF9F6",
        "paper-alt": "#F1EFE9",
        card: "#FFFFFF",
        muted: "#6B7280",
        border: "#E4E1D8",
        tennis: "#4D7C0F",
        padel: "#1D4ED8",
        basketball: "#C2410C",
        pickleball: "#7E22CE",
        star: "#F59E0B",
        whatsapp: "#25D366",
        destructive: "#DC2626",
      },
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 6px 16px rgba(20,22,26,0.08)",
        "card-hover": "0 16px 32px rgba(20,22,26,0.12)",
        xl2: "0 24px 48px rgba(20,22,26,0.16)",
      },
      borderRadius: {
        xl2: "16px",
      },
    },
  },
};

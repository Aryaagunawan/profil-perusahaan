// Tailwind custom configuration
tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ["Plus Jakarta Sans", "sans-serif"],
                        display: ["Cormorant Garamond", "serif"],
                    },
                    colors: {
                        migas: {
                            50: "#f2fcf6",
                            100: "#e1f8eb",
                            400: "#34d382",
                            500: "#10b968",
                            600: "#059654",
                            800: "#065f38",
                            900: "#023c22",
                        },
                    },
                    boxShadow: {
                        soft: "0 20px 60px rgba(0, 0, 0, 0.08)",
                        card: "0 16px 40px rgba(0, 0, 0, 0.12)",
                    },
                },
            },
        };

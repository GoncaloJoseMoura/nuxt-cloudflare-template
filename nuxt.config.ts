import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    css: ["./app/assets/css/main.css"],
    vite: {
        plugins: [tailwindcss()],
    },

    nitro: {
        preset: "cloudflare_module",

        cloudflare: {
            deployConfig: true,
            nodeCompat: true,
        },
    },

    eslint: {
        config: {
            standalone: false,
        },
    },

    fonts: {
        provider: "google",
    },

    modules: [
        "nitro-cloudflare-dev",
        "@nuxt/eslint",
        "@nuxt/icon",
        "@nuxt/fonts",
    ],
});

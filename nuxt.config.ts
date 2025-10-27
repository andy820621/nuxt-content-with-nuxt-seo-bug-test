// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	modules: ["@nuxtjs/seo", "@nuxt/content"],

	content: {
		experimental: {
			// options：'better-sqlite3' | 'sqlite3' | 'native'
			sqliteConnector: "better-sqlite3",
		},
	},
});

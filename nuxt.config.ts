// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	modules: ["@nuxtjs/seo", "@nuxt/content"],
	content: {
		experimental: {
			// 使用 native SQLite connector 避免 better-sqlite3 bindings 問題
			// Node.js 22.5.0+ 支援原生 SQLite
			sqliteConnector: "native",
		},
	},
});

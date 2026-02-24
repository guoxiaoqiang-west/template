import { defineConfig } from 'vite';
import uni from "@dcloudio/vite-plugin-uni";

export default defineConfig({
	server: {
		proxy: {
			"^/api": {
				target: "http://10.0.0.7",
				changeOrigin: true,
				ws: true,
			},

			"^/upload": {
				target: "http://10.0.0.7",
				changeOrigin: true,
				ws: true,
			},
		}
	},
	build: {
		sourcemap: true,
	},
	plugins: [
		uni()
	],
	optimizeDeps: {
		exclude: [],
	},
	css: {
		
	}
});
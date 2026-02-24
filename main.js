import App from './App'

import {
	createSSRApp
} from 'vue'
import pinia from './stores'
import renCustomerNavigator from '@/components/ren-customer-navigator/ren-customer-navigator.vue'
import config from '@/common/config.js'

export function createApp() {
	const app = createSSRApp(App);

	// 添加全局变量
	app.config.globalProperties.$color = config.primary_color;
	app.config.globalProperties.$version = config.version;

	app.use(pinia);
	app.component('ren-customer-navigator', renCustomerNavigator);

	return {
		app
	}
}
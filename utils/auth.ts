import { userStores } from "@/stores";
import router from '@/utils/router';

export default {
	//获取网络状态
	getNetWork: (url:any) => {
		return new Promise((resolve, reject) => {
			const whitePage = [
				'/pages/network'
			];
			
			if(!url || whitePage.includes(url)){
				resolve(true);
			}
			
			uni.getNetworkType({
				success: function(res) {
					if(res.networkType === 'none'){
						resolve(false);
					}
					resolve(true);
				},
				fail: (error) => {
					reject('获取网络失败');
				}
			});
		})
	},
	//获取登录状态
	getLoginStatus:()=>{
		const stores = userStores();
		if (!stores.token) {
		// 	uni.showModal({
		// 		title: '提示',
		// 		content: '当前页面需要登录，是否跳转至登录页面？',
		// 		showCancel:true,
		// 		cancelText:'暂不登录',
		// 		cancelColor:'#1cbbb4',
		// 		success: function (res) {
		// 			if (res.confirm) {
		// 				router.reLaunch({
		// 					url: "/pages/login"
		// 				})
		// 			} else if (res.cancel) {
		
		// 			}
		// 		}
		// 	});
			
			return false;
		} 
		
		return true;
	}
};
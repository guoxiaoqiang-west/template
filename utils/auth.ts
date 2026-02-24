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
	}
};
import auth from '@/utils/auth';

const router = {
	navigateTo:async (options)=>{
		const network = await auth.getNetWork(options.url);
		
		if(!network){
			uni.navigateTo({
				url:"/pages/network"
			})
			
			return ;
		}
		
		uni.navigateTo(options);
	},
	redirectTo:async (options)=>{
		const network = await auth.getNetWork(options.url);
		
		if(!network){
			uni.navigateTo({
				url:"/pages/network"
			})
			
			return ;
		}
		
		uni.redirectTo(options);
	},
	switchTab:async (options)=>{
		const network = await auth.getNetWork(options.url);

		if(!network){
			uni.navigateTo({
				url:"/pages/network"
			})
			
			return ;
		}
		
		uni.switchTab(options);
	},
	reLaunch:async (options)=>{
		const network = await auth.getNetWork(options.url);
		
		if(!network){
			uni.navigateTo({
				url:"/pages/network"
			})
			
			return ;
		}
		
		uni.reLaunch(options);
	}
};

export default router;
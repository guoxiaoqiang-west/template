<script lang="ts" setup>
import { onLaunch } from '@dcloudio/uni-app';
import auth from "@/utils/auth";
import { userStores } from '@/stores';
import router from '@/utils/router';

//版本更新
const updateApp = () => {
	const updateManager = uni.getUpdateManager();

	updateManager.onCheckForUpdate(function (res) {
		// 请求完新版本信息的回调
		
	});

	updateManager.onUpdateReady(function (res) {
		uni.showModal({
			title: '更新提示',
			content: '新版本已经准备好，是否重启应用？',
			success(res) {
				if (res.confirm) {
					// 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
					updateManager.applyUpdate();
				} else if (res.cancel) {
					console.log('用户点击取消，不更新');
				}
			}
		});
	});

	updateManager.onUpdateFailed(function (res) {
		// 新的版本下载失败
		uni.showModal({
			title: '已经有新版本了哟~',
			content: '新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~'
		});
	});
};

const stores = userStores();
onLaunch(async ()=>{
	const network = await auth.getNetWork('/pages/login');

	if(!network){
		uni.navigateTo({
			url:"/pages/network"
		})
		
		return ;
	}
	
	updateApp();
	
	//是否登录
	if(!stores.token){
		router.reLaunch({
			url:"/pages/login"
		})
	}
})

</script>

<style lang="scss">
page{
	background: #FAFAFA
}
@import '@/common/common.scss';
@import '@/common/demo-icons.css';

page,.sar-portal {
    --sar-primary: #1cbbb4;
}
</style>

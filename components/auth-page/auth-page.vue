<template>
	<sar-popout 
		v-model:visible="visible"
		:show-confirm="false"
		:show-close="false"
		:show-footer="false"
		root-style="--sar-popout-header-compact-height: 0rpx;--sar-popout-header-loose-height: 0rpx;--sar-popout-bg: #EDEDED;"
		>
	    <view class="sign-body">
	    	<view class="sign-head">
	    		<image class="sign-logo" src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/login.jpg"></image>
	    		<text class="sign-title">权限申请</text>
	    	</view>
	    	<view class="sign-content">
	    		<text>
	    			小程序“骑必达”仅登录微信，不获取任何<text style="color: #ed4014;">昵称、头像</text>等隐私信息。
	    		</text>
	    	</view>
	    	<view class="sign-btn">
	    		<text class="sign-fail" @click="doSubmit(false)">拒绝</text>
	    		<text class="sign-success" @click="doSubmit(true)">允许</text>
	    	</view>
	    </view>
	</sar-popout>
	<sar-toast-agent />
</template>

<script setup>
import { ref, defineExpose } from 'vue';
import { userApi } from "@/api/user";
import router  from "@/utils/router";
import { userStores } from "@/stores";
import { toast } from 'sard-uniapp'

const visible = ref(false);
const stores = userStores();

const openPop = () => visible.value = true;
const closePop = () => visible.value = false;

const doSubmit = (res)=>{
	closePop();
	if(res){
		uni.getProvider({
			service: 'oauth',
			success(res) {
				if (~res.provider.indexOf('weixin')) {
					uni.login({
						provider: 'weixin',
						success: function (loginRes) {
							if(loginRes.code){
								userApi.login({code:loginRes.code}).then((res)=>{
									if(res){
										toast.success('授权成功')
										setTimeout(function(){
											stores.token = res.token;
											stores.setUserInfo({
												userid:res.userid,
												openid:res.openid
											})
											router.switchTab({
												url:"/pages/publish/index"
											})
										},2000)
									}else{
										toast.fail('授权失败')
									}
								})
							}else{
								toast.fail('授权失败')
							}
						}
					});
				}
			}
		})
	}else{
		toast.fail('拒绝授权')
	}
}

defineExpose({
	openPop
})
</script>

<style scoped>
.sign-body{
	width: 100%;
	min-height: 300rpx;
	background: #EDEDED;
	border-top: 1px solid #e8eaec;
	border-radius: 16rpx 16rpx 0 0;
}
.sign-head{
	width: 80%;
	height: 100rpx;
	margin: 0 10%;
	display: flex;
	align-items: center;
}
.sign-logo{
	width: 44rpx;
	height: 44rpx;
	border-radius: 14rpx;
}
.sign-title{
	margin-left: 14rpx;
	line-height: 100rpx;
	color: #333;
	font-weight: bold;
	font-size: 28rpx;
}
.sign-content{
	width: 80%;
	min-height: 100rpx;
	margin: 0 10%;
	font-size: 28rpx;
	font-weight: 500;
	color: #666;
	text-indent: 56rpx;
	line-height: 50rpx;
}
.sign-btn{
	width: 100%;
	height: 200rpx;
	display: flex;
	justify-content: center;
	align-items: center;
}
.sign-fail{
	padding-left: 36rpx;
	padding-right: 36rpx;
	padding-top: 12rpx;
	padding-bottom: 12rpx;
	border: 1px solid #e8eaec;
	background: #fff;
	color: #1cbbb4;
	font-size: 28rpx;
	border-radius: 4rpx;
}
.sign-success{
	padding-left: 36rpx;
	padding-right: 36rpx;
	padding-top: 12rpx;
	padding-bottom: 12rpx;
	border: 1px solid #1cbbb4;
	background: #1cbbb4;
	color: #fff;
	font-size: 28rpx;
	border-radius: 4rpx;
	margin-left: 28rpx ;
}
.permiss-body{
	width: 100%;
	height: 300rpx;
	display: flex;
	justify-content: center;
	align-items: center;
}
.permiss-img{
	width: 200rpx;
	height: 200rpx;
}
.permiss-text{
	width: 100%;
	height: 50rpx;
	text-align: center;
	line-height: 50rpx;
	color: rgb(192, 196, 204);
	font-size: 28rpx;
}
</style>
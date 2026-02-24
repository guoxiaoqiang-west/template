<template>
	<view class="box">
		<view class="box-icon">
			<sar-icon family="demo-icons" name="wangluocuowu" size="150rpx" color="#c5c8ce"></sar-icon>
		</view>
		<view class="box-text text-font-500 text-md color-info mt-30 text-center">
			暂无网络，请连接后
		</view>
		<view class="box-btn">
			<sar-button inline  type="outline" @click="doReset" size="small">重新进入小程序</sar-button>
		</view>
	</view>
</template>

<script lang="ts" setup>
import router from '@/utils/router';
const doReset = ()=>{
	uni.showLoading({
		title: '连接中'
	});
	
	setTimeout(()=>{
		router.reLaunch({
			url:"/pages/index/index"
		})
		
		uni.hideLoading();
	},3000);	
}
</script>

<style lang="scss" scoped>
page{
	width: 100%;
	height: 100vh;
	display: flex;
	justify-content: center;
	align-items: center;
}
.box{
	width: 100%;
	height: auto;
	padding-top: 150rpx;
	&-icon{
		width: 100%;
		height: 200rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	&-btn{
		width: 100%;
		height: 100rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		padding-top: 100rpx;
	}
}
</style>
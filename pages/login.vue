<template>
	<view class="login-body">
		<view class="login-box flex">
			<image class="login-box-img" src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/login-life.png"></image>
		</view>
		<view class="login-icon">
			<view class="login-icon-body">
				<view class="login-icon-body-modal" @click="sendLogin">
					登录
				</view>
				<image class="login-icon-body-img" src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/login-btn.png"></image>
			</view>
		</view>
		
		<view class="login-desc">
			<view class="login-desc-text color-main">
				骑必达
			</view>
			<view class="login-desc-text color-main">
				太原市杏花岭区晓嘟嘟软件开发工作室
			</view>
			<view class="login-desc-text color-main">
				晋ICP备2025069875号-1X
			</view>
		</view>
		
		<auth-page ref="authRef"></auth-page>
		
	</view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import AuthPage from "@/components/auth-page/auth-page.vue";

const authRef = ref(null);
const sendLogin = () => authRef.value.openPop();

</script>

<style lang="scss">
.login-body{
	width: 100%;
	height: 100vh;
	background-image:url("https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/login-back.jpg");
	background-size: cover;
	background-position: center;
}
.login-box{
	width: 100%;
	height: 360rpx;
	&-img{
		width: 80%;
		height: 100%;
	}
}
.login-icon{
	width: 100%;
	height: 200rpx;
	border-radius: 50%;
	position: absolute;
	left: 0;
	top: 500rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	&-body{
		width:200rpx;
		height:200rpx;
		border: 2px solid #fff;
		border-radius: 50%;
		overflow: hidden;
		position: relative;
		&-modal{
			width: 100%;
			height: 100%;
			position: absolute;
			left: 0;
			top: 0;
			border-radius: 50%;
			display: flex;
			justify-content: center;
			align-items: center;
			font-size: 40rpx;
			font-weight: bolder;
			color: #515a6e;
		}
		&-img{
			width:200rpx;
			height:200rpx;		
		}
	}	
}

.login-desc{
	width: 100%;
	height: 200rpx;
	position: absolute;
	left: 0;
	top: 900rpx;
	&-img{
		display: block;
		width: 150rpx;
		height: 150rpx;
		border-radius: 14rpx;
	}
	&-text{
		font-size: 30rpx;
		width: 100%;
		height:48rpx;
		text-align: center;
		line-height: 48rpx;
		font-weight: bold;
	}
}
</style>
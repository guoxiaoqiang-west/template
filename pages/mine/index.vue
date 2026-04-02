<template>
	<view class="safe-bottom">
		<ren-customer-navigator></ren-customer-navigator>
		<view class="box">
			<view class="head-box">
				<view class="head-box-avatar-box">
					<sar-icon family="demo-icons" name="touxiangkuang1" size="180rpx" color="#FF7A49"></sar-icon>
					<image class="head-box-avatar-box-avatar" :src="userInfo.avatar"></image>
				</view>
				<view class="head-box-info">
					<view v-if="loginToken">
						<view class="head-box-info-nickname" @click="dumpUrl('/sub-pages/mine/set')">
							昵称：{{userInfo.nickname}}
							<sar-icon family="demo-icons" name="icon_shuxie" color="#515a6e" size="36rpx"></sar-icon>
						</view>
						<view class="head-box-info-text mt-30 white-space">
							常驻城市：{{userInfo.province}}{{userInfo.city}}
						</view>
						<view class="head-box-info-text">
							使用期限：{{userInfo.die_time}}
						</view>
					</view>
					<view v-else class="text-md color-main text-font-800 py-30" @click="doLogin">
						点击登录
					</view>
				</view>
			</view>

			<view class="card-box">
				<view class="card-box-item" @click="dumpUrl('/pages/publish/index',0)">
					<sar-badge>
						<sar-icon name="demo-icons:xiaoqu" size="60rpx" color="#FF7A49" />
					</sar-badge>
					<text class="card-box-item-text">小区发布</text>
				</view>
				<view class="card-box-item" @click="dumpUrl('/pages/publish/index',1)">
					<sar-badge>
						<sar-icon name="demo-icons:shangchang" size="60rpx" color="#FF7A49" />
					</sar-badge>
					<text class="card-box-item-text">商家发布</text>
				</view>
				<view class="card-box-item" @click="dumpUrl('/sub-pages/mall/point')">
					<sar-badge>
						<sar-icon name="demo-icons:jiedianjifen" size="60rpx" color="#FF7A49" />
					</sar-badge>
					<text class="card-box-item-text">积分管理</text>
				</view>
			</view>
		</view>

		<view class="my-30">
			<sar-list>
				<sar-list-item title="积分" hover arrow icon="jiedianjifen" icon-family="demo-icons" icon-color="#FF7A49"
					@click="dumpUrl('/sub-pages/mall/point')"></sar-list-item>
				<sar-list-item title="商城" hover arrow icon="shangchang" icon-family="demo-icons" icon-color="#FF7A49"
					@click="dumpUrl('/sub-pages/mall/lottery')"></sar-list-item>
			</sar-list>
		</view>

		<view class="my-30">
			<sar-list>
				<sar-list-item title="设置" hover arrow icon="shezhi" icon-family="demo-icons" :icon-color="$color"
					@click="dumpUrl('/sub-pages/mine/set')"></sar-list-item>
				<sar-list-item title="续费" hover arrow icon="xufei" icon-family="demo-icons" :icon-color="$color"
					@click="dumpUrl('/sub-pages/pay/pay')"></sar-list-item>
				<sar-list-item title="账单" hover arrow icon="dkw_zhangdan" icon-family="demo-icons" :icon-color="$color"
					@click="dumpUrl('/sub-pages/pay/index')"></sar-list-item>
				<sar-list-item title="关于" hover arrow icon="xinxi-yuan-F" icon-family="demo-icons" :icon-color="$color" 
					@click="dumpUrl('/sub-pages/mine/about')"></sar-list-item>
			</sar-list>
		</view>
		<view class="my-30 mx-30">
			<sar-button v-if="loginToken" :loading="logoutLoading" @click="logout" :background="$color" round>退出登录</sar-button>
		</view>
		<view class="mt-30 text-font-800 text-sm color-info text-center">
			{{$version}}
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { userStores } from '@/stores';
import router from '@/utils/router';
import { onShow } from '@dcloudio/uni-app';
import auth from '@/utils/auth';

interface IUser {
	avatar : string;
	nickname : string;
	province:string;
	city:string;
	create_time:string;
	withdrawal : number;
	free : number;
	point : number;
};

const userInfo = reactive<IUser>({});
const store = userStores();
const loginToken = store.token;
const dumpUrl = (url : string, type ?: any) => {
	const isLogin = auth.getLoginStatus();
	if (isLogin) {
		if (type !== undefined) {
			store.setAddresstype(type);
			router.switchTab({
				url: url
			})
		} else {
			router.navigateTo({
				url: url
			});
		}
	}else{
		uni.showModal({
			title: '提示',
			content: '当前功能需要登录，是否跳转至登录页面？',
			showCancel:true,
			cancelText:'暂不登录',
			cancelColor:'#1cbbb4',
			success: function (res) {
				if (res.confirm) {
					router.reLaunch({
						url: "/pages/login"
					})
				} else if (res.cancel) {
	
				}
			}
		});
	}	
}

const doLogin = ()=>{
	router.reLaunch({
		url: "/pages/login"
	})
}

onShow(() => {
	if(loginToken){
		getUserInfo();
	}else{
		Object.assign(userInfo, store.userInfo)
	}
})

const getUserInfo = async ()=>{
	const resData = await store.getUserInfo();
	Object.assign(userInfo, resData)
}
const logoutLoading = ref(false);
//退出登录
const logout = async() => {
	try{
		logoutLoading.value = true;
		await store.clearUserInfo();
		router.reLaunch({
			url: "/pages/login"
		})
	}finally{
		logoutLoading.value = false;
	}	
}
</script>

<style lang="scss" scoped>
	page {
		background: #f7f7f8;
	}

	.box {
		width: 100%;
		height: 480rpx;
		background-image: url("https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/mine-back.png");
		background-size: cover;
		background-position: center;
	}

	.head-box {
		width: 100%;
		height: 300rpx;
		display: flex;
		justify-content: center;
		flex-direction: row;
		align-items: center;
		gap: 8rpx;

		&-avatar-box {
			width: 40%;
			height: 180rpx;
			position: relative;
			display: flex;
			justify-content: flex-end;
			align-items: center;

			&-avatar {
				width: 145rpx;
				height: 145rpx;
				border-radius: 50%;
				position: absolute;
				right: 24rpx;
				top: 30rpx;
			}
		}

		&-info {
			width: 60%;
			height: auto;

			&-nickname {
				width: 100%;
				height: 50rpx;
				display: flex;
				align-items: center;
				font-size: 32rpx;
				color: #060A0A;
				font-weight: 800;
			}

			&-text {
				width: 100%;
				height: 50rpx;
				display: flex;
				align-items: center;
				font-size: 28rpx;
				color: #267079;
				font-weight: 800;
			}
		}
	}

	.card-box {
		width: 88%;
		height: 180rpx;
		margin-left: 6%;
		margin-top: -20rpx;
		background-color: #fff;
		border-radius: 7px;
		box-sizing: border-box;
		display: flex;
		justify-content: space-around;
		align-items: center;
		background: linear-gradient(to bottom, #fdb77a, rgba(28, 187, 180, 1));

		&-item {
			padding: 10rpx 0;
			width: 130rpx;
			height: 100rpx;
			border-radius: 4px;
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;
			background-color: #fff;

			&-text {
				font-size: 24rpx;
				font-weight: bold;
				color: #17233d;
				margin-top: 8rpx;
			}
		}
	}
</style>
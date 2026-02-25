<template>
	<view class="u-page">
		<view class="head-box text-md text-font-800 color-main border-bottom">
			<text>
				支出	¥{{payOut}}
			</text>
			<!-- <text>
				收入	¥{{payIn}}
			</text> -->
		</view>
		<page-list
			@getData="getDataApi"
			@emitData="emitData"
			ref="pageRef"
			:auth="true"
		>
			<template #data>
				<view v-for="(item,index) in data" :key="index" class="content-box my-10">
					<view class="content-box-icon">
						<image class="content-box-icon-img" :src="item.pay_icon"></image>
					</view>
					<view class="content-box-text border-bottom">
						<view class="content-box-text-content">
							<view class="content-box-text-content-text text-sd color-main text-font-800">
								{{item.goods_name}}
							</view>
							<view class="content-box-text-content-date text-sm color-999">
								{{item.pay_time}}
							</view>
						</view>
						<view class="content-box-text-money mr-30 text-font-800 text-md">
							<text class="color-success">
								- ¥{{item.pay_fee}}
							</text>
						</view>
					</view>
				</view>
			</template>
		</page-list>
		<sar-back-top
			:scroll-top="scrollTop"
			@click="onClick"
			bottom="240rpx"
			root-style="--sar-back-top-bg:#1cbbb4;"
		/>
	</view>
</template>

<script lang="ts" setup>
import { ref , reactive,onMounted, nextTick } from 'vue';
import { usePageBackTop } from 'sard-uniapp';
import { onShow, onPullDownRefresh, onPageScroll } from '@dcloudio/uni-app';
import { payApi } from '@/api/pay';
import { userStores } from '@/stores';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

const data = ref([]);
const getDataApi = async (page:number,callback)=>{
	const res = await payApi.list({
		form:{
			page:page
		}
	})

	callback(res);
}

const emitData = (res)=>{
	data.value = [...res];
}

const payOut = ref(0);
const store = userStores();
const getUserInfo = async ()=>{
	const res = await store.getUserInfo();
	if(res){
		payOut.value = res.pay_fee;
	}
}

onShow(()=>{
	getUserInfo();
})

const pageRef = ref(null);
onMounted(async()=>{
	await nextTick();
	pageRef.value.getList(1);
})
</script>

<style lang="scss" scoped>
.head-box{
	width: 100%;
	height: 50rpx;
	display: flex;
	align-items: center;
	gap: 36rpx;
}
.content-box{
	width: 100%;
	height: 120rpx;
	display: flex;
	align-items: center;
	gap: 16rpx;
	&-icon{
		width: 20%;
		height: 120rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		box-sizing: border-box;
		&-img{
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
		}
	}
	&-text{
		width: 80%;
		height: 120rpx;
		display: flex;
		align-items: center;
		gap: 16rpx;
		box-sizing: border-box;
		justify-content: space-between;
		&-content-text{
			height: 70rpx;
			line-height: 70rpx;
			font-size: 30rpx;
		}
		&-content-date{
			height: 50rpx;
			line-height: 50rpx;
			font-size: 26rpx;
		}
		&-money{
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
}
</style>
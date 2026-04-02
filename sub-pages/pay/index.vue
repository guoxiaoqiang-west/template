<template>
	<view class="u-page">
		<next-paging ref="paging"
			:auto="false"
			v-model="data" 
			@query="queryList" 
			:autoShowBackToTop="false" 
			:showLoadingMoreWhenReload="true"
			:usePageScroll="true"
			:defaultPageSize="10">
			<!--top插槽-->
			<template #top>
				<view class="head-box border-bottom">
					<text class="head-box-text text-md text-font-800 color-main ">
						支出	¥{{payOut}}
					</text>
					<!-- <text>
						收入	¥{{payIn}}
					</text> -->
				</view>
			</template>
			<!-- next-paging默认铺满全屏，此时页面所有view都应放在next-paging标签内，否则会被盖住 -->
			<!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
			<view v-for="(item,index) in data" :key="index" class="content-box my-10">
				<view class="content-box-icon">
					<image class="content-box-icon-img" :src="item.pay_icon"></image>
				</view>
				<view class="content-box-text border-bottom">
					<view class="content-box-text-content">
						<view class="content-box-text-content-text text-sd color-main text-font-800">
							{{item.goods_name}}
						</view>
						<view v-if="item.points > 0" class="content-box-text-content-text text-sm color-999 mt-10">
							积分抵扣{{item.points}}。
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
		</next-paging>
		
		<sar-back-top
			:scroll-top="scrollTop"
			@click="onClick"
			bottom="240rpx"
			root-style="--sar-back-top-bg:#1cbbb4;"
		/>
	</view>
</template>

<script lang="ts" setup>
import { ref ,unref, reactive,onMounted, nextTick } from 'vue';
import { usePageBackTop } from 'sard-uniapp';
import { onShow, onPullDownRefresh, onPageScroll } from '@dcloudio/uni-app';
import { payApi } from '@/api/pay';
import { userStores } from '@/stores';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

const data = ref([]);
const paging = ref<any>(null);
const queryList = (pageNo: number) => {
	payApi
		.list({
			form: {
				page: pageNo
			}
		})
		.then((res) => {
			unref(paging).complete(res.data);
		});
};

const emitData = (res)=>{
	data.value = [...res];
}

const payOut = ref(0);
const store = userStores();
const getUserInfo = async ()=>{
	const res = await store.getUserInfo();
	if(res){
		payOut.value = res?.pay_fee;
	}
}

onShow(()=>{
	getUserInfo();
})

const pageRef = ref(null);
onMounted(async()=>{
	await nextTick();
	unref(paging).reload();
})
</script>

<style lang="scss" scoped>
.head-box{
	width: 100%;
	height: 80rpx;
	display: flex;
	align-items: center;
	gap: 36rpx;
	background: #FFFFFF;
	&-text{
		margin-left: 36rpx;
	}
}
.content-box{
	width: 100%;
	min-height: 120rpx;
	display: flex;
	align-items: center;
	gap: 16rpx;
	&-icon{
		width: 20%;
		min-height: 120rpx;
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
		min-height: 120rpx;
		display: flex;
		align-items: center;
		gap: 16rpx;
		box-sizing: border-box;
		justify-content: space-between;
		&-content-text{
			height: 40rpx;
			line-height: 40rpx;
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
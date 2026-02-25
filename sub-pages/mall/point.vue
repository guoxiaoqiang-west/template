<template>
	<view class="safe-area-inset-bottom">
		<view class="border-bottom point-box fixed-t">
			<view class="point-box-icon flex">
				<image class="point-box-icon-img" src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/point.png"></image>
			</view>
			<view class="point-box-text flex">
				{{userInfo.all_point}}
			</view>
			<view class="point-box-footer flex text-sd color-333 text-font-800 gap-1">
				当前可使用积分
			</view>
		</view>
		
		<view class="u-page p-box">
			<page-list
				@getData="getDataApi"
				@emitData="emitData"
				ref="pageRef"
				:auth="true"
			>
				<template #data>
					<view v-for="(item,index) in data" :key="index" class="content-box">
						<view class="flex mb-10">
							<view class="content-box-icon">
								<image class="content-box-icon-img" :src="doType[item.type]"></image>
							</view>
							<view class="content-box-text">
								<view class="content-box-text-content">
									<view class="content-box-text-content-text color-main text-font-800 my-10 text-sd">
										{{item.remark}}
									</view>
								</view>
								<view class="content-box-text-money mr-30 text-font-800 text-md">
									<text v-if="item.type == 2" class="color-error"> 
										- {{item.point}}
									</text>
									<text v-else class="color-success">
										+ {{item.point}}
									</text>
								</view>
							</view>
						</view>
						<view class="flex flex-between content-box-footer border-bottom text-sm color-999 pb-20 text-font-800">
							<view class="content-box-footer-text">
								可用积分：<text class="color-success">
									{{item.all_point}}
								</text>
							</view>
							<view class="content-box-footer-text">
								{{item.create_time}}
							</view>
						</view>
					</view>
				</template>
			</page-list>
		</view>
		<sar-back-top
			:scroll-top="scrollTop"
			@click="onClick"
			bottom="240rpx"
			root-style="--sar-back-top-bg:#1cbbb4;"
		/>
	</view>
</template>

<script lang="ts" setup>
import { ref , reactive, onMounted, nextTick } from 'vue';
import { usePageBackTop } from 'sard-uniapp';
import { onLoad, onPullDownRefresh, onPageScroll, onShow } from '@dcloudio/uni-app';
import { url } from 'inspector';
import { pointApi } from '@/api/point';
import { userStores } from '@/stores';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

interface IUser {
	all_point:number;
}

const userInfo = reactive<IUser>({
	all_point:0,
})

const store = userStores();

const doType = reactive({
	1:'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/add.png',
	2:'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/sub.png'
});

const data = ref([]);
const getDataApi = async (page:number,callback)=>{
	const res = await pointApi.list({
		form:{
			page:page
		}
	})

	callback(res);
}

onShow(async()=>{
	const res = await store.getUserInfo();
	
	userInfo.all_point = res.all_point;
})

const emitData = (res)=>{
	data.value = [...res];
}

const pageRef = ref(null);
onMounted(async()=>{
	await nextTick();
	pageRef.value.getList(1);
})

</script>

<style lang="scss" scoped>
	//0081FE  85E1FB
.point-box{
	width: 100%;
	height: 430rpx;
	background: linear-gradient(to bottom, #0081FE, #85E1FB);
	z-index: 999;
	&-icon{
		width: 100%;
		height: 370rpx;
		position: absolute;
		left: 0;
		top: 0;
		&-img{
			width: 380rpx;
			height: 370rpx;
		}
	}
	&-text{
		width: 100%;
		height: 370rpx;
		position: absolute;
		left: 0;
		top: 0;
		font-size: 90rpx;
		color: #fff;
	}
	&-footer{
		width: 100%;
		height: 60rpx;
		position: absolute;
		left: 0;
		bottom: 20rpx;
	}
}
.p-box{
	padding-top: 450rpx;
}
.content-box{
	width: 100%;
	height: auto;
	&-icon{
		width: 20%;
		height: 80rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		box-sizing: border-box;
		padding-top: 40rpx;
		&-img{
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
		}
	}
	&-text{
		width: 80%;
		min-height: 80rpx;
		display: flex;
		align-items: center;
		gap: 16rpx;
		box-sizing: border-box;
		justify-content: space-between;
		&-content-text{
			height: auto;
			line-height: 36rpx;
			flex-shrink: 0;
		}
		&-money{
			display: flex;
			justify-content: center;
			align-items: center;
			flex-shrink: 0;
		}
	}
	&-footer{
		width: 80%;
		height: 36rpx;
		margin-left: 20%;
		&-text{
			font-size: 24rpx;
		}
	}
}
</style>
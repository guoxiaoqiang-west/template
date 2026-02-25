<template>
	<view class="safe-bottom">
		<view class="fixed-b z-9999">
			<ren-customer-navigator></ren-customer-navigator>
			<template>
				<sar-search
					placeholder="请输入关键词"
					:background="$color"
					input-background="var(--sar-white)"
					input-color="var(--sar-black)"
					shape="round"
					search="搜索"
					@search="doSearch"
					@clear="doSearch"
					v-model="keywords"
				></sar-search>
			</template>
		</view>
		<view class="banner-box">
			<swiper-list
				:list="imgArr"
				:transition="5000"
				:priview="false"
				:height="400"
			></swiper-list>
		</view>
		<view class="u-page">
			<page-list @getData="getDataApi" @emitData="emitData" ref="pageRef" :auth="false">
				<template #data>
					<view v-for="(item, index) in data" :key="index" class="item mb-30" @click="toDetail(item.id)">
						<sar-card root-class="u-bg-white">
							<template #title>
								<text class="text-md text-font-800 color-main white-space">{{item.title}}</text>
							</template>
							<template #extra>
								<view class="flex text-sm color-success text-font-800 gap-1">
									已认证
									<sar-icon family="demo-icons" name="renzheng" size="48rpx" color="#19be6b"></sar-icon>
								</view>
							</template>
							<template #default>
								<view class="item-box">
									<image class="item-box-img" :src="item.poster" mode="aspectFill"></image>
									<view class="item-box-content">
										<view class="text-sd text-font-800 color-666 mt-20 white-space item-box-content-desc">
											{{item.address}}
										</view>
										<view class="text-sd text-font-800 color-666 mt-20 white-space item-box-content-desc">
											{{item.alias}}
										</view>
										<view class="item-box-content-info flex flex-end gap-2">
											<view class="flex">
												<sar-icon family="demo-icons" name="liulan" size="40rpx" color="#2979ff"/>
												<text class="text-sm color-primary ml-10 text-font-1000">
													{{item.view_num}}
												</text>
											</view>
											<view class="flex">
												<sar-icon family="demo-icons" name="24gf-thumbsUp2" size="36rpx" color="#19be6b"/>
												<text class="text-sm color-success ml-10 text-font-1000">
													{{item.use_num}}
												</text>
											</view>
										</view>
									</view>
								</view>
							</template>
							<template #footer>
								<view class="flex flex-end gap-2">
									<view @click.stop="doNavigation(item)">
										<sar-button :hover-stop-propagation="true" root-style="padding:8rpx 24rpx;" theme="success" inline size="mini">
											<template #default>
												<view class="flex text-sm">
													<sar-icon root-class="mr-10" family="demo-icons" name="daohang" size="36rpx" color="#FFF"/>
													导航
												</view>
											</template>
										</sar-button>
									</view>
									
									<view @click.stop="toDetail(item.id)">
										<sar-button root-style="padding:8rpx 24rpx;" inline size="mini">详情</sar-button>
									</view>
								</view>
							</template>
						</sar-card>
					</view>
				</template>
			</page-list>
		</view>
		<sar-back-top :scroll-top="scrollTop" @click="onClick" bottom="240rpx" root-style="--sar-back-top-bg:#1cbbb4;"/>
	</view>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { onLoad, onPullDownRefresh, onPageScroll, onShow } from '@dcloudio/uni-app';
import SwiperList from '@/components/swiper-list/swiper-list.vue';
import PageList from '@/components/page-list/page-list.vue';
import { usePageBackTop, toast } from 'sard-uniapp';
import router from '@/utils/router';
import {map} from "@/utils/maps";
import { recordApi } from "@/api/record";
import emitter from '@/utils/mitt';

const { scrollTop, onClick } = usePageBackTop()
onPageScroll(() => void 0)

const keywords = ref('');
const doSearch = () => {
	pageRef.value.getList(1);
};

const pageRef = ref(null);
const data = ref([]);
const getDataApi = async (page:number,callback)=>{
	const res = await recordApi.list({
		form:{
			page:page,
			keywords:keywords.value
		}
	})

	callback(res);
}

const emitData = (res)=>{
	data.value = [...res];
}

const toDetail = (id:number)=>{
	router.navigateTo({
		url: `/sub-pages/publish/detail?id=${id}`
	});
}

const doNavigation = (item) => {
	map({
		latitude:item.lat,
		longitude:item.lng,
		name:item.title,
		address:item.address
	})
};

const imgArr = ref<string[]>([
	'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/3.png',
	'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/1.png',
	'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/2.png',
])

onLoad(() => {
	
});

onMounted(async()=>{
	await nextTick();
	emitter.on('refreshRecord',async ()=>{
		pageRef.value.getList(1);
	});
	pageRef.value.getList(1);
})

onUnmounted(()=>{
	emitter.off('*');
})

onLoad(()=>{
	
})
</script>

<style lang="scss">
.sar-button {
	color: #fff !important;
}
.banner-box{
	width: 100%;
	height: 400rpx;
	padding-top: 100rpx;
}
.item {
	width: 100%;
	height: auto;
	background: #fff;
	border: 1px solid #1cbbb4;
	overflow:hidden;
	border-radius: 14rpx;
	&-box{
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		&-img{
			width: 30%;
			height: 180rpx;
			border-radius: 14rpx;
			margin: 5rpx 0;
		}
		&-content{
			width: 70%;
			height: 180rpx;
			&-address{
				width: 100%;
				height: 60rpx;
				line-height: 60rpx;
				text-indent: 16rpx;
				font-size: 30rpx;
			}
			&-desc{
				width: 100%;
				height: 30rpx;
				line-height: 30rpx;
				text-indent: 16rpx;
			}
			&-info{
				width: 100%;
				height: 36rpx;
				margin-top: 54rpx;
			}
		}
	}
}
</style>

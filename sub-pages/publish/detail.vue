<template>
	<view class="safe-bottom">
		<view>
			<swiper-list :list="recordInfo.media" :transition="5000" :height="600"></swiper-list>
		</view>
		<view class="px-30 pb-30">
			<view class="text-md text-font-1000 color-main border-bottom py-20">{{ recordInfo.title }}</view>
			<view class="my-30 border-bottom">
				<view class="view-cell mb-10">
					<view class="view-cell-left">详细地址:</view>
					<view class="view-cell-right">
						{{ recordInfo.address }}
					</view>
				</view>
				<view class="view-cell mb-10" v-if="recordInfo.alias">
					<view class="view-cell-left">补充信息:</view>
					<view class="view-cell-right">
						{{ recordInfo.alias }}
					</view>
				</view>
				<view class="view-cell mb-10" v-if="recordInfo.remark">
					<view class="view-cell-left">备注：</view>
					<view class="view-cell-right">{{ recordInfo.remark }}</view>
				</view>
			</view>
			<view class="my-50 mx-30">
				<sar-button :loading="mapLoading"  @click="doNavigation" round>去这里</sar-button>
			</view>
		</view>

		<!-- <view class="flex flex-center px-30 my-50 gap-2">
			<view class="flex feedback-box text-sm color-666" @click="doUse(1)">
				有帮助
				<sar-icon family="demo-icons" name="24gf-thumbsUp2" size="36rpx" color="#2d8cf0"></sar-icon>
			</view>
			<view class="flex feedback-box text-sm color-666" @click="doUse(2)">
				地址错误
				<sar-icon family="demo-icons" name="wubangzhu" size="36rpx" color="#fa3534"></sar-icon>
			</view>
		</view>
		<sar-toast-agent />
		<sar-dialog v-model:visible="visible" :headed="false" :show-cancel="false">
			<view class="pt-30 pb-20 flex">
				<img src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/thinks.png" class="thinks-img"/>
			</view>
			<view class="flex py-30">
				<text class="text-sd color-main text-font-800">
					感谢您的反馈，我们会继续努力！
				</text>
			</view>
		</sar-dialog> -->
	</view>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import SwiperList from '@/components/swiper-list/swiper-list.vue';
import { onLoad, onPullDownRefresh, onPageScroll } from '@dcloudio/uni-app';
import { usePageBackTop, toast, dialog } from 'sard-uniapp';
import { map } from '@/utils/maps';
import { addressApi } from '@/api/address';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

interface IForm {
	id: number;
	address: string;
	lat: number;
	lng: number;
	title: string;
	alias: string;
	media: string[];
	publish_name: string;
	publish_time: string;
	remark: string;
}

const recordInfo = reactive<IForm>({
	id: 0,
	address: '',
	lat: null,
	lng: null,
	title: '',
	alias: '',
	media: [],
	publish_name: '',
	publish_time: '',
	remark: ''
});

const getDetail = async () => {
	const res = await addressApi.detail(recordInfo.id);
	if (res) {
		recordInfo.address = res.address;
		recordInfo.lat = res.lat;
		recordInfo.lng = res.lng;
		recordInfo.title = res.title;
		recordInfo.alias = res.alias;
		recordInfo.media = res.media;
		recordInfo.publish_name = res.publish_name;
		recordInfo.publish_time = res.publish_time;
		recordInfo.remark = res.remark;
	}
};

const mapLoading = ref(false);
const doNavigation = () => {
	mapLoading.value = true;
	try{
		map({
			latitude: recordInfo.lat,
			longitude: recordInfo.lng,
			name: recordInfo.title,
			address: recordInfo.address
		})
	}finally{
		mapLoading.value = false;
	}
};

const visible = ref(false);
const doUse = async (type: number) => {
	const res = await recordApi.douse(recordInfo.id, type);
	if (res) {
		visible.value = true;
	}
};

onLoad((options) => {
	recordInfo.id = options.id;
	getDetail();
});
</script>

<style lang="scss" scoped>
.feedback-box {
	width: 150rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	border-radius: 12rpx;
	border: 1px solid #e8eaec;
	padding: 14rpx;
}
.thinks-img{
	width: 128rpx;
	height: 128rpx;
}
</style>

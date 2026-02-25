<template>
	<view>
		<view @getData="fetchApi">
			<template v-if="total > 0">
				<sar-pull-down-refresh
					ref="pullDownRefresh"
					:loading="refreshing"
					:disabled="loadMoreStatus === 'loading'"
					@refresh="onRefresh"
				>
					<template #ready>
						<view class="text-md text-font-800 color-1cbbb4 flex gap-2">
							<sar-icon family="demo-icons" name="zhengzaijiazai" size="48rpx"></sar-icon>
							加载中...
						</view>
					</template>
					<slot name="data"></slot>	
					<sar-load-more :status="loadMoreStatus" @load-more="onLoadMore" />
				</sar-pull-down-refresh>
			</template>	
			<template v-else>
				<view class="empty-box flex gap-2">
					<image class="empty-box-img" src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/empty.png"></image>
					<view class="empty-box-text text-font-800 text-md color-999">
						~~暂无数据~~
					</view>
				</view>
			</template>
		</view>
		<sar-toast-agent />
	</view>
</template>

<script lang="ts" setup>
import { ref, onMounted, defineEmits, defineProps, computed, defineExpose } from 'vue';
import { type LoadMoreStatus, toast } from 'sard-uniapp';
import { onPullDownRefresh, onReachBottom, onPageScroll } from '@dcloudio/uni-app';
import { userStores } from '@/stores';

const props = defineProps({
	pageNum:{
		type:Number,
		default:10
	},
	isBottomRefresh:{
		type:Boolean,
		default:true
	},
	auth:{
		type:Boolean,
		default:true
	}
})

const emit = defineEmits(['getData','emitData']);

const currentPage = ref(1);
const list = ref<any[]>([]);
const total = ref(0);
const pageCeil = computed(()=> {
	return Math.ceil(total.value / props.pageNum);
})

const fetchApi = async (page: number) => {
	return new Promise((resolve,reject)=>{
		emit('getData',page,(res)=>{
			resolve(res);
		})
	})	
};

//获取数据
const getList = (page:number)=>{
	fetchApi(page)
		.then((res) => {
			if(refreshing.value){
				toast.loading('加载中');
			}
			currentPage.value = res.page;
			list.value = res.data;
			total.value = res.total;
			loadMoreStatus.value = res.page < pageCeil.value ? 'incomplete' : 'complete';
			emit('emitData',res.data);
		})
		.catch(() => {
			toast.fail('加载失败');
		})
		.finally(() => {
			refreshing.value = false;		
			setTimeout(()=>{
				toast.hide();
				uni.stopPullDownRefresh();
			},500)
		});
}
const onRefresh = () => {
	refreshing.value = true;
	//getList(1);
};

// 加载更多
const loadMoreStatus = ref<LoadMoreStatus>('incomplete');

const loadMoreFetch = (page: number) => {
	loadMoreStatus.value = 'loading';
	toast.loading('加载中');
	fetchApi(page)
		.then((res) => {
			list.value = [...list.value, ...res.data];
			loadMoreStatus.value = res.page < pageCeil.value ? 'incomplete' : 'complete';
			emit('emitData',list.value);
		})
		.catch(() => {
			loadMoreStatus.value = 'error';
		}).finally(() => {
			setTimeout(()=>{
				toast.hide();
			},500)
		});;
};

//点击加载更多
const onLoadMore = () => {
	if (!refreshing.value) {
		loadMoreFetch(++currentPage.value);
	}
};

onMounted(() => {
	uni.stopPullDownRefresh();
});

// 下拉刷新
const refreshing = ref(false);
const pullDownRefresh = ref();
const stores = userStores();
onPullDownRefresh(()=>{
	if(props.auth && !stores.token){
		return false;
	}
	refreshing.value = true;
	toast.loading('加载中');
	getList(1);	
})

//触底事件
onReachBottom(()=>{
	if (!refreshing.value && currentPage.value < pageCeil.value && props.isBottomRefresh) {
		loadMoreFetch(++currentPage.value);
	}
})

defineExpose({
	getList
})
</script>

<style lang="scss" scoped>
.empty-box{
	width: 100%;
	height: 300rpx;
	flex-direction: column;
	&-img{
		width: 200rpx;
		height: 200rpx;
	}
}
</style>

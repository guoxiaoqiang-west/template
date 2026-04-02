<template>
	<view class="safe-bottom">
		<view class="fixed-b z-9999 u-bg-white">
			<ren-customer-navigator></ren-customer-navigator>		
		</view>
		<view class="u-page p-t">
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
					<template>
						<sar-tabs
							v-model:current="current"
							root-style="--sar-tabs-line-width: 0rpx;padding-bottom:6rpx;background:#ffffff;"
							@change="changeTabs"
						>
							<sar-tab name="0">
								<sar-icon name="demo-icons:xiaoqu" size="48rpx" color="var(--sar-danger)" />
								<view style="margin-left: 8rpx">小区指引</view>
							</sar-tab>
							<sar-tab name="1">
								<sar-icon name="demo-icons:shangchang" size="48rpx" color="var(--sar-danger)" />
								<view style="margin-left: 8rpx">商家指引</view>
							</sar-tab>
							<template #line>
								<sar-icon family="demo-icons" name="proLine" color="var(--sar-danger)" size="18rpx" />
							</template>
						</sar-tabs>
					</template>
				</template>
				<!-- next-paging默认铺满全屏，此时页面所有view都应放在next-paging标签内，否则会被盖住 -->
				<!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
				<view v-for="(item, index) in data" :key="index" class="item mb-30">
					<sar-card root-class="u-bg-white" @click="toDetail(item.id)">
						<template #title>
							<text class="text-md text-font-800 color-main white-space">{{ item.title }}</text>
						</template>
						<template #extra>
							<view class="flex text-sm color-warning text-font-800 gap-1" v-if="item.status == 1">
								待认证
								<sar-icon
									family="demo-icons"
									name="renzheng"
									size="48rpx"
									color="#ff9900"
								></sar-icon>
							</view>
							<view
								class="flex text-sm color-success text-font-800 gap-1"
								v-else-if="item.status == 3"
							>
								已认证
								<sar-icon
									family="demo-icons"
									name="renzheng"
									size="48rpx"
									color="#19be6b"
								></sar-icon>
							</view>
							<view class="flex text-sm color-error text-font-800 gap-1" v-else>
								认证未通过
								<sar-icon
									family="demo-icons"
									name="renzheng"
									size="48rpx"
									color="#ed4014"
								></sar-icon>
							</view>
						</template>
						<template #default>
							<view class="item-box">
								<image class="item-box-img" :src="item.poster" mode="aspectFill"></image>
								<view class="item-box-content">
									<view
										class="text-sd text-font-800 color-666 mt-20 white-space item-box-content-desc"
									>
										{{ item.address }}
									</view>
									<view
										class="text-sd text-font-800 color-666 mt-20 white-space item-box-content-desc"
									>
										{{ item.alias }}
									</view>
								</view>
							</view>
						</template>
						<template #footer>
							<view class="flex flex-end gap-2">
								<view @click.stop="doNavigation(item)">
									<sar-button
										:hover-stop-propagation="true"
										root-style="padding:8rpx 24rpx;"
										theme="success"
										inline
										size="mini"
									>
										<template #default>
											<view class="flex text-sm">
												<sar-icon
													root-class="mr-10"
													family="demo-icons"
													name="daohang"
													size="36rpx"
													color="#FFF"
												/>
												导航
											</view>
										</template>
									</sar-button>
								</view>
								<view @click.stop="toEdit(item.id)">
									<sar-button theme="warning" root-style="padding:8rpx 24rpx;" inline size="mini">
										编辑
									</sar-button>
								</view>
								<view @click.stop="toDetail(item.id)">
									<sar-button root-style="padding:8rpx 24rpx;" inline size="mini">
										详情
									</sar-button>
								</view>
							</view>
						</template>
					</sar-card>
				</view>
			</next-paging>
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
import { ref, onMounted, onUnmounted, nextTick, unref } from 'vue';
import { usePageBackTop } from 'sard-uniapp';
import { onLoad, onPullDownRefresh, onPageScroll, onShow } from '@dcloudio/uni-app';
import router from '@/utils/router';
import { map } from '@/utils/maps';
import emitter from '@/utils/mitt';
import { locationAuthorize } from '@/utils/authorize';
import { addressApi } from '@/api/address';
import { userStores } from '@/stores';
import auth from '@/utils/auth';
import { emit } from 'cluster';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

const store = userStores();
const current = ref('0');
const data = ref([]);

const paging = ref<any>(null);
const queryList = (pageNo: number) => {
	const isLogin = auth.getLoginStatus();
	if (isLogin) {
		addressApi
			.list({
				form: {
					page: pageNo,
					keywords: keywords.value,
					type: current.value
				}
			})
			.then((res) => {
				unref(paging).complete(res.data);
			});
	}else{
		unref(paging).complete([]);
	}
};

const changeTabs = (val) => {
	store.setAddresstype(val);
	unref(paging).reload()
};

const keywords = ref('');
const doSearch = () => {
	unref(paging).reload()
};

const doAdd = async () => {
	const authRes = await locationAuthorize();
	if (authRes) {
		router.navigateTo({
			url: '/sub-pages/publish/form'
		});
	}
};

const toEdit = (id: number) => {
	router.navigateTo({
		url: `/sub-pages/publish/edit?id=${id}`
	});
};

const toDetail = (id: number) => {
	router.navigateTo({
		url: `/sub-pages/publish/detail?id=${id}`
	});
};

const doNavigation = (item) => {
	map({
		latitude: item.lat,
		longitude: item.lng,
		name: item.title,
		address: item.address
	});
};

onMounted(async () => {
	if (!store.token) {
		return false;
	}
	current.value = '0';
	store.setAddresstype(0);
	await nextTick();
	emitter.on('refreshAddress', () => {
		unref(paging).reload();
	});
});

onUnmounted(() => {
	emitter.off('*');
});

onShow(async () => {
	const urlType = store.addressType.toString();
	current.value = store.addressType.toString();
	await nextTick();
	unref(paging).reload();
});
</script>

<style lang="scss">
	.zp-view-super{
		margin-top: 0px !important;
	}
.sar-button {
	color: #fff !important;
}

.p-t {
	padding-top: 220rpx;
}

.add-btn {
	width: 96rpx;
	height: 96rpx;
	position: fixed;
	right: 48rpx;
	bottom: 360rpx;
	background-color: #ffffff;
	border-radius: 50%;
	display: flex;
	justify-content: center;
	align-items: center;
}

.item {
	width: 100%;
	height: auto;
	background: #fff;
	border: 1px solid #1cbbb4;
	overflow: hidden;
	border-radius: 14rpx;
	box-sizing: border-box;
	&-box {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;

		&-img {
			width: 30%;
			height: 150rpx;
			border-radius: 14rpx;
			margin: 5rpx 0;
		}

		&-content {
			width: 70%;
			height: 180rpx;

			&-address {
				width: 100%;
				height: 60rpx;
				line-height: 60rpx;
				text-indent: 16rpx;
				font-size: 30rpx;
			}

			&-desc {
				width: 100%;
				height: 30rpx;
				line-height: 30rpx;
				text-indent: 16rpx;
			}

			&-info {
				width: 100%;
				height: 36rpx;
				margin-top: 54rpx;
			}
		}
	}
}
</style>
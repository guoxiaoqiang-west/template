<template>
	<view class="safe-bottom">
		<image
			class="pay-img"
			src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/pay-head.png"
		></image>
		<view class="u-page">
			<image
				class="img-back"
				src="https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/pay-back.jpg"
				mode=""
			></image>
			<view style="width: 90%; margin: 0 auto; position: relative; z-index: 9">
				<view class="head-box"></view>
				<view class="pay-box">
					<view
						@click="selectItem(index)"
						:class="index == checkedKey ? 'pay-box-item pay-box-item-active' : 'pay-box-item'"
						v-for="(item, index) in list"
						:key="index"
					>
						<text class="pay-box-item-day">
							{{ item.label }}
						</text>
						<text class="pay-box-item-money">¥{{ item.money }}</text>
					</view>
				</view>
				<view class="flex pt-30 text-sm color-main text-font-1000">
					当前总积分：
					<text style="color: #dc6a55">
						{{ point }}
					</text>
				</view>
				<view class="text-sm flex color-333 text-font-800 pt-30">
					<sar-checkbox
						:readonly="point == 0"
						v-model:checked="jifenChecked"
						checked-color="var(--sar-red)"
						type="circle"
					>
						优先扣除积分，10积分=1元
					</sar-checkbox>
				</view>
				<view style="margin-top: 120rpx">
					<sar-button :loading="payLoading" @click="doPay" :background="$color" round>支付</sar-button>
				</view>
			</view>
			<sar-toast-agent />
			<sar-dialog-agent />
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { toast, dialog } from 'sard-uniapp';
import { doPayFun } from '@/utils/pay';
import { payApi } from '@/api/pay';
import router from '@/utils/router';
import { userStores } from '@/stores';
import { onShow } from '@dcloudio/uni-app';

const store = userStores();
const isLang = ref(store.userInfo.is_lang);

const point = ref(0);
const jifenChecked = ref(false);
const getPoint = async()=>{
	const res = await store.getUserInfo();
	if(res){
		point.value = res.all_point;
	}
}

const list = [
	{
		label: '7天',
		value: 7,
		money: 1,
		type: 1
	},
	{
		label: '30天',
		value: 30,
		money: 3,
		type: 2
	},
	{
		label: '90天',
		value: 90,
		money: 7,
		type: 3
	},
	{
		label: '180天',
		value: 180,
		money: 13,
		type: 4
	},
	{
		label: '365天',
		value: 365,
		money: 20,
		type: 5
	},
	{
		label: '无限期',
		value: -1,
		money: 36,
		type: 6
	}
];

const checkedKey = ref(0);
const selectItem = (index: number) => {
	checkedKey.value = index;
};

const payLoading = ref(false);
const doPay = async () => {
	if (isLang.value == 2) {
		//永久账号
		dialog.alert({
			title: '提示',
			message: '您已是永久使用权限，无需任务支付。',
			buttonType: 'round'
		});

		return false;
	}

	try {
		payLoading.value = true;
		toast.loading('支付中');
		const selectVal = list[checkedKey.value];
		
		const param = {
			goods_name: '续费' + selectVal.label + '，支付' + selectVal.money + '元。',
			amount_fee: selectVal.money,
			goods_type: selectVal.type,
			is_point:jifenChecked.value
		};

		const res = await payApi.sendPay({ form: param });
		if (res) {
			if(res.is_pay > 0){
				const payResult = await doPayFun(res);
				if (payResult) {
					//支付成功
					toast.success('支付成功', {
						duration: 1500
					});
					setTimeout(() => {
						router.navigateTo({
							url: '/sub-pages/pay/success'
						});
					}, 1500);
				} else {
					//支付失败
					payApi.cancelPay(res.pay_record_id);
					toast.fail('取消支付', {
						duration: 1500
					});
				}
			}else{
				//支付成功
				toast.success('支付成功', {
					duration: 1500
				});
				setTimeout(() => {
					router.navigateTo({
						url: '/sub-pages/pay/success'
					});
				}, 1500);
			}			
		}
	} catch (error) {
	} finally {
		toast.hide();
		payLoading.value = false;
	}
};

onShow(()=>{
	getPoint();
})
</script>

<style scoped lang="scss">
.img-back {
	width: 100%;
	height: 100vh;
	position: absolute;
	left: 0;
	top: 0;
	filter: blur(2px);
	z-index: 1;
}
.head-box {
	width: 100%;
	height: 360rpx;
}
.pay-img {
	width: 100%;
	height: 550rpx;
	position: fixed;
	left: 0;
	top: 0;
	z-index: 9;
}
.pay-box {
	width: 100%;
	height: auto;
	padding: 48rpx 0;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 36rpx;
	&-item {
		width: 45%;
		height: 100rpx;
		box-sizing: border-box;
		background: #ffece8;
		color: rgba(81, 90, 110, 0.7);
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-radius: 7px;
		overflow: hidden;
		font-weight: 800;
		&-day {
			width: 60%;
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
		}
		&-money {
			width: 40%;
			height: 100%;
			background: #dc6a55;
			color: #fff;
			display: flex;
			justify-content: center;
			align-items: center;
			box-sizing: border-box;
			border-left: 1px dashed #fff;
		}
	}
	&-item-active {
		background: rgba(250, 97, 2, 0.7);
		color: #fff;
	}
}
</style>

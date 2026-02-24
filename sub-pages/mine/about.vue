<template>
	<view class="safe-bottom">
		<view class="label-box flex flex-start color-main text-font-1000 text-md text-indent">
			平台主题
		</view>
		<view class="px-30 py-20 text-indent text-sm color-666">
			为解决外卖配送中 <text class="color-error">
				“地址难寻、耗时找路”
			</text> 的痛点，一款专为外卖人员打造的地址指引小程序应运而生，精准适配配送场景，助力<text class="color-error">提升配送效率</text>。
		</view>
		<view class="label-box flex flex-start color-main text-font-1000 text-md text-indent">
			核心亮点
		</view>
		<view class="px-30 py-20 text-indent text-sm color-666">
			该小程序核心功能聚焦外卖人员的实际需求，主打<text class="color-error">地址精准指引服务，整合详细路线导航，清晰标注楼栋、单元、电梯位置</text>等易遗漏细节，彻底改变以往依赖模糊定位反复沟通的困境。同时，支持外卖人员上传实时位置信息，发布后的地址将同步展示给平台所有配送人员，实现<text class="color-error">位置信息共享</text>。
		</view>
		<view class="label-box flex flex-start color-main text-font-1000 text-md text-indent">
			追求极致
		</view>
		<view class="px-30 py-20 text-indent text-sm color-666">
			无论是小区深处、写字楼盲区，还是城中村复杂巷道，配送人员均可通过小程序快速获取精准指引，无需额外问路、反复核对，极大缩短了找路耗时，有效提升配送时效，降低配送延误率，为外卖人员节省宝贵时间，让<text class="color-error">配送服务更高效、更便捷</text>。
		</view>
		<view class="label-box flex flex-start color-main text-font-1000 text-md text-indent">
			鸣谢
		</view>
		<view class="px-30 py-20 text-indent text-sm color-666">
			非常感谢大家一直以来的支持与鼓励，每一份认可都让我倍感温暖，也更有动力前行。未来我会继续用心打磨、不断优化，把事情做得更细致、更完善，不辜负大家的信任与期待。
		</view>
		<view class="flex" style="width: 80%;margin: 30rpx 10%;">
			<sar-button :loading="payLoading" @click="doPay" :background="$color" round>支持开发者¥1</sar-button>
		</view>
		<sar-toast-agent />
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { doPayFun } from '@/utils/pay';
import { payApi } from '@/api/pay';
import { toast } from 'sard-uniapp';
import router from '@/utils/router';

const payLoading = ref(false);
const doPay = async()=>{
	try {
		payLoading.value = true;
		toast.loading('支付中');

		let param = {
			goods_name: '支持开发者¥1',
			amount_fee: 1,
			goods_type: 7
		};

		const res = await payApi.sendPay({ form: param });
		if (res) {
			const payResult = await doPayFun(res);
			if (payResult) {
				//支付成功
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
		}
	} catch (error) {
	} finally {
		toast.hide();
		payLoading.value = false;
	}
}
</script>

<style scoped>
.label-box{
	width: 100%;
	height: 70rpx;
	background: rgba(252,153,25,0.3);
}
</style>
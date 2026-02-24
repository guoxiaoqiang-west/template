<template>
	<view class="u-page">
		<sar-result 
			root-style="padding:80rpx 0;"
			status="success" 
			title="成功" 
			description="支付成功">
		</sar-result>
		<sar-button 
			:background="$color"
			round
			@click="doBack"
		>返回
		</sar-button>
	</view>
</template>

<script setup>
import router from '@/utils/router';

const doBack = ()=>{
	uni.navigateBack();
}
</script>

<style>
</style>
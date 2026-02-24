<template>
	<view class="lottery-body">
		<view class="grid-box">
			<view v-for="item in grids" :key="item" class="grid-item">
				<view v-if="item > -1" :class="['prize-item', { active: item === activeIndex }]">
					<view class="prize-icon">
						<sar-icon family="demo-icons" :name="prizes[item]?.icon" :color="prizes[item]?.color" />
					</view>
					<view class="prize-name">{{ prizes[item]?.name }}</view>
				</view>
				<view v-else class="play-btn" @click="doPlay()">点我抽奖</view>
			</view>
		</view>
		
		<view class="grid-text">
			<view class="grid-text-box">
				您今天免费次数：<text class="grid-text-box-text">{{freeNum}}</text>
			</view>
			<view class="grid-text-box">
				您的总积分：<text class="grid-text-box-text">{{pointNum}}</text>
			</view>
		</view>
		
		<!-- 抽奖结果-->
		<sar-dialog v-model:visible="dialogVisible" :show-cancel="false" confirm-text="收下" :confirm-props="{background:$color}">
			<view v-if="winningPrize" class="dialog-prize">
				<view class="dialog-prize-icon">
					<sar-icon family="demo-icons" :name="winningPrize.icon" :color="winningPrize.color"/>
				</view>
				<view class="dialog-prize-title">
					<text>{{winningPrize.value ? '恭喜你抽中' : '很遗憾~'}}</text>
					<text class="dialog-prize-name">“{{ winningPrize.name }}”</text>
				</view>
			</view>
		</sar-dialog>
		
		<!-- 剩余次数不足 -->
		<sar-dialog 
			v-model:visible="lotteryVisible" 
			:show-cancel="lotteryType == 1 ? true : false" 
			confirm-text="确定" 
			:confirm-props="{background:$color}"
			@confirm="doConfirm"
		>
			<view  class="dialog-prize">
				<view class="dialog-prize-icon">
					<sar-icon family="demo-icons" name="xiexiecanyu1" color="#8dc63f"/>
				</view>
				<view class="dialog-prize-title">
					<text>{{lotteryType == 1 ? '免费次数已用完，是否消耗1积分进行？' : '积分已不足~'}}</text>
				</view>
			</view>
		</sar-dialog>
		
	</view>
</template>

<script setup lang="ts">
import { useLuckyGrid } from 'sard-uniapp';
import { onMounted, ref } from 'vue';
import { getPrizesApi, getPrizeApi, type Prize } from '@/utils/lottery';
import { userStores } from '@/stores';
import { onShow } from '@dcloudio/uni-app';
import { pointApi } from '@/api/point';

const store = userStores();
const freeNum = ref(0);
const pointNum = ref(0);

const lotteryVisible = ref(false);
const lotteryType = ref(2);
const doConfirm = async ()=>{
	if(lotteryType.value == 1){
		//消耗积分抽奖
		const res = await pointApi.doSub(1,'商城抽奖：消耗1积分进行抽奖。');
		if(res){
			await getUserInfo();
			onPlay();
		}
	}
}

//判断抽奖模式
const checkLottery = ()=>{
	if(freeNum.value === 0){
		lotteryType.value = 1;
		//免费不足
		if(pointNum.value === 0){
			//积分不足
			lotteryType.value = 2;				
		}else{
			lotteryType.value = 1;
		}
		
		return false;
	}
	
	return true;
}

const prizes = ref<Prize[]>([]);
const winningPrize = ref<Prize>();
const dialogVisible = ref(false);

const { grids, activeIndex, play, stop, pause } = useLuckyGrid({
	complete: async (index) => {
		//如果为免费次数
		if(lotteryType.value == 2){
			--freeNum.value;
			await setUserInfo();
		}
		
		winningPrize.value = prizes.value[index];
		dialogVisible.value = true;
		if(winningPrize.value.value){
			//抽中积分
			const res = await pointApi.doAdd(winningPrize.value.value,`商城抽奖：恭喜您获得${winningPrize.value.name}`);
			if(res){
				await getUserInfo();
			}
		}
	}
});

//点击抽奖
const doPlay = ()=>{
	const isLottery = checkLottery();
	if(isLottery){
		onPlay();
	}else{
		lotteryVisible.value = true;
		return ;
	}
}
const onPlay = () => {
	play();
	getPrizeApi(8)
		.then((prize) => {
			stop(prizes.value.findIndex((item) => item.id === prize.id));
		})
		.catch(() => pause());
};

const getUserInfo = async ()=>{
	const res = await store.getUserInfo();
	if(res){
		freeNum.value = res.free;
		pointNum.value = res.all_point;
	}
}

const setUserInfo = async ()=>{
	store.updateUserInfo({
		free:freeNum.value
	}).then(()=>{
		getUserInfo();
	});	
}

onShow(()=>{
	getUserInfo();
})

onMounted(() => {
	getPrizesApi(8).then((res) => {
		prizes.value = res;
	});
});
</script>

<style lang="scss" scoped>
.lottery-body{
	width: 100%;
	height: 100vh;
	background-image: url('https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/lottery.png');
	background-size: cover;
	background-position: center;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
}
.grid-box {
	box-sizing: border-box;
	display: flex;
	flex-wrap: wrap;
	width: 90%;
	height: 660rpx;
	padding: 10rpx;
	border: 10rpx solid #ffddcf;
	border-radius: 32rpx;
	background-color: #fffbef;
}
.grid-item {
	box-sizing: border-box;
	width: 33.3333%;
	padding: 10rpx;
}
.prize-item {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 100%;
	border-radius: 24rpx;
	background-color: #fff0cb;
	border: 2rpx solid rgba(0, 0, 0, 0.02);
	box-shadow: inset 0 -6rpx 0 rgba(0, 0, 0, 0.1);

	&.active {
		background-color: #ffd166;
	}
}
.prize-icon {
	font-size: 72rpx;
	line-height: 1;
	text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.2);
}
.prize-name {
	margin-top: 20rpx;
	font-weight: 500;
	font-size: 22rpx;
	color: #eb7e50;
	line-height: 32rpx;
}
.play-btn {
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 100%;
	border-radius: 24rpx;
	font-weight: 500;
	color: #fff;
	background-color: #f02020;
	box-shadow: inset 0 -6rpx 0 rgba(0, 0, 0, 0.2);
	cursor: pointer;
}

.dialog-prize {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-direction: column;
	margin: 60rpx 0;
}
.dialog-prize-icon {
	font-size: 160rpx;
	text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
}
.dialog-prize-title {
	margin-top: 32rpx;
	font-size: 32rpx;
	line-height: 32rpx;
}
.dialog-prize-name {
	color: #eb7e50;
	font-weight: 600;
}
.grid-text{
	width: 90%;
	height: 260rpx;
	margin-top: 20rpx;
	&-box{
		width: 100%;
		height: 130rpx;
		font-size: 36rpx;
		font-weight: bold;
		color: #eb7e50;
		display: flex;
		align-items: center;
		justify-content: center;
		&-text{
			color: #f02020;
			font-size: 40rpx;
		}
	}
}
</style>

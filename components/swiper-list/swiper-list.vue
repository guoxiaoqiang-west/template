<template>
	<view style="position: relative">
		<swiper v-bind:style="swiperStyle" :current="current" @change="currentChange" autoplay :interval="transition">
			<swiper-item class="slide" v-for="(item,index) in list" :key="index" @click="previewImg">
				<image class="slide-img" :src="item"></image>
			</swiper-item>
		</swiper>
		<sar-swiper-dot 
			root-style="--sar-swiper-dot-active-bg:#1cbbb4;--sar-swiper-dot-bar-active-size:48rpx;" 
			:current="current" 
			:type="type"   
			:total="list.length" />
	</view>
</template>

<script lang="ts" setup>
import { ref , computed , defineProps} from 'vue';
import SwiperDot from 'sard-uniapp/components/swiper-dot/swiper-dot.vue';
import { type SwiperDotProps } from 'sard-uniapp';

const props = defineProps({
	list:{
		type:Array,
		default:[],
		required:true
	},
	transition:{
		type:Number,
		default:3000
	},
	height:{
		type:Number,
		default:300
	},
	priview:{
		type:Boolean,
		default:true
	}
})

const swiperStyle = computed(()=>{
	const height = props.height;
	return `height:${height}rpx;`;
})

const current = ref(0);
const type = ref<SwiperDotProps['type']>('dot-bar');
const currentChange = (res)=>{
	current.value = res.target.current || 0;
}

const previewImg = () => {
	if(props.priview){
		// 预览图片
		uni.previewImage({
			urls: props.list,
			longPressActions: {
				itemList: ['发送给朋友', '保存图片', '收藏'],
				success: function (data) {
					console.log('选中了第' + (data.tapIndex + 1) + '个按钮,第' + (data.index + 1) + '张图片');
				},
				fail: function (err) {
					console.log(err.errMsg);
				}
			}
		});
	}	
};

</script>

<style>
.slide {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}
.slide-img{
	width: 100%;
	height: 100%;
}
</style>
<template>
	<view class="safe-bottom">
		<sar-search
			placeholder="请输入城市关键词"
			:background="$color"
			input-background="var(--sar-white)"
			input-color="var(--sar-black)"
			shape="round"
			v-model="keywords"
		></sar-search>
		<sar-tree
			ref="treeRef" 
			:data="treeData" 
			:accordion="true"
			single-selectable
			leaf-only
			@select="onSelect"
			:current ="defaultCheckedKeys"
			:default-expanded-keys="defaultExpandedKeys"
			:node-keys="{ title: 'name', key: 'value' }" />
			
		<view class="add-btn bg-color-primary" @click="doSelect">
			提交
		</view>
		<sar-back-top
			:scroll-top="scrollTop"
			@click="onClick"
			bottom="240rpx"
			root-style="--sar-back-top-bg:#1cbbb4;"
		/>
		<sar-toast-agent />
	</view>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue';
import { type TreeExpose, type TreeStateNode, usePageBackTop, toast } from 'sard-uniapp';
import { userStores } from '@/stores';
import { onPullDownRefresh, onPageScroll } from '@dcloudio/uni-app';
import emitter from '@/utils/mitt';
import { city } from '@/common/city.ts';
import { onLoad } from '@dcloudio/uni-app';

const { scrollTop, onClick } = usePageBackTop();
onPageScroll(() => void 0);

const userStore = userStores();

const keywords = ref('');
const treeRef = ref<TreeExpose>()

watch(keywords, () => {
  treeRef.value?.filter(keywords.value)
})

const defaultCheckedKeys = ref(18);
const defaultExpandedKeys = ref([17]);

const treeData = city;

//默认展开省级
const selectCheckedParent = reactive({
	name:null,
	value:null
});

//默认展开市级
const selectCheckedKeys = reactive({
	name:null,
	value:null
});


const onSelect = (key: number | string, node: TreeStateNode)=>{
	selectCheckedKeys.value = key;
	selectCheckedKeys.name = node.title;
	
	selectCheckedParent.value = node.parent.key;
	selectCheckedParent.name = node.parent.title;
}

const doSelect = ()=>{
	emitter.emit('onCity',{province_name:selectCheckedParent.name,city_name:selectCheckedKeys.name});
	setTimeout(()=>{
		uni.navigateBack();
	},500)
}

onLoad((options:{province:string,city:string})=>{
	selectCheckedParent.name = options.province || '山西省';
	
	let parent = city.find((e)=>e.name == selectCheckedParent.name);
	
	selectCheckedParent.value = parent.value;
	defaultExpandedKeys.value = [parent.value];	
	selectCheckedKeys.name = options.city || '太原市';
	
	let child = parent.children.find((e)=>e.name == selectCheckedKeys.name);
	
	selectCheckedKeys.value = child.value;	
	defaultCheckedKeys.value = child.value;
})
</script>

<style lang="scss">
.sar-button {
	color: #fff !important;
}
.add-btn{
	width: 96rpx;
	height: 96rpx;
	position: fixed;
	right: 48rpx;
	bottom: 360rpx;
	border-radius: 50%;
	display: flex;
	justify-content: center;
	align-items: center;
	color: #fff;
}
</style>

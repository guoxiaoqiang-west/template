<template>
	<uploader
		:list="fileData"
		:accept="props.accept"
		:multiple="props.multiple"
		:max-duration="props.duration"
		:max-count="props.count"
		:disabled="props.disabled"
		:readonly="props.readonly"
		@success="uploadSuccess"
		@remove="uploadRemove"
		@before="uploadBefore"
	></uploader>
</template>

<script lang="ts" setup>
import { ref , computed } from 'vue';
import { Uploader } from '@/components/upload-page/uploader.vue'
	
const emits = defineEmits(['upload','before']);
const props = defineProps({
	data:{
		type: [String,Array],
	},
	accept:{
		type:Array,
		default:['image','video']
	},
	multiple:{
		type:Boolean,
		default:false
	},
	duration:{
		type:Number,
		default:20
	},
	disabled:{
		type:Boolean,
		default:false
	},
	readonly:{
		type:Boolean,
		default:false
	},
	count:{
		type:Number,
		default:9
	}
})

const fileData = computed({
	get(){
		let files = [];
		if(!Array.isArray(props.data)){
			if(props.data){
				files.push({url:props.data});
			}
		}else{
			if(props.data.length > 0){
				files = props.data.map((item) => {
					return {url:item};
				});
			}
		}
		
		return files;
	},
	set(newValue){
		if(Array.isArray(props.data)){
			emits('upload',newValue.map(file => file.url));
		}else{
			emits('upload',newValue.length > 0 ? newValue[0].url : null);
		}	
	}
})

const uploadSuccess = (url) => {
	if(Array.isArray(props.data)){
		fileData.value = [...fileData.value, { url: url }];
	}else{
		let arr = [];
		arr.push({ url: url });
		fileData.value = arr;
	}
};

const uploadBefore = ()=>{
	emits('before');
}

const uploadRemove = (index: number) => {
	let arr = fileData.value;
	arr.splice(index,1);
	fileData.value = arr;
};

</script>
<template>
	<sar-upload
		root-style="--sar-upload-preview-width:140rpx;--sar-upload-preview-height:140rpx;--sar-upload-select-width: 140rpx;
  --sar-upload-select-height: 140rpx;"
		v-model="props.list"
		:accept="props.accept"
		:multiple="props.multiple"
		:max-duration="props.duration"
		:max-count="props.count"
		:max-size="fileSize"
		:disabled="props.disabled"
		:readonly="props.readonly"
		:before-choose="beforeChoose"
		:before-read="beforeRead"
		:over-size="overSize"
		:after-read="afterRead"
		@remove="remove"
		:validate-event="false"
	/>
	<sar-toast-agent />
</template>

<script lang="ts" setup>
import { ref, nextTick, computed } from 'vue';
import { toast, UploadFileItem, UploadSelectOptions, type UploadFile } from 'sard-uniapp';
import { systemApi } from '@/api/system';
import { uploadFile } from '@/utils/upload';

const emits = defineEmits(['success', 'remove','before']);
const props = defineProps({
	list: {
		type: Array,
		default: []
	},
	accept: {
		type: Array,
		default: ['image', 'video']
	},
	multiple: {
		type: Boolean,
		default: false
	},
	duration: {
		type: Number,
		default: 20
	},
	disabled: {
		type: Boolean,
		default: false
	},
	readonly: {
		type: Boolean,
		default: false
	},
	count: {
		type: Number,
		default: 9
	}
});

const fileSize = ref(5 * 1024 * 1024);

//选择前回调
const beforeChoose = (fileList, next) => {
	emits('before', true);
	next(true);
};

//读取前
const beforeRead = (file: UploadFile) => {
	if (file.type === 'image') {
		fileSize.value = 5 * 1024 * 1024;
	} else if (file.type === 'video') {
		fileSize.value = 20 * 1024 * 1024;
	}

	return true;
};

//文件大小超出
const overSize = (fileItem) => {
	const size = fileSize.value / (1024 * 1024);
	toast.fail(`文件大小超出${size}M`);
};

//读取后回调
const afterRead = async (fileItem: UploadFileItem) => {
	fileItem.status = 'uploading';
	fileItem.message = '正在上传';
	
	try{
		const res = await uploadFile(fileItem.file.path);
		fileItem.status = 'success';
		fileItem.message = '上传成功';
		
		emits('success',res);
	}catch(err){
		fileItem.status = 'fail';
		fileItem.message = '上传失败';
		console.log(err);
	}
};

//删除后回调
const remove = (index, item) => {
	emits('remove', index);
};
</script>

<style></style>

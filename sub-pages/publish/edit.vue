<template>
	<view class="safe-bottom">
		<sar-form ref="formRef" :model="form" label-width="140rpx">
			<sar-form-item label="所在城市">
				<sar-input inlaid v-model="areaInfo" readonly placeholder="请输入地址名称" />
			</sar-form-item>
			<sar-form-item label="详细地址">
				<sar-input inlaid v-model="form.address" readonly placeholder="请输入详细地址" />
			</sar-form-item>
			<sar-form-item label="类型" required name="type">
				<sar-picker-input
					v-model="form.type"
					title="类型选择"
					placeholder="请选择类型"
					:columns="typeColumns"
				/>
			</sar-form-item>
			<sar-form-item label="名称" required name="title">
				<sar-input inlaid v-model="form.title" placeholder="请输入地址名称" />
			</sar-form-item>
			<sar-form-item label="补充信息">
				<sar-input inlaid v-model="form.alias" placeholder="请输入楼号、单元号" />
			</sar-form-item>
			<sar-form-item label="图像" required name="media">
				<upload-page :data="form.media" :multiple="true" @upload="uploadSuccess"></upload-page>
			</sar-form-item>
			<sar-form-item label="备注">
				<sar-input
					v-model="form.remark"
					showCount
					clearable
					placeholder="比如：电动车是否可以进入，是否有电梯..."
					type="textarea"
				/>
			</sar-form-item>
		</sar-form>
		<view class="my-30 mx-30">
			<sar-button :loading="deleteLoading" @click="getLocations" theme="warning" round>重新获取位置信息</sar-button>
			<sar-button
				:loading="submitLoading"
				@click="submit"
				:background="$color"
				root-style="margin:20rpx 0;"
				round
			>
				提交
			</sar-button>
			<sar-button :loading="deleteLoading" @click="deleteDo" background="#fa3534" round>删除</sar-button>
		</view>
		<sar-toast-agent />
		<sar-dialog-agent />
	</view>
</template>

<script lang="ts" setup>
import { ref, reactive, computed } from 'vue';
import { toast, type FormExpose, type FieldValidateError, dialog } from 'sard-uniapp';
import UploadPage from '@/components/upload-page/upload-page.vue';
import router from '@/utils/router';
import { onLoad } from '@dcloudio/uni-app';
import { addressApi } from '@/api/address';
import emitter from '@/utils/mitt';
import { requestShow } from '@/utils/utils';
import {getLocation} from "@/utils/maps";

enum EType {
	'1',
	'2'
}

interface IForm {
	id: number;
	type: EType;
	title: string;
	province: string;
	city: string;
	address: string;
	media: string[];
	remark: string;
	alias: string;
}

const form = reactive<IForm>({
	id: 0,
	type: null,
	title: null,
	province: '山西省',
	city: null,
	address: null,
	media: [],
	remark: null,
	alias: null
});

const typeColumns = [
	{
		value: '0',
		label: '小区'
	},
	{
		value: '1',
		label: '商户'
	}
];

const areaInfo = ref(null);
const submitLoading = ref(false);
const deleteLoading = ref(false);
const formRef = ref<FormExpose>();

const uploadSuccess = (file: string[]) => {
	form.media = file;
};

const getDetail = async () => {
	const res = await addressApi.detail(form.id);
	if (res) {
		form.type = res.type;
		form.title = res.title;
		form.province = res.province;
		form.city = res.city;
		form.address = res.address;
		form.media = res.media;
		form.remark = res.remark;
		form.alias = res.alias;

		areaInfo.value = res.province + res.city;
	}
};

const submit = async () => {
	try {
		await formRef.value.validate();
		submitLoading.value = true;
		const res = await addressApi.edit({ form: form });
		if (res) {
			await requestShow();
			emitter.emit('refreshAddress');
			router.switchTab({
				url: '/pages/publish/index'
			});
		}
	} finally {
		submitLoading.value = false;
	}
};

const deleteDo = () => {
	try{
		deleteLoading.value = true;
		dialog.confirm({
			title: '提示',
			message: '确定删除？',
			onConfirm: async () => {
				const res = await addressApi.delete(form.id);
				if(res){
					await requestShow();
					emitter.emit('refreshAddress');
					router.switchTab({
						url:"/pages/publish/index"
					})
				}
			}
		});
	}finally{
		deleteLoading.value = false;
	}
};

//获取地理位置信息
const getLocations = async ()=>{
	const localtions = await getLocation();
	if(localtions){
		form.lat = localtions.latitude;
		form.lng = localtions.longitude;
		
		const res = await addressApi.getAddressBylat({form:localtions});
		if(res){
			await requestShow('获取实时位置','loading',1000);
			
			form.province = res.province;
			form.city = res.city;
			form.address = res.address;
			areaInfo.value = res.province + res.city;
		}
	}
}

onLoad(async (options) => {
	form.id = options.id ?? 0;
	await getDetail();
});
</script>

<style></style>

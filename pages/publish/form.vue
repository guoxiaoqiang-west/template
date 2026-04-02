<template>
	<view class="safe-bottom">
		<view class="fixed-b z-9999 u-bg-white">
			<ren-customer-navigator></ren-customer-navigator>
		</view>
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
					:readonly="!isLogin"
				/>
			</sar-form-item>
			<sar-form-item label="名称" required name="title">
				<sar-input :readonly="!isLogin" inlaid v-model="form.title" placeholder="请输入地址名称" />
			</sar-form-item>
			<sar-form-item label="补充信息">
				<sar-input :readonly="!isLogin" inlaid v-model="form.alias" placeholder="请输入楼号、单元号" />
			</sar-form-item>
			<sar-form-item label="图像" required name="media">
				<upload-page
					:data="form.media"
					:multiple="true"
					@upload="uploadSuccess"
					@before="uploadBefore"
					:readonly="!isLogin"
				></upload-page>
			</sar-form-item>
			<sar-form-item label="备注">
				<sar-input
					:readonly="!isLogin"
					v-model="form.remark"
					showCount
					clearable
					placeholder="比如：电动车是否可以进入，是否有电梯..."
					type="textarea"
				/>
			</sar-form-item>
		</sar-form>
		<view class="my-30 mx-30" v-if="isLogin">
			<sar-button :loading="submitLoading" @click="submit" :background="$color" round>提交</sar-button>
		</view>
		<sar-toast-agent />
	</view>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted, nextTick } from 'vue';
import { toast, type FormExpose, type FieldValidateError } from 'sard-uniapp';
import UploadPage from '@/components/upload-page/upload-page.vue';
import router from '@/utils/router';
import { onLoad, onShow, onHide } from '@dcloudio/uni-app';
import { addressApi } from '@/api/address';
import emitter from '@/utils/mitt';
import {getLocation} from "@/utils/maps";
import { requestShow } from '@/utils/utils';
import { userStores } from '@/stores';
import auth from '@/utils/auth';

enum EType {
	'1',
	'2'
}

interface IForm {
	type: EType;
	title: string;
	province: string;
	city: string;
	address:string;
	media: string[];
	remark: string;
	lat:string;
	lng:string;
	alias:string;
}

const form = reactive<IForm>({
	type: null,
	title: null,
	province: '山西省',
	city:null,
	address:null,
	media: [],
	remark: null,
	alias:null,
	lat:null,
	lng:null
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

const store = userStores();
const areaInfo = ref(null);
const submitLoading = ref(false);
const formRef = ref<FormExpose>();
const isUpload = ref(false);

const uploadBefore = ()=>{
	isUpload.value = true;
}

const uploadSuccess = (file:string[])=>{
	form.media = file;
	isUpload.value = false;
}

const formInit = async()=>{
	form.type = null;
	form.title = null;
	form.province = '山西省';
	form.city = null;
	form.address = null;
	form.media = [];
	form.remark = null;
	form.alias = null;
	form.lat = null;
	form.lng = null;
	
	isUpload.value = false;
	await formRef.value.clearValidate();
}

const submit = async () => {
	try {
		await formRef.value.validate();
		submitLoading.value = true;
		const res = await addressApi.add({form:form});
		if(res){
			await requestShow();
			emitter.emit('refreshAddress');
			router.switchTab({
				url:"/pages/publish/index"
			})
		}
	}  finally {
		submitLoading.value = false;
	}
};

//获取地理位置信息
const getLocations = async ()=>{
	submitLoading.value = true;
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
			submitLoading.value = false;
		}
	}
}

const isLogin = ref(false);
onShow(async ()=>{
	//判断当前是否登录
	isLogin.value = auth.getLoginStatus();
	  
	if(isLogin.value && !isUpload.value){
		await nextTick();
		formInit();
		getLocations();
	}
})
</script>

<style>
.sar-popout{
	padding-bottom: 180rpx !important;
}
</style>
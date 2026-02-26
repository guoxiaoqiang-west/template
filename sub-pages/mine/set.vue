<template>
	<view class="safe-bottom">
		<sar-form ref="formRef" :model="form" label-width="130rpx">
			<sar-form-item label="昵称" required name="nickname">
				<sar-input inlaid v-model="form.nickname" placeholder="请输入昵称" />
			</sar-form-item>
			<sar-form-item label="头像" required name="avatar">
				<upload-page
					:data="form.avatar"
					:multiple="false"
					@upload="uploadSuccess"
				></upload-page>
			</sar-form-item>
			<sar-form-item label="常驻城市" required name="area">
				<sar-popout-input
					v-model="form.area"
					placeholder="请选择常驻城市"
					@click="dumpCity"
				/>
			</sar-form-item>
			<sar-form-item label="使用期限">
				<sar-input inlaid v-model="form.die_time" placeholder="请输入注册日期" readonly />
			</sar-form-item>
			<sar-form-item label="注册日期">
				<sar-input inlaid v-model="form.create_time" placeholder="请输入注册日期" readonly />
			</sar-form-item>
		</sar-form>
		<view class="my-30 mx-30">
			<sar-button :loading="submitLoading" @click="submit" :background="$color" round>提交</sar-button>
		</view>
		<sar-toast-agent />
	</view>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import { toast, type FormRules, type FormExpose, type FieldValidateError } from 'sard-uniapp';
import UploadPage from '@/components/upload-page/upload-page.vue';
import emitter from '@/utils/mitt';
import router from '@/utils/router';
import { userStores } from '@/stores';
import { userApi } from '@/api/user';

const stores = userStores();

interface IForm {
	nickname: string;
	avatar: string;
	create_time: string;
	province:string;
	city:string;
	area:string;
	die_time:string;
}

const form = ref<IForm>({
	nickname: null,
	avatar: null,
	province:null,
	city:null,
	area: null,
	create_time: null,
	die_time:null
});

const getUserInfo = async ()=>{
	form.value = await stores.getUserInfo();
	form.value.area = form.value.province + form.value.city;
}

const dumpCity = ()=>{
	const [province,city] = [form.value.province,form.value.city];
	
	router.navigateTo({
		url:`/sub-pages/mine/city?province=${province}&city=${city}`
	});
}

const submitLoading = ref(false);
const formRef = ref<FormExpose>();

const uploadSuccess = (file:string) => {
	form.value.avatar = file;
};

const submit = async () => {
	try {
		await formRef.value.validate();
		submitLoading.value = true;
		const res = await userApi.setUserInfo({form:form.value});
		if(res){
			toast.success('编辑成功');
			emitter.emit('refreshAddress');
			router.switchTab({
				url:"/pages/mine/index"
			})
		}
	} catch (error) {
		toast.fail('请完善表单信息');
	} finally {
		submitLoading.value = false;
	}
};

const doCity = (data)=>{
	form.value.province = data.province_name;
	form.value.city = data.city_name;
	form.value.area = data.province_name + data.city_name;
}

onMounted(()=>{
	getUserInfo();
	emitter.on('onCity',doCity);
})

onUnmounted(()=>{
	emitter.off('onCity');
})

</script>

<style></style>

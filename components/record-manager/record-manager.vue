<template>
	<sar-popout title="录音" v-model:visible="show" :show-confirm="false" :show-close="false">
		<sound-recording
			:maximum ="duration"
			:format = "format"
			@cancel="closeVoice"
			@confirm="doConfirm"
			ref="soundRef"
		 />
	</sar-popout>
</template>

<script lang="ts" setup>
import { ref, defineProps } from 'vue';
import Popout from 'sard-uniapp/components/popout/popout.vue';
import soundRecording from '@/components/sound-recording/sound-recording.vue'

const props = defineProps({
	duration: {
		type: Number,
		default: 10000
	},
	format: {
		type: String,
		default: 'voice'
	}
});

const soundRef = ref(null);
const show = ref(false);
const showVoice = () => {
	show.value = true;
	soundRef.value?.reset();
};

const closeVoice = () => {
	show.value = false;
};

const emit = defineEmits(['success']);
const doConfirm = (res:string)=>{
	emit('success',res);
}

defineExpose({
	showVoice,
	closeVoice
})
</script>

<style></style>
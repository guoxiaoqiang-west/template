import { http } from '@/utils/http';

export const systemApi = {
	upload:(data:any)=>{
		return http({
			url: 'System/upload',
			data
		})
	}
}
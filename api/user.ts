import { http } from '@/utils/http';

export const userApi =  {
	login:(data:any) => {
		return http({
			url: 'Common/doLoginByCode',
			data,
		})
	},
	getUserInfo:(data?:any) => {
		return http({
			url: 'System/getUserInfo',
			data,
		})
	},
	setUserInfo:(data?:any) => {
		return http({
			url: 'System/setUserInfo',
			data,
			showLoading:true,
			duration:1000
		})
	},
	logout:()=>{
		return http({
			url: 'Common/logout',
			showLoading:true,
			duration:1500
		})
	}
}
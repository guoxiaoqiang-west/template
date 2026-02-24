import { http } from '@/utils/http';

export const userApi =  {
	login:(data:any) => {
		return http({
			url: 'common/doLoginByCode',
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
			data
		})
	},
	logout:()=>{
		return http({
			url: 'System/logout'
		})
	}
}
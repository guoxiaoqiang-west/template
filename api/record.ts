import { http } from '@/utils/http';

export const recordApi = {
	list:(data:any)=>{
		return http({
			url: 'Record/list',
			data
		})
	},
	detail:(id:number)=>{
		return http({
			url: 'Record/detail',
			data:{
				id:id
			}
		})
	},
	douse:(id:number,type:number)=>{
		return http({
			url: 'Record/douse',
			data:{
				form:{
					id:id,
					type:type
				}
			},
			showLoading:true,
			duration:1000
		})
	}
}
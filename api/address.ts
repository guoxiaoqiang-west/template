import { http } from "@/utils/http";

export const addressApi = {
	list:(data:any)=>{
		return http({
			url: 'address/list',
			data,
		})
	},
	add:(data:any)=>{
		return http({
			url: 'address/add',
			data,
			showLoading:true
		})
	},
	getAddressBylat:(data:{lat:number,lng:number})=>{
		return http({
			url: 'address/getAddressBylat',
			data
		})
	},
	detail:(id:number)=>{
		return http({
			url: 'address/detail',
			data:{
				id:id
			}
		})
	},
	edit:(data:any)=>{
		return http({
			url: 'address/edit',
			data,
			showLoading:true
		})
	},
	delete:(id:number)=>{
		return http({
			url: 'address/delete',
			data:{
				id:id
			},
			showLoading:true
		})
	},
}
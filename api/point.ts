import { http } from "@/utils/http";

export const pointApi = {
	list:(data:any)=>{
		return http({
			url: 'point/list',
			data,
		})
	},
	doAdd:(point:number,remark:string)=>{
		return http({
			url: 'point/add',
			data:{
				form:{
					point:point,
					remark:remark
				}
			},
		})
	},
	doSub:(point:number,remark:string)=>{
		return http({
			url: 'point/sub',
			data:{
				form:{
					point:point,
					remark:remark
				}
			},
		})
	},
}
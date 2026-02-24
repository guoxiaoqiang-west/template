import { http } from '@/utils/http';

export const payApi =  {
	list:(data:any)=>{
		return http({
			url: 'pay/list',
			data,
		})
	},
	sendPay:(data:any) => {
		return http({
			url: 'pay/add',
			data,
		})
	},
	cancelPay:(id:number) => {
		return http({
			url: 'pay/cancel',
			data:{
				id:id
			},
		})
	},
}
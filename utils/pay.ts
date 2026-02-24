interface payParam {
	timeStamp:number;
	nonceStr:string;
	package:string;
	signType:string;
	paySign:string;
}

export function doPayFun(param:payParam):Promise<Boolean>{
	return new Promise((resolve,reject)=>{
		uni.requestPayment({
			provider: 'wxpay',
			timeStamp: param.timeStamp,
			nonceStr: param.nonceStr,
			package: param.package,
			signType: param.signType,
			paySign: param.paySign,
			success(res) {
				if (res.errMsg == 'requestPayment:ok') {
					resolve(true);
				} else {
					resolve(false);
				}
			},
			fail(e) {
				resolve(false);
			}
		})
	})
}
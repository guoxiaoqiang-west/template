const requestShow = (title = '请求成功',icon = 'success',duration = 1500)=>{
	console.log('requestShow');
	return new Promise((resolve,reject)=>{
		uni.showToast({
			title: title,
			icon:icon,
			duration:duration,
			mask: true // 遮罩层，防止点击穿透（推荐）
		})
		
		setTimeout(() => {
			resolve(true);
		}, duration)
	})
}

export {
	requestShow
}
//获取经纬度
const getLocation = () => {
	return new Promise((resolve,reject)=>{
		uni.getLocation({
			type: 'gcj02', //国测局坐标系（微信/高德/百度地图通用）
			//type: 'wgs84',
			success: (res) => {
				// 成功获取经纬度，赋值到data中
				resolve({
					latitude:res.latitude,
					longitude:res.longitude
				})
			},
			fail: (err) => {
				// 失败处理（如用户关闭定位、设备无GPS等）
				reject('获取位置失败：' + err.errMsg);
				console.log('获取位置失败：' + err.errMsg)
				// 常见错误码：1000(用户拒绝)、1001(系统错误)、1002(无权限)等
			}
		});
	})
}

interface IMap {
	latitude:number;
	longitude:number;
	name:string;
	address:string;
}

const map = (params:IMap)=>{
	try{
		uni.openLocation({
			latitude: params.latitude, // 示例：北京的纬度
			longitude: params.longitude, // 示例：北京的经度
			name: params.name,
			address: params.address,
			success() {
				
			},
			fail(err) {
				console.log(err);
				uni.showModal({
					title: '提示',
					content: '地图请求失败，请重新确认',
					showCancel:false,
					success: function (res) {
						if (res.confirm) {
							//console.log('用户点击确定');
						} else if (res.cancel) {
							//console.log('用户点击取消');
						}
					}
				})
			}
		});
	}catch(err){
		uni.showModal({
			title: '提示',
			content: '地图请求失败，请重新确认',
			showCancel:false,
			success: function (res) {
				if (res.confirm) {
					//console.log('用户点击确定');
				} else if (res.cancel) {
					//console.log('用户点击取消');
				}
			}
		})
	}
}

export {
	getLocation,
	map
}
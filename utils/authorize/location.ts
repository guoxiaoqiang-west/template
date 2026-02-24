export function locationAuthorize(){
	try {
		return new Promise((resolve,reject) => {
			// 请求用户获取位置信息
			uni.getSetting({
				success:(res) => {
					if(!res.authSetting['scope.userLocation']){
						uni.authorize({
							scope: 'scope.userLocation',
							success: () => {
								resolve(true);
							},
							fail: () => {
								uni.showModal({
									title: '提示',
									content: '您拒绝了位置权限申请，无法提交位置信息，是否重新申请？',
									success: (res) => {
										if (res.confirm) {
											// 引导用户到设置页面手动开启权限
											uni.openSetting({
												success: (settingRes) => {
													if (settingRes.authSetting['scope.userLocation']) {
														resolve(true);
													} else {
														resolve(false);
													}
												}
											});
										} else if (res.cancel) {
											resolve(false);
										}
									}
								});
							}
						});
					}else{
						resolve(true);
					}
				}
			});
		})
	} catch (error) {
		console.error('请求权限出错:', error);
	}
}

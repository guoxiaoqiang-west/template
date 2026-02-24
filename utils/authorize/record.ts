export function recordAuthorize(){
	try {
		return new Promise((resolve,reject) => {
			// 请求用户录音权限
			uni.getSetting({
				success:(res) => {
					if(!res.authSetting['scope.record']){
						uni.authorize({
							scope: 'scope.record',
							success: (res) => {
								resolve(true);
							},
							fail: () => {
								uni.showModal({
									title: '提示',
									content: '您拒绝了录音权限申请，某些功能将无法使用，是否重新申请？',
									success: (res) => {
										if (res.confirm) {
											// 引导用户到设置页面手动开启权限
											uni.openSetting({
												success: (settingRes) => {
													if (settingRes.authSetting['scope.record']) {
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

import { userStores } from "@/stores";
import router from '@/utils/router';

const baseURL = 'https://www.xishen.top';
//const baseURL = 'http://www.tp5.com/';
const projectName = 'fengbirds/member';

// 拦截器配置
const httpInterceptor = {
	// 拦截前触发
	invoke(options) {
		// 非 http 开头需拼接地址
		if (!options.url.startsWith('http')) {
			options.url = baseURL + '/' + projectName + '/' + options.url
		}

		if (options.method === undefined) {
			options.method = 'POST';
		}

		options.timeout = 6000
		// 添加请求头标识
		options.header = {

			...options.header,
		}

		// 添加 token 请求头标识
		const stores = userStores();
		options.header.TOKEN = stores.token || '';
		options.header.KEY = 'fengbirds';
		options.header.OPENID = stores.userInfo.openid;
	},
}

// 拦截 request 请求
uni.addInterceptor('request', httpInterceptor)

// 拦截 uploadFile 文件上传
uni.addInterceptor('uploadFile', httpInterceptor)


type Data<T> = {
	code : string
	msg : string
	data : T
}

//发起请求
const httpRequest = <T>(options) => {
	return new Promise<Data<T>>(async (resolve, reject) => {	
		if (options.showLoading) {
			uni.showLoading({
				title: '正在发起...',
				mask: true // 遮罩层，防止点击穿透（推荐）
			})
			
			const loadingDelay = new Promise(resolve => {
				setTimeout(() => {
					resolve()
				}, options.duration ? options.duration :1500)
			})
			
			loadingDelay.then(()=>{
				uni.request({
					...options,
					// 响应成功
					success(res) {
						if (res.statusCode === 200) {
							//请求成功
							if (res.data?.code === 200) {
								//响应成功
								resolve(res.data.data as Data<T>);
							} else if (res.data?.code === 502) {
								//登录失效
								const stores = userStores();
								stores.clearUserInfo();
								router.navigateTo({ url: '/pages/login' })
								reject(false)
							} else {
								//响应失败
								uni.showModal({
									title: '提示',
									content: '请求错误，请联系开发人员',
									confirmText: "再试一次",
									success: function (res) {
										if (res.confirm) {
											uni.showLoading({
												title: '请求中...'
											})
											setTimeout(() => {
												uni.hideLoading();
												httpRequest(options);
											}, 2000);
										} else if (res.cancel) {
												
										}
									}
								});
								
								console.error(res.data?.msg || '请求错误')
								reject(false)
							}
						} else {
							// 其他错误 -> 根据后端错误信息轻提示
							console.error((res.data as Data<T>).msg || '请求错误')
							uni.showModal({
								title: '提示',
								content: '请求错误，请联系开发人员',
								confirmText: "再试一次",
								success: function (res) {
									if (res.confirm) {
										uni.showLoading({
											title: '请求中...'
										})
										setTimeout(() => {
											uni.hideLoading();
											httpRequest(options);
										}, 2000);
									} else if (res.cancel) {
											
									}
								}
							});
							
							reject(false)
						}
					},
					// 响应失败
					fail(err) {
						uni.showModal({
							title: '提示',
							content: '网络错误',
							confirmText: "再试一次",
							success: function (res) {
								if (res.confirm) {
									uni.showLoading({
										title: '请求中...'
									})
									setTimeout(() => {
										uni.hideLoading();
										httpRequest(options);
									}, 2000);
								} else if (res.cancel) {
				
								}
							}
						});
				
						reject(false)
					},
					complete(){
						if (options.showLoading !== undefined && options.showLoading) {
							uni.hideLoading()
						}
					}
				})
			})
		}else{
			uni.request({
				...options,
				// 响应成功
				success(res) {
					if (res.statusCode === 200) {
						//请求成功
						if (res.data?.code === 200) {
							//响应成功
							resolve(res.data.data as Data<T>);
						} else if (res.data?.code === 502) {
							//登录失效
							const stores = userStores();
							stores.clearUserInfo()
							router.navigateTo({ url: '/pages/login' })
							reject(false)
						} else {
							//响应失败
							console.error(res.data?.msg || '请求错误')
							uni.showModal({
								title: '提示',
								content: '请求错误，请联系开发人员',
								confirmText: "再试一次",
								success: function (res) {
									if (res.confirm) {
										uni.showLoading({
											title: '请求中...'
										})
										setTimeout(() => {
											uni.hideLoading();
											httpRequest(options);
										}, 2000);
									} else if (res.cancel) {
											
									}
								}
							});
							reject(false)
						}
					} else {
						// 其他错误 -> 根据后端错误信息轻提示
						console.error((res.data as Data<T>).msg || '请求错误')
						uni.showModal({
							title: '提示',
							content: '请求错误，请联系开发人员',
							confirmText: "再试一次",
							success: function (res) {
								if (res.confirm) {
									uni.showLoading({
										title: '请求中...'
									})
									setTimeout(() => {
										uni.hideLoading();
										httpRequest(options);
									}, 2000);
								} else if (res.cancel) {
										
								}
							}
						});
						reject(false)
					}
				},
				// 响应失败
				fail(err) {
					uni.showModal({
						title: '提示',
						content: '网络错误',
						confirmText: "再试一次",
						success: function (res) {
							if (res.confirm) {
								uni.showLoading({
									title: '请求中...'
								})
								setTimeout(() => {
									uni.hideLoading();
									httpRequest(options);
								}, 2000);
							} else if (res.cancel) {
			
							}
						}
					});
			
					reject(false)
				},
				complete(){
					if (options.showLoading !== undefined && options.showLoading) {
						uni.hideLoading()
					}
				}
			})
		}	
	})
}
export const http = <T>(options) => {
	return httpRequest(options);
}
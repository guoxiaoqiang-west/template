import { userStores } from '@/stores';

export async function uploadFile(filePath : string):Promise<string> {
	return new Promise((resolve, reject) => {
		const stores = userStores();
		wx.uploadFile({
			url: 'https://www.xishen.top/fengbirds/member/system/upload', // PHP 上传接口地址
			//filePath: 'wxfile://tmp/xxxxxxx', // 原 wxfile 路径
			filePath: filePath, // 原 wxfile 路径
			name: 'file', // 表单字段名，PHP 中用 $_FILES['file'] 获取
			header: {
				TOKEN: stores.token,
				KEY: 'fengbirds',
				OPENID: stores.userInfo.openid
			},
			success(res) {
				const result = JSON.parse(res.data);
				if (result.code == 200) {
					resolve(result.data);
				} else {
					reject(result.msg);
				}
			},
			fail(err) {
				reject(err);
			}
		});
	})
}
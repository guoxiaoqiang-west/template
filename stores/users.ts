import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';
import { userApi } from "@/api/user";

//定义store
export const userStores = defineStore('user',
	() => {
		interface IUser {
			userid:number;
			openid:string;
			avatar:string;
			nickname:string;
			free:number;
			all_point:number;
			is_lang:number;
		};
		
		const token = ref(null);
		const addressType = ref(0);
		const userInfo = reactive<IUser>({
			userid:null,
			openid: null,
			avatar: 'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/no-login.png',
			nickname: null,
			free:0,
			all_point:0,
			is_lang:null
		});

		//获取用户
		const getUserInfo = async () => {
			const res = await userApi.getUserInfo();
			if(res){
				userInfo.userid = res.id;
				userInfo.openid = res.openid;
				userInfo.avatar = res.avatar;
				userInfo.nickname = res.nickname;
				userInfo.free = res.free;
				userInfo.all_point = res.all_point;
				userInfo.is_lang = res.is_lang;
						
				return res;
			}
		};
		
		//设置用户
		const setUserInfo = (params)=>{
			userInfo.userid = params.userid;
			userInfo.openid = params.openid;
		}
		
		//更新用户信息
		const updateUserInfo = async (params)=>{
			await userApi.setUserInfo({form:params});
		}
		
		//初始化
		const userInit = () => {
			token.value = null;
			userInfo.userid = null;
			userInfo.openid = null;
			userInfo.avatar = 'https://fengbirds-1302684084.cos.ap-beijing.myqcloud.com/style/no-login.png';
			userInfo.nickname = null;
			userInfo.free = 0;
			userInfo.all_point = 0;	
			userInfo.is_lang = null;
		}

		//退出
		const clearUserInfo = async () => {
			await userApi.logout();
			userInit();
		}
		
		//设置发布类型
		const setAddresstype = (type:number)=> addressType.value = type;
		
		return {
			token,
			addressType,
			userInfo,
			getUserInfo,
			setUserInfo,
			updateUserInfo,
			clearUserInfo,
			setAddresstype
		};
	},
	{
		persist: {
			storage: {
				setItem: (key, value) => wx.setStorageSync(key, value),
				getItem: (key) => wx.getStorageSync(key),
			},
		},
	},
);
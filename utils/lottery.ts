import { random } from 'sard-uniapp'

export function getPrizes() {
  return [
    { id: 1, name: '1积分', icon: 'coupon',color:"#ff9900",value:1 },
    { id: 2, name: '谢谢参与', icon: 'xiexiecanyu1',color:"#8dc63f",value:0 },
    { id: 3, name: '2积分', icon: 'wodeyouhuiquan',color:"#ed4014",value:2 },
    { id: 4, name: '谢谢参与', icon: 'xiexiecanyu1',color:"#8dc63f",value:0 },
    { id: 5, name: '1积分', icon: 'coupon',color:"#ff9900",value:1 },
    { id: 6, name: '谢谢参与', icon: 'xiexiecanyu1',color:"#8dc63f",value:0 },
    { id: 7, name: '2积分', icon: 'wodeyouhuiquan',color:"#ed4014",value:2 },
    { id: 8, name: '谢谢参与', icon: 'xiexiecanyu1',color:"#8dc63f",value:0 }
  ]
}

export interface Prize {
  id: number
  name: string
  icon: string
  color:string
  value:number
}

export const getPrizesApi = async (count: number) => {
  return new Promise<Prize[]>((resolve) =>
    setTimeout(resolve, 150, getPrizes().slice(0, count)),
  )
}

export const getPrizeApi = async (count: number) => {
  return new Promise<Prize>((resolve) =>
    setTimeout(resolve, 150, getPrizes()[random(0, count - 1)]),
  )
}


//计算中奖函数
const lottery = ()=>{
	
}

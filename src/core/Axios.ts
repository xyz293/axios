import {TAxios,AxiosRequestConfig} from '../types'
import dispatchRequest from './dispathRequest'
export default class Axios implements TAxios{
     defaults:AxiosRequestConfig
     constructor(config:AxiosRequestConfig){
        this.defaults = config;
     }
      request:(url:string | AxiosRequestConfig,config:AxiosRequestConfig)=> Promise<any> = (url,config) => {
            if(typeof url ==='string'){
                config.url = url;
            }
            else {
                config = url;
            }
            return dispatchRequest({
                ...this.defaults,
                ...config
            });
      }

}
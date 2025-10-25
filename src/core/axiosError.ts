import {AxiosError,axiosCode,AxiosRequestConfig,AxiosResponse} from '../types'
export default class axiosError extends Error implements AxiosError{
    isAxiosError:boolean;
    config:AxiosRequestConfig;
    code?:axiosCode;
    request?:XMLHttpRequest;
    response?:AxiosResponse;
    constructor(message:string,config:AxiosRequestConfig,code?:axiosCode,request?:XMLHttpRequest,response?:AxiosResponse){
        super(message);
        this.config =config;
        this.code =code;
        this.request =request;
        this.response =response;
        this.isAxiosError =true;
        Object.setPrototypeOf(this,axiosError.prototype);
    }
}
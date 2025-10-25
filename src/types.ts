export type Method =
 'get' | 'GET'
 | 'post' | 'POST'
 | 'put' | 'PUT'
 | 'delete' | 'DELETE'
 | 'head' | 'HEAD'
 | 'options' | 'OPTIONS'
    | 'patch' | 'PATCH';
export type Params = Record<string,any>
/*
  params里面是{
        id:123,
         name:'张三'
  }
headers: {
    'Content-Type':'application/json',
    'mustToken':'true'
}

*/

export type IHeaders = Record<string,string>;
export interface AxiosRequestConfig{
     method?:Method;
     url?:string;
     data?:unknown;
     params?:Params;
     headers?:IHeaders | null ;

     validateStatus?:(status:number) => boolean;  //验证响应码是否成功
}

export interface TAxios{
   defaults:AxiosRequestConfig;
   request:<T=any> (config:AxiosRequestConfig) => AxiosPromise<T>
}

export interface AxiosInstance extends TAxios{

}

export interface AxiosResponse<T=any>{
    data:T;
    status:number;
    statusText:string;
    headers:IHeaders;
    config:AxiosRequestConfig;
    request :XMLHttpRequest;
}

export interface AxiosPromise<T=any> extends Promise<AxiosResponse<T>>{}

export type axiosCode = 
'ECONNABORTED' | 'ERR_BAD_REQUEST' | 'ERR_BAD_RESPONSE' | 'ERR_NETWORK' | 'ERR_TIMEOUT';
export interface AxiosError extends Error{
    isAxiosError:boolean;
    config:AxiosRequestConfig;
    code?:axiosCode;
    request?:XMLHttpRequest;
    response?:AxiosResponse;
}
import {AxiosRequestConfig,AxiosPromise} from '../types'
export default function dispatchRequest(config:AxiosRequestConfig) :AxiosPromise{
        return xhr(config);
}

function xhr(config:AxiosRequestConfig): AxiosPromise{
    return new Promise((resolve,reject) =>{
           const {url,method='get',data,headers} =config;
           const request  =new XMLHttpRequest();
              request.open(method.toUpperCase(),url!,true); 
              request.onload =function handleLoad(){
                const validateStatus =config.validateStatus;
                if(!validateStatus || validateStatus(request.status)){
                    resolve({
                        data:request.responseText,
                        status:request.status,
                        statusText:request.statusText,
                        headers:{},
                        config,
                        request
                    })
                }else{
                    reject({
                        data:request.responseText,
                        status:request.status,
                        statusText:request.statusText,
                        headers:{},
                        config,
                        request
                    })
                }

              }
              request.onerror =function handleError(){
                    reject(new Error('Network Error'))
              }
              request.send(data as any);
    })
}

import {AxiosRequestConfig,AxiosInstance} from './types'
import Axios from './core/Axios'
function createInstance ( config: AxiosRequestConfig ) :AxiosInstance{
    const instance =new Axios(config);
    return instance as AxiosInstance
}
const axios = createInstance({});
export default axios;
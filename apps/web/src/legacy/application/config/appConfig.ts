/**
 * 从原项目 config.json 导入，供后续 LabelTool 与 React 壳共用。
 */
import appConfig from './config.json'

export default appConfig
export type AppConfig = typeof appConfig

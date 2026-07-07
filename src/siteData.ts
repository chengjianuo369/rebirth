import {
  BatteryCharging,
  Building2,
  ChartNoAxesCombined,
  Cpu,
  Factory,
  Leaf,
  Mail,
  MapPin,
  Phone,
  RadioTower,
  ShieldCheck,
  SolarPanel,
  Zap,
} from 'lucide-react'

export const company = {
  name: '瑞佰世科技有限公司',
  shortName: '瑞佰世科技',
  tagline: '以光伏、电能与储能科技构建更高效的零碳能源网络',
  phone: '400-000-0000',
  email: 'contact@ruibaishi-tech.com',
  address: '中国 · 智慧能源科技产业园',
}

export const navItems = [
  { label: '首页', path: '/' },
  { label: '企业介绍', path: '/company' },
  { label: '产品与服务', path: '/products' },
  { label: '解决方案', path: '/solutions' },
  { label: '新闻动态', path: '/news' },
  { label: '关于我们', path: '/about' },
  { label: '联系我们', path: '/contact' },
]

export const metrics = [
  { value: '1.8GW+', label: '累计光伏接入能力', trend: '+32%' },
  { value: '92%', label: '储能系统综合效率', trend: '+8.6%' },
  { value: '24/7', label: '智慧能源监测', trend: '实时' },
  { value: '38万吨', label: '年化碳减排潜力', trend: '低碳' },
]

export const capabilities = [
  {
    title: '光伏发电系统',
    description: '覆盖分布式光伏、屋顶光伏、园区光伏与并网接入，提升清洁能源利用率。',
    icon: SolarPanel,
  },
  {
    title: '储能系统集成',
    description: '面向工商业场景提供电池储能、EMS 能源管理与削峰填谷策略。',
    icon: BatteryCharging,
  },
  {
    title: '电能管理平台',
    description: '以数据采集、预测调度和智能告警支撑企业能源资产精细化运营。',
    icon: ChartNoAxesCombined,
  },
  {
    title: '智慧运维服务',
    description: '结合远程诊断、设备健康评估和巡检策略，保障系统稳定运行。',
    icon: RadioTower,
  },
]

export const solutions = [
  {
    title: '工商业储能',
    description: '帮助工厂、楼宇和园区实现削峰填谷、需量管理和备用电源协同。',
    icon: Factory,
  },
  {
    title: '光储充一体化',
    description: '将光伏、储能与充电设施统一调度，提高新能源消纳与补能效率。',
    icon: Zap,
  },
  {
    title: '零碳智慧园区',
    description: '构建源网荷储协同的园区能源操作系统，支持可视化运营与节能优化。',
    icon: Building2,
  },
  {
    title: '分布式能源云控',
    description: '面向多站点能源资产提供聚合监控、策略下发和收益分析。',
    icon: Cpu,
  },
]

export const advantages = [
  { title: '高可靠架构', text: '多级保护、故障隔离与运行冗余，保障关键能源资产稳定在线。', icon: ShieldCheck },
  { title: '低碳收益模型', text: '结合电价、负荷与发电预测，形成可量化的节能与减排收益。', icon: Leaf },
  { title: '数据驱动运营', text: '以实时数据、趋势预测和异常识别提升能源系统运营效率。', icon: ChartNoAxesCombined },
]

export const news = [
  {
    category: '公司动态',
    title: '瑞佰世科技发布新一代工商业储能协同控制方案',
    date: '2026-07-01',
    summary: '方案面向光储充一体化场景，提升多能源设备的统一调度与收益分析能力。',
  },
  {
    category: '行业观察',
    title: '分布式光伏进入精细化运营阶段，能源数据平台成为关键基础设施',
    date: '2026-06-18',
    summary: '从单站建设转向多站运营，企业更关注可视化、预测调度与资产健康管理。',
  },
  {
    category: '技术文章',
    title: '储能系统如何通过 EMS 策略提升峰谷套利与用能安全',
    date: '2026-06-06',
    summary: '通过负荷预测、策略约束和电池健康管理，平衡收益、寿命和系统安全。',
  },
]

export const contactMethods = [
  { label: '服务热线', value: company.phone, icon: Phone },
  { label: '商务邮箱', value: company.email, icon: Mail },
  { label: '公司地址', value: company.address, icon: MapPin },
]

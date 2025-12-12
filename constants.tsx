import { Briefcase, Home, Globe, ShieldCheck, Users, MapPin } from 'lucide-react';
import { ServiceItem, ProductCategory, StatItem } from './types';

export const COMPANY_NAME = "百年海外";
export const SLOGAN = "多个身份多条路";
export const FOUNDED_YEAR = "2010";

export const STATS: StatItem[] = [
  { label: "服务企业和家庭", value: "2000+" },
  { label: "成立年份", value: "2010" },
  { label: "覆盖国家/地区", value: "30+" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "国内管家式服务",
    description: "跨界合作，专属规划。一个团队服务一个客户。",
    icon: Users,
    details: [
      "与律师、税务筹划师、教育规划师共建专属顾问团",
      "提供全方位专属规划服务",
      "打破行业壁垒，提供一站式解决方案"
    ]
  },
  {
    title: "海外落地安家服务",
    description: "从跨国搬家到融入当地，事无巨细的全程协助。",
    icon: Home,
    details: [
      "跨国门对门搬家、携带宠物移民",
      "接机、订酒店、海外租房/购房",
      "开通水电煤气、购置电话卡",
      "申请当地税号、开设银行账户",
      "注册家庭医生、购买当地保险",
      "考驾照、买车、租车",
      "对接教育资源、申请学校、儿童福利"
    ]
  },
  {
    title: "企业出海陪跑服务",
    description: "助力企业全球化布局，提供从注册到运营的支持。",
    icon: Briefcase,
    details: [
      "海外账户开设（香港、新加坡、美国、英国等）",
      "离岸公司注册（香港、开曼、BVI、马绍尔等）",
      "海外税务咨询及筹划、架构设计、牌照申请",
      "香港BUD专项基金补贴申请（成功率90%+，最高700万港元）",
      "海外实体办公室出租、秘书服务、会议室租赁"
    ]
  }
];

export const PHILOSOPHY = [
  {
    title: "保守的公司",
    content: "一不做无成功案例的产品（不让客户做小白鼠）。二不做无法案的产品（拒绝信口开河）。",
    icon: ShieldCheck
  },
  {
    title: "安全的公司",
    content: "有监管账户，资金安全有保障。承诺不成功就退款，让您无后顾之忧。",
    icon: ShieldCheck
  },
  {
    title: "大机构的选择",
    content: "被海外华侨组织、商会、银行、律所、保险及留学机构选为御用合作伙伴。",
    icon: Users
  }
];

export const GLOBAL_REACH: ProductCategory[] = [
  {
    title: "教育移民",
    content: ""
  },
  {
    title: "投资移民",
    content: ""
  },
  {
    title: "劳务移民",
    content: ""
  }
];
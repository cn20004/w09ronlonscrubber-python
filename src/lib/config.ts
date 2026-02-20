/**
 * 网站配置文件 - 可在此处修改所有网站基本信息
 * Website Configuration - Modify all basic website information here
 */

export const siteConfig = {
  // 品牌信息 Brand Information
  brand: {
    name: "RONLON",
    fullName: "RONLON Machinery Co., Ltd.",
    slogan: "Professional Industrial Cleaning Equipment Manufacturer",
  },

  // 联系方式 Contact Information
  contact: {
    phone: "+86 180 6663 3292",
    email: "sales@ronlon.com",
    address: "Room D1412, No.501, Qihang Times Square, Fengdong New City, Xi'an, China",
    // 营业时间 Business Hours
    hours: {
      weekdays: "Monday - Friday: 8:00 - 18:00 (GMT+8)",
      saturday: "Saturday: 9:00 - 12:00 (GMT+8)",
    },
  },

  // 社交媒体 Social Media
  social: {
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    youtube: "#",
  },

  // SEO信息 SEO Information
  seo: {
    siteUrl: "https://ronlon-machinery.com",
    siteName: "RONLON Machinery",
    defaultTitle: "RONLON | Industrial Floor Scrubbers & Sweepers",
    defaultDescription: "Leading manufacturer of industrial floor scrubbers and sweepers. Professional cleaning equipment for warehouses, factories, and commercial facilities.",
  },

  // 公司信息 Company Information
  company: {
    foundedYear: 2003,
    experience: "20+",
    countriesServed: "80+",
    employees: "200+",
    machinesSold: "50,000+",
  },
};

// 导出便捷访问 Export convenient access
export const { brand, contact, social, seo, company } = siteConfig;

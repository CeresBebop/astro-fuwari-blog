import type {
	ExpressiveCodeConfig,
	HomeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";

/* ============================================================================
 * 全局站点配置
 * 修改位置：下方 siteConfig / navBarConfig / profileConfig / homeConfig
 * 提示：所有站内链接只写站内路径（例如 "/projects/"），url-utils 会自动拼接 base。
 * ========================================================================== */

export const siteConfig: SiteConfig = {
	// 站点主标题（浏览器标签页、顶栏、RSS 标题）
	title: "林澈",
	// 站点副标题（首页 title 后缀、RSS 描述）
	subtitle: "全栈工程师 · 创意开发者",
	// 语言代码，中文使用 "zh_CN"
	lang: "zh_CN",
	themeColor: {
		// 默认主题色相（0-360）。250 是 Fuwari 的蓝紫色，可改成 200 青色 / 345 粉色
		hue: 250,
		// false 时访客可点击调色盘按钮动态调节主题色
		fixed: false,
	},
	banner: {
		// 开启顶部横幅；图片放在 src/assets/images/banner.png
		enable: true,
		src: "assets/images/banner.png",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		// 技术笔记 / 作品详情页右侧目录
		enable: true,
		depth: 2,
	},
	favicon: [
		// 留空使用 Fuwari 默认 favicon；如需自定义可放 public/favicon/ 后填写：
		// { src: "/favicon/icon.png", sizes: "32x32" },
	],
};

export const navBarConfig: NavBarConfig = {
	// 顶栏四个核心频道；手机端会收进右上角菜单，不换行
	links: [
		{ name: "Home", url: "/" },
		{ name: "Projects", url: "/projects/" },
		{ name: "Notes", url: "/notes/" },
		{ name: "Gallery", url: "/gallery/" },
	],
};

export const profileConfig: ProfileConfig = {
	// 头像：放在 src/assets/images/avatar.png；也可使用 https 外链
	avatar: "assets/images/avatar.png",
	name: "林澈",
	bio: "用代码与设计构建有温度的数字体验。",
	// 左侧资料卡与关于页使用的社交链接；把 url 换成你的真实账号
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/your-username",
		},
		{
			name: "X",
			icon: "fa6-brands:x-twitter",
			url: "https://x.com/your-handle",
		},
		{
			name: "Email",
			icon: "fa6-solid:envelope",
			url: "mailto:hello@example.com",
		},
	],
};

export const homeConfig: HomeConfig = {
	status: "正在构建下一个有趣的项目",
	greeting: "Hi, I'm 林澈",
	role: "全栈工程师 · 创意开发者",
	headline: "把想法变成可交互的产品。",
	intro:
		"我专注于 Web 应用、创意编程与界面设计，喜欢在工程与视觉之间寻找平衡。这里记录我的编程作品、技术笔记和视觉实验。",
	location: "中国 · 杭州",
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Fuwari 当前只支持深色代码块主题
	theme: "github-dark",
};

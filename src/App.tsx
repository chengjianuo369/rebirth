import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  BatteryCharging,
  ChevronRight,
  Factory,
  Menu,
  Send,
  X,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import {
  Suspense,
  lazy,
  type ComponentType,
  type FormEvent,
  type ReactNode,
  useEffect,
  useState,
} from 'react'
import {
  Link,
  NavLink,
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from 'react-router-dom'
import './App.css'
import heroImage from './assets/clean-energy-hero.png'
import {
  advantages,
  capabilities,
  company,
  contactMethods,
  metrics,
  navItems,
  news,
  solutions,
} from './siteData'

gsap.registerPlugin(ScrollTrigger)

const EnergyScene = lazy(() =>
  import('./components/EnergyScene').then((module) => ({
    default: module.EnergyScene,
  })),
)

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
}

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link to="/" className="brand" aria-label={`${company.name} 首页`}>
          <span className="brand-mark">RBS</span>
          <span>
            <strong>{company.shortName}</strong>
            <small>Clean Energy Intelligence</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="nav-cta">
          项目咨询
          <ArrowRight size={16} />
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? '关闭导航' : '打开导航'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="移动端导航">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

function HomePage() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sections = gsap.utils.toArray<HTMLElement>('.reveal-section')
    const triggers = sections.map((section) =>
      gsap.fromTo(
        section,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 82%' },
        },
      ),
    )

    gsap.to('.energy-ribbon', {
      xPercent: 12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => {
      triggers.forEach((trigger) => trigger.scrollTrigger?.kill())
      gsap.killTweensOf('.energy-ribbon')
    }
  }, [])

  return (
    <>
      <section className="hero-section">
        <Suspense fallback={<div className="energy-scene energy-fallback" aria-hidden="true" />}>
          <EnergyScene />
        </Suspense>
        <div className="hero-image" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
        <div className="energy-ribbon" aria-hidden="true"></div>
        <div className="hero-content">
          <motion.p className="eyebrow" {...fadeUp}>
            Photovoltaic · Electric Energy · Storage
          </motion.p>
          <motion.h1 {...fadeUp} transition={{ delay: 0.08, duration: 0.8 }}>
            让清洁能源系统更高效、更智能、更可靠
          </motion.h1>
          <motion.p
            className="hero-copy"
            {...fadeUp}
            transition={{ delay: 0.16, duration: 0.8 }}
          >
            {company.name}聚焦光伏发电、电能管理与储能科技，为园区、工厂和城市能源场景提供一体化能源解决方案。
          </motion.p>
          <motion.div
            className="hero-actions"
            {...fadeUp}
            transition={{ delay: 0.24, duration: 0.8 }}
          >
            <Link to="/solutions" className="primary-button">
              查看解决方案
              <ChevronRight size={18} />
            </Link>
            <Link to="/products" className="secondary-button">
              产品与服务
            </Link>
          </motion.div>
        </div>
        <div className="hero-dashboard">
          {metrics.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <span>{metric.trend}</span>
              <strong>{metric.value}</strong>
              <small>{metric.label}</small>
            </div>
          ))}
        </div>
      </section>

      <SectionIntro
        eyebrow="Core Capabilities"
        title="从发电、储能到能源运营的全链路能力"
        text="以工程经验、智能控制和数据平台共同构建企业级清洁能源基础设施。"
      />
      <CardGrid items={capabilities} />

      <section className="visual-band reveal-section">
        <div>
          <p className="eyebrow">Energy Intelligence</p>
          <h2>实时感知、多能协同、策略优化</h2>
          <p>
            瑞佰世科技将光伏阵列、储能设备、负荷侧数据与能源策略统一接入，以可视化看板、预测算法和自动化调度提升系统收益。
          </p>
        </div>
        <div className="data-visual" aria-label="能源数据可视化示意">
          <span style={{ height: '42%' }}></span>
          <span style={{ height: '68%' }}></span>
          <span style={{ height: '54%' }}></span>
          <span style={{ height: '86%' }}></span>
          <span style={{ height: '73%' }}></span>
          <span style={{ height: '94%' }}></span>
        </div>
      </section>

      <SectionIntro
        eyebrow="Solutions"
        title="面向多场景的光储能一体化方案"
        text="覆盖工商业、园区、充电基础设施和分布式能源资产管理。"
      />
      <CardGrid items={solutions} />
      <CtaBand />
    </>
  )
}

type IconCard = {
  title: string
  description?: string
  text?: string
  icon: ComponentType<{ size?: number; strokeWidth?: number }>
}

function CardGrid({ items }: { items: IconCard[] }) {
  return (
    <section className="card-grid reveal-section">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <article className="feature-card" key={item.title}>
            <div className="icon-box">
              <Icon size={24} strokeWidth={1.8} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description ?? item.text}</p>
          </article>
        )
      })}
    </section>
  )
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <section className="section-intro reveal-section">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  )
}

function InnerPage({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string
  title: string
  text: string
  children: ReactNode
}) {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </section>
      {children}
    </>
  )
}

function CompanyPage() {
  return (
    <InnerPage
      eyebrow="Enterprise Profile"
      title="企业介绍"
      text="瑞佰世科技有限公司专注于光伏、电能和储能科技，为企业与园区构建可持续能源基础设施。"
    >
      <section className="split-section">
        <div>
          <h2>以技术连接清洁能源价值</h2>
          <p>
            公司围绕新能源发电、储能系统、电能管理与智慧运维形成产品和服务矩阵，帮助客户降低用能成本、提升能源资产收益，并推动低碳转型。
          </p>
          <p>
            我们以“工程可靠性 + 数据智能化 + 场景定制化”为核心方法，服务工商业、产业园区、公共设施和分布式能源运营方。
          </p>
        </div>
        <div className="process-panel">
          {['能源规划', '系统集成', '数据运营', '持续优化'].map((item, index) => (
            <div key={item}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </section>
    </InnerPage>
  )
}

function ProductsPage() {
  return (
    <InnerPage
      eyebrow="Products & Services"
      title="产品与服务"
      text="面向新能源资产建设、接入、监测、调度和运维，提供模块化产品与系统化服务。"
    >
      <CardGrid items={capabilities} />
      <section className="service-strip">
        <div>
          <BatteryCharging size={28} />
          <strong>储能系统设计</strong>
        </div>
        <div>
          <Factory size={28} />
          <strong>工程交付与集成</strong>
        </div>
        <div>
          <Zap size={28} />
          <strong>能源策略优化</strong>
        </div>
      </section>
    </InnerPage>
  )
}

function SolutionsPage() {
  return (
    <InnerPage
      eyebrow="Solutions"
      title="解决方案"
      text="围绕企业真实用能场景，提供可落地、可运营、可持续迭代的能源方案。"
    >
      <CardGrid items={solutions} />
      <section className="timeline">
        {['现场诊断', '方案建模', '系统部署', '数据运营'].map((step, index) => (
          <article key={step}>
            <span>{index + 1}</span>
            <h3>{step}</h3>
            <p>结合负荷、电价、场地和设备状态，形成从规划到运营的闭环服务。</p>
          </article>
        ))}
      </section>
    </InnerPage>
  )
}

function NewsPage() {
  return (
    <InnerPage
      eyebrow="News"
      title="新闻动态"
      text="关注瑞佰世科技动态、行业趋势与清洁能源技术实践。"
    >
      <section className="news-list">
        {news.map((item) => (
          <article key={item.title}>
            <div>
              <span>{item.category}</span>
              <time>{item.date}</time>
            </div>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>
    </InnerPage>
  )
}

function AboutPage() {
  return (
    <InnerPage
      eyebrow="About Us"
      title="关于我们"
      text="我们相信，未来能源系统不仅要清洁，更要具备智能协同、稳定运行和持续收益能力。"
    >
      <section className="split-section">
        <div>
          <h2>使命与愿景</h2>
          <p>
            瑞佰世科技致力于成为可信赖的新能源技术伙伴，让光伏、电能与储能系统更易建设、更好运营、更具长期价值。
          </p>
        </div>
        <CardGrid items={advantages} />
      </section>
    </InnerPage>
  )
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '')
    const phone = String(form.get('phone') ?? '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('请输入有效的邮箱地址。')
      return
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('请输入有效的联系电话。')
      return
    }
    setError('')
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <InnerPage
      eyebrow="Contact"
      title="联系我们"
      text="欢迎咨询光伏、储能、电能管理与智慧能源项目合作。"
    >
      <section className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            姓名
            <input name="name" required placeholder="请输入姓名" />
          </label>
          <label>
            公司
            <input name="company" required placeholder="请输入公司名称" />
          </label>
          <label>
            电话
            <input name="phone" required placeholder="请输入联系电话" />
          </label>
          <label>
            邮箱
            <input name="email" required placeholder="请输入邮箱" />
          </label>
          <label>
            需求类型
            <select name="type" defaultValue="光伏与储能项目咨询">
              <option>光伏与储能项目咨询</option>
              <option>工商业储能方案</option>
              <option>园区能源管理</option>
              <option>商务合作</option>
            </select>
          </label>
          <label>
            留言
            <textarea name="message" required placeholder="请简要描述您的项目需求" />
          </label>
          {error && <p className="form-error">{error}</p>}
          {submitted && <p className="form-success">提交成功，我们会尽快与您联系。</p>}
          <button type="submit" className="primary-button">
            发送需求
            <Send size={18} />
          </button>
        </form>

        <aside className="contact-panel">
          <div className="map-panel">
            <span>RBS ENERGY MAP</span>
            <strong>中国 · 智慧能源科技产业园</strong>
          </div>
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <div className="contact-method" key={method.label}>
                <Icon size={22} />
                <span>{method.label}</span>
                <strong>{method.value}</strong>
              </div>
            )
          })}
        </aside>
      </section>
    </InnerPage>
  )
}

function CtaBand() {
  return (
    <section className="cta-band reveal-section">
      <p className="eyebrow">Start A Project</p>
      <h2>让下一套能源系统，从可视化规划开始</h2>
      <Link to="/contact" className="primary-button">
        联系瑞佰世科技
        <ArrowRight size={18} />
      </Link>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{company.name}</strong>
        <p>{company.tagline}</p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.label}
          </Link>
        ))}
      </div>
      <div>
        <p>{company.phone}</p>
        <p>{company.email}</p>
        <p>{company.address}</p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Layout />
    </Router>
  )
}

export default App

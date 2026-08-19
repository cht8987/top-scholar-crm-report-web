import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Calendar,
  Layers,
  ShieldCheck,
  Zap,
  TrendingUp,
  Clock,
  Database,
  ArrowRight,
  Sparkles,
  FileSpreadsheet,
  Users,
  Search,
  BookOpen,
  DollarSign,
  ChevronRight,
  ExternalLink,
  ShieldAlert,
  GraduationCap,
  Play,
  FileCheck2,
  Building2,
  Laptop
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'problems' | 'features' | 'menu' | 'timeline' | 'simulator'>('overview');

  // Interactive Term Calculator Simulator State
  const [startYear, setStartYear] = useState<number>(2026);
  const [startTerm, setStartTerm] = useState<number>(3);
  const [numTerms, setNumTerms] = useState<number>(10);
  const [selectedProduct, setSelectedProduct] = useState<string>('regular');

  // Calculate End Term Formula (10 terms per year)
  const calculateEndTerm = (y: number, t: number, count: number) => {
    const totalTerms = (y * 10) + (t - 1) + (count - 1);
    const endY = Math.floor(totalTerms / 10);
    const endT = (totalTerms % 10) + 1;
    return { endY, endT };
  };

  const { endY, endT } = calculateEndTerm(startYear, startTerm, numTerms);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 ring-1 ring-white/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-white tracking-tight">TOP SCHOLAR</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-medium">LMS CRM v2.1</span>
              </div>
              <p className="text-xs text-slate-400">销售管理系统与期制权限引擎 — 汇报与架构蓝图</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            {[
              { id: 'overview', label: '核心总览', icon: Sparkles },
              { id: 'problems', label: '现状3大痛点', icon: AlertTriangle },
              { id: 'features', label: '方案与产品排课', icon: Layers },
              { id: 'menu', label: 'LMS菜单架构', icon: Database },
              { id: 'timeline', label: '2周上线规划', icon: Clock },
              { id: 'simulator', label: '期制录单模拟器', icon: Play },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-3">
            <a
              href="https://topscholar.ecapp.my/admin"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-medium transition-all"
            >
              <span>进入真实 LMS 后台</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 bg-gradient-to-b from-slate-900/60 via-slate-950 to-slate-950 border-b border-slate-800/60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>汇报人: Elson (IT & Marketing Executive)</span>
                <span className="text-slate-600">|</span>
                <span>对象: Aaron老师 / Becky / YapJJ / Alen老师</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Top Scholar 销售管理系统 <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  现况问题诊断与 2 周核心上线方案
                </span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                全面取代脆弱的 181 列 Google Sheet 工作流。基于 Top Scholar 核心业务「<strong className="text-emerald-400 font-semibold">期制（Term Engine）</strong>」深度定制，实现
                <strong> 一键批量建班、整年循环排课、30秒一屏录单、银行流水自动对账与假收据拦截</strong>。
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-400">已扫描历史订单:</span>
                  <span className="font-bold text-white">17,075 笔</span>
                </div>
                <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <Users className="w-4 h-4 text-teal-400" />
                  <span className="text-slate-400">真实学员库:</span>
                  <span className="font-bold text-white">7,297 人</span>
                </div>
                <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span className="text-slate-400">核心上线周期:</span>
                  <span className="font-bold text-emerald-400">⚡ 2 周内停用表格</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Card */}
            <div className="lg:col-span-4">
              <div className="glass-panel p-6 rounded-2xl glow-emerald border border-emerald-500/20 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">执行核心承诺</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">P0 止血</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">第 1 周：产品与班级排课整年</div>
                      <div className="text-[11px] text-slate-400">TS Course 笛卡尔积批量生成19个班级与课表</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">第 2 周：销售正式进系统录单</div>
                      <div className="text-[11px] text-slate-400">一屏录单 + 权限秒级生效，彻底弃用 Google Sheet</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">第 3~4 周：财务对账与历史清洗</div>
                      <div className="text-[11px] text-slate-400">银行流水自动对账 + 1.7万笔历史旧单搬家</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('simulator')}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-700/30 flex items-center justify-center space-x-2"
                >
                  <span>立即体验「一屏录单与期制引擎」</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 space-y-12">
        {/* Section 1: Problems */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-red-500 inline-block" />
                <span>一、现有 Google Sheet 的 3 大致命硬伤</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">基于 16 个分页、17,075 笔真实订单数据扫描得出的确凿证据</p>
            </div>
            <span className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full font-medium">真实存在 · 亟需止血</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="glass-panel p-6 rounded-2xl border-red-500/20 hover:border-red-500/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">1. 收据造假，查不出来</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                有学生 PS 伪造几千令吉收据，销售看一眼就算数进单。<strong>直到出佣金阶段 Account 才发现银行根本没收到钱！</strong>
              </p>
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-900/50 text-[11px] text-red-300">
                ⚠️ ClassBe 官方在会议中明确表示「无对账机制」，买外部系统解决不了，必须自建银行流水自动匹配。
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-6 rounded-2xl border-amber-500/20 hover:border-amber-500/40 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">2. 算错到期日，且不报错</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                现有公式对照表中存在严重硬缺陷：<strong>「2030-4.0」重复出现 2 次，而「2030-8.0」整条缺失</strong>。
              </p>
              <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-900/50 text-[11px] text-amber-300">
                💣 导致买到 2030 年附近的订单到期期数全部错位一期！表格安安静静算错，无人知晓。
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-panel p-6 rounded-2xl border-slate-700/60 hover:border-slate-600 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">3. 181 栏横向爆炸撑到极限</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                每张表 181 栏，其中 <strong>102 栏是排到 2030 年的打勾格子</strong>。学生升学必须剪切整行跨表搬运，付款方式有 17 种错乱写法，1,176 笔日期空白。
              </p>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
                📊 人工维护 6 张巨型表格极度耗时且极易误删公式，系统化是唯一出路。
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Core Philosophy Comparison (ClassBe vs TS CRM) */}
        <section className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">业务逻辑核心差异</span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">为什么市面上的系统（如 ClassBe）根本无法套用？</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              8/19 会议上 YapJJ 指出：<em className="text-emerald-300">“Most of the systems are not designed for terms. They are designed for months.”</em> Top Scholar 卖的是「<strong>期（Term）</strong>」，一年 10 期没有 11、12 月，买 10 期两科在月制系统里要<strong>人工逐格勾选 120 次</strong>！
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-red-950/20 border border-red-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-red-300">传统按「月」系统（如 ClassBe）</span>
                <span className="text-[10px] px-2 py-0.5 bg-red-500/20 text-red-300 rounded font-medium">不适配</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>买 10 期必须按月份勾选 1~10 月，遇到 11、12 月必须特殊跳过。</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>同一期 3 个时段（直播/重播）需创建 300 多个商品包，后台爆炸。</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold">✕</span>
                  <span>同事只能在套餐名字里手写「8.0」「9.0」「3期RM680」，无法进行结构化统计。</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-emerald-300">Top Scholar 自研「期制引擎 (Term Engine)」</span>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-medium">完美贴合</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>解绑月份限制</strong>：只需选「第几期起 + 买几期」，系统毫秒级展开权限。</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>笛卡尔积批量建班</strong>：学段×科目×时段，一键生成 19 个班与整年课表。</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>反欺诈对账</strong>：银行流水三要素自动匹配，未对账订单自动冻结佣金。</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Detailed Modules & Course Create */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
              <span className="w-2.5 h-6 rounded-full bg-emerald-500 inline-block" />
              <span>三、系统核心功能设计（含课程创建与排课）</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">按实际做事的四大业务流程阶段完整覆盖</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Module 1: Product & Course Create */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">1. 产品与排课 (TS Course & Package)</h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-medium">开学前准备</span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-emerald-300 block mb-1">① TS Course Create（一键建班 + 循环排课整年）</strong>
                  勾选 学段（Y1-F5）× 科目（BM/BI/BC/Math/Sci）× 时段，<strong>一次性笛卡尔积生成全校 19 个常规班级</strong>。并按上课星期、开始时间自动铺设整学年 40 堂课表，无需手动一节节建课！
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-emerald-300 block mb-1">② TS Package（五大产品线配套中心）</strong>
                  常规班、JV 合作班、特训班、训练营、体验试课统一建档。<strong>期数解绑月份</strong>，且产品（Product）与营销活动（Campaign）完全解耦，业绩报表一目了然。
                </div>
              </div>
            </div>

            {/* Module 2: Intake Flow */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">2. 销售进单 (CRM Sales Intake)</h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 font-medium">日常最高频</span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-teal-300 block mb-1">③ Enrollment 一屏录单（11 个字段 30 秒）</strong>
                  填学生姓名、家长手机、选配套与起始期号。页面即时反馈 <code>“开通权限：2026 第 3 期 ➔ 2027 第 2 期”</code>，销售现场核对，零心智负担。
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-teal-300 block mb-1">④ 权限自动展开与物理防呆</strong>
                  系统后台自动将订单展开为每一期的上课权限并同步至学员端。数据库加设唯一索引约束，<strong>同一学生同一科目同一期号绝对不可能重复开课</strong>。
                </div>
              </div>
            </div>

            {/* Module 3: Finance Verification */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">3. 财务核验 (Payment Verification)</h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-medium">反欺诈核心</span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-cyan-300 block mb-1">⑤ 银行流水 CSV 导入三要素自动对账</strong>
                  每周 Account 导入银行流水文件，系统自动匹配「金额 + 交易日期 + 参考号」，精准放行正常单据。
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-cyan-300 block mb-1">⑥ 佣金安全锁</strong>
                  未完成银行流水对账匹配的订单，<strong>对应销售佣金始终处于 Blocked 锁定状态</strong>，从制度与技术上彻底根除假收据骗取佣金的漏洞。
                </div>
              </div>
            </div>

            {/* Module 4: Students & Reporting */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">4. 学籍与报表 (Students & Reports)</h3>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-medium">管理与续费</span>
              </div>
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-indigo-300 block mb-1">⑦ Students 学籍中心（家庭户聚合）</strong>
                  以家长手机号码作为唯一主键聚合多子女档案，一人看清多个孩子的报读历史、授课讲师与联系方式。
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <strong className="text-indigo-300 block mb-1">⑧ 销售多维报表与续费预警</strong>
                  一键按「期数」、「科目」、「销售员」、「新旧生」实时透视营收；提前 1~2 期向对应销售员推送学员续费预警。
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: LMS Menu & Navigation Architecture */}
        <section className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <Database className="w-6 h-6 text-emerald-400" />
                <span>四、LMS 后台菜单与信息架构 (Information Architecture)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">在现有 Rocket LMS 基础上精准扩展，保持原生功能 100% 稳定</p>
            </div>
            <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-medium">模块清晰 · 零升级冲突</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Education Submenu */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 pb-2 border-b border-slate-800">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-sm text-white">Education 分区（扩展）</span>
              </div>
              <p className="text-[11px] text-slate-400">保留原有课程/直播/问答等，新增 TS 专属班级与配套子组：</p>
              <div className="space-y-1.5 text-xs">
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-emerald-300 font-medium">
                  ➕ TS Course Create <span className="text-[10px] text-slate-400 block font-normal">（笛卡尔积批量建班 + 排课整年）</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-emerald-300 font-medium">
                  ➕ TS Package <span className="text-[10px] text-slate-400 block font-normal">（配套产品管理：期数/科目/定价）</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-emerald-300 font-medium">
                  ➕ TS Course Listing <span className="text-[10px] text-slate-400 block font-normal">（19个班级与期课表总览）</span>
                </div>
              </div>
            </div>

            {/* CRM Sales Main Menu */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 glow-emerald space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-sm text-emerald-300">➕ CRM Sales（新增顶级专区）</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded">核心专区</span>
              </div>
              <p className="text-[11px] text-slate-400">销售进单、学籍管理与报表透视的主工作台：</p>
              <div className="space-y-1.5 text-xs">
                <div className="p-2 rounded bg-slate-950/80 border border-emerald-500/20 text-emerald-200 font-medium flex items-center justify-between">
                  <span>📝 Enrollment (一屏极速录单)</span>
                  <span className="text-[10px] text-emerald-400 font-bold">高频</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-slate-300">
                  📋 Enrollment List (报读流水清单)
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-slate-300">
                  👥 Students (学籍中心 · 家庭户聚合)
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-slate-300">
                  🎯 Leads & Follow-up (线索跟进)
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-slate-300">
                  📈 Sales Report (销售多维报表)
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800/80 text-slate-300">
                  🔔 Renewal Alerts (到期续费预警)
                </div>
              </div>
            </div>

            {/* Financial Menu */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 pb-2 border-b border-slate-800">
                <DollarSign className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-sm text-white">Financial 分区（扩展）</span>
              </div>
              <p className="text-[11px] text-slate-400">保留官方线下支付与佣金，新增反欺诈对账模块：</p>
              <div className="space-y-1.5 text-xs">
                <div className="p-2 rounded bg-slate-950/80 border border-cyan-500/20 text-cyan-300 font-medium">
                  🛡️ Payment Verification <span className="text-[10px] text-slate-400 block font-normal">（收据强制核验 + 银行流水自动对账）</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-cyan-500/20 text-cyan-300 font-medium">
                  📊 Sales Financial Analysis <span className="text-[10px] text-slate-400 block font-normal">（多维财务、客单价与佣金分析）</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Timeline (2-Week MVP Delivery) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <Clock className="w-6 h-6 text-emerald-400" />
                <span>五、开发与上线时间表（🔥 2 周内核心上线可用）</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">以最快速度止血，2 周内全面停止在 Google Sheet 录入新单</p>
            </div>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">第 2 周正式开单</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Week 1 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">第 1 周 (8/20~8/26)</span>
                <span className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded">基础架构</span>
              </div>
              <h4 className="font-bold text-sm text-white">产品与班级排课</h4>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• 干净期日历上线（修复2030漏洞）</li>
                <li>• TS Course 笛卡尔积建班（19个班）</li>
                <li>• TS Package 配套产品库建档</li>
              </ul>
              <div className="pt-2 text-[11px] text-emerald-400 font-medium border-t border-slate-800/80">
                👉 教务完成班级与价目配置
              </div>
            </div>

            {/* Week 2 (Milestone) */}
            <div className="glass-panel p-5 rounded-2xl border-2 border-emerald-500/50 glow-emerald space-y-3 relative overflow-hidden bg-slate-900/90">
              <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[9px] font-extrabold px-2 py-0.5 rounded-bl">
                🎯 核心里程碑
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400">第 2 周 (8/27~9/02)</span>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-bold">正式可用</span>
              </div>
              <h4 className="font-bold text-sm text-emerald-300">销售进系统录单！</h4>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• <strong>Enrollment 一屏录单上线</strong></li>
                <li>• 期制权限自动展开与生效</li>
                <li>• 学员端同步显示上课权限</li>
              </ul>
              <div className="pt-2 text-[11px] text-emerald-300 font-bold border-t border-emerald-500/30">
                🏆 新单彻底停止打 Google Sheet
              </div>
            </div>

            {/* Week 3 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">第 3 周 (9/03~9/09)</span>
                <span className="text-[10px] px-2 py-0.5 bg-cyan-500/10 text-cyan-400 rounded">财务安全</span>
              </div>
              <h4 className="font-bold text-sm text-white">收据核验与对账</h4>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• 收据强制上传机制</li>
                <li>• 银行流水 CSV 导入自动对账</li>
                <li>• 佣金安全锁（未对账冻结）</li>
              </ul>
              <div className="pt-2 text-[11px] text-cyan-400 font-medium border-t border-slate-800/80">
                👉 彻底阻断假收据套佣
              </div>
            </div>

            {/* Week 4 */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">第 4 周 (9/10~9/16)</span>
                <span className="text-[10px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded">数据迁移</span>
              </div>
              <h4 className="font-bold text-sm text-white">多维报表与旧单搬迁</h4>
              <ul className="text-xs text-slate-400 space-y-1.5">
                <li>• Sales Report 多维报表上线</li>
                <li>• 17,075 笔历史旧单清洗搬入</li>
                <li>• 表格转为只读历史存档</li>
              </ul>
              <div className="pt-2 text-[11px] text-indigo-400 font-medium border-t border-slate-800/80">
                👉 全员全面拥抱新系统
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Preparation Items */}
        <section className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <FileCheck2 className="w-6 h-6 text-emerald-400" />
                <span>六、需要准备的东西</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">为确保系统参数与业务数据无缝对接，在第 1 周内准备好以下资料即可：</p>
            </div>
            <span className="text-xs text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full font-bold">第 1 周就绪</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-emerald-300 flex items-center justify-between">
                <span>19 个班级完整课表</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">教务 / Becky</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                上课星期、时间、任课老师与 Zoom 链接，用于 TS Course 一键笛卡尔积建班与循环排课。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-teal-300 flex items-center justify-between">
                <span>最新标准化报价表</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Becky</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                含 JV 合作班独立定价、常规班多科折扣等，录入 TS Package 配套产品库。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-cyan-300 flex items-center justify-between">
                <span>佣金结算规则</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Aaron 老师</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                新生与旧生分佣比例、自拓与公司派单差异，用于配置 CommissionService 自动计算。
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-indigo-300 flex items-center justify-between">
                <span>银行流水 CSV 样例</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">Account</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                银行流水导出格式（表头/日期/金额/参考号），用于配置流水自动对账解析器。
              </p>
            </div>
          </div>
        </section>

        {/* Section 7: Interactive Enrollment Simulator */}
        <section id="simulator" className="glass-panel p-8 rounded-3xl border border-emerald-500/30 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">交互原型演示</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span>七、期制录单实时算期演示 (Enrollment Simulator)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">现场体验销售人员如何在 30 秒内录单一屏完成，系统实时计算准确到期区间</p>
            </div>
            <span className="text-xs text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full font-bold">100% 精确防呆</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            {/* Input Controls */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">1. 选择产品线与配套</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="regular">常规主修班 (BM + BI 组合套餐 - RM2,880)</option>
                  <option value="jv">JV 合作班 (Math + Sci 旗舰班)</option>
                  <option value="camp">假期特训营 (4期冲刺特训班)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">2. 起始年份</label>
                  <select
                    value={startYear}
                    onChange={(e) => setStartYear(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
                      <option key={y} value={y}>{y} 年</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">3. 起始期号</label>
                  <select
                    value={startTerm}
                    onChange={(e) => setStartTerm(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
                      <option key={t} value={t}>第 {t} 期</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">4. 购买期数</label>
                  <select
                    value={numTerms}
                    onChange={(e) => setNumTerms(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[1, 2, 3, 4, 5, 10, 20, 30, 40].map((n) => (
                      <option key={n} value={n}>{n} 期 ({n * 4} 堂课)</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                <div className="flex items-center space-x-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>无需勾选 120 个月份，系统底层按一年 10 期物理展开</span>
                </div>
              </div>
            </div>

            {/* Live Result Display */}
            <div className="lg:col-span-6">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/40 glow-emerald space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                  <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">系统实时开通回显</span>
                  <span className="px-2 py-0.5 text-[10px] rounded bg-emerald-500/20 text-emerald-300 font-mono">100% 精确</span>
                </div>

                <div className="space-y-3">
                  <div className="text-xs text-slate-300">
                    报读起止区间：
                    <div className="text-lg sm:text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
                      <span className="text-emerald-400">{startYear} 第 {startTerm} 期</span>
                      <ArrowRight className="w-5 h-5 text-slate-500" />
                      <span className="text-cyan-400">{endY} 第 {endT} 期</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">合计权限期数</span>
                      <span className="font-bold text-white text-sm">{numTerms} 期 ({numTerms * 4} 堂课)</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                      <span className="text-slate-400 block text-[10px]">防呆校验状态</span>
                      <span className="font-bold text-emerald-400 text-sm">✓ 无期号遗漏 (含2030-8)</span>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <span>销售录单即时可见，告别数格子算错！</span>
                  <span className="text-emerald-400 font-bold">2周内上线</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© 2026 TOP SCHOLAR EDUCATION GROUP SDN. BHD. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">
            内部系统方案汇报 · 基于 Top Scholar LMS 独立部署栈 · 汇报人: Elson
          </p>
        </div>
      </footer>
    </div>
  );
}

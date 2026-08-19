import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  AlertTriangle,
  Layers,
  Database,
  Clock,
  Play,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  FileSpreadsheet,
  Users,
  BookOpen,
  DollarSign,
  ArrowRight,
  GraduationCap,
  FileCheck2,
  SlidersHorizontal,
  Presentation,
  Maximize2,
  Minimize2,
  Calendar,
  Layers2,
  Cpu
} from 'lucide-react';

export default function App() {
  // Presentation Deck Mode State (Slide by Slide or Scroll View)
  const [isDeckMode, setIsDeckMode] = useState<boolean>(true);
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Term Calculator Simulator State
  const [startYear, setStartYear] = useState<number>(2026);
  const [startTerm, setStartTerm] = useState<number>(3);
  const [numTerms, setNumTerms] = useState<number>(10);
  const [selectedProduct, setSelectedProduct] = useState<string>('regular');

  // Slide Deck Definitions
  const slides = [
    {
      id: 'cover',
      tag: 'EXECUTIVE PROPOSAL',
      title: 'Top Scholar 销售管理系统 (CRM)',
      subtitle: '现况业务诊断、期制引擎与 2 周极速可用实施蓝图',
      presenter: '汇报人: Elson (IT & Marketing Executive)',
      audience: '致: Aaron老师 / Becky / YapJJ / Alen老师',
    },
    {
      id: 'problems',
      tag: '现状数据诊断',
      title: '一、现有 Google Sheet 运作中的 3 大关键痛点',
      subtitle: '基于 16 个分页、17,075 笔真实历史订单深度扫描',
    },
    {
      id: 'comparison',
      tag: '业务逻辑对比',
      title: '二、市面成熟系统与 Top Scholar 模式的对比与考量',
      subtitle: '以「期（Term）」为核心的时间原语，让日常操作更加顺畅精准',
    },
    {
      id: 'architecture',
      tag: '核心方案设计',
      title: '三、系统核心功能设计（含课程创建与排课）',
      subtitle: '覆盖产品建档、循环排课、一屏录单、银行流水自动对账全流程',
    },
    {
      id: 'menu_ia',
      tag: '后台信息架构',
      title: '四、LMS 后台菜单与信息架构 (Information Architecture)',
      subtitle: '在现有 Rocket LMS 架构上精准扩展，保持原生功能 100% 稳定',
    },
    {
      id: 'timeline',
      tag: '上线时间表',
      title: '五、开发与上线时间表（🔥 2 周内核心上线可用）',
      subtitle: '以最快速度止血，第 2 周销售正式进系统录单，停用 Google Sheet',
    },
    {
      id: 'preparation',
      tag: '配合准备事项',
      title: '六、需要准备的东西',
      subtitle: '确保业务数据与系统配置无缝对接的必要输入清单',
    },
    {
      id: 'simulator',
      tag: '交互原型演示',
      title: '七、期制录单实时算期演示 (Enrollment Simulator)',
      subtitle: '现场体验销售人员如何在 30 秒内一屏录单，系统自动秒级展开权限',
    }
  ];

  const totalSlides = slides.length;

  // Keyboard navigation for presentation mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isDeckMode) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDeckMode, totalSlides]);

  // Calculate End Term Formula (10 terms per year)
  const calculateEndTerm = (y: number, t: number, count: number) => {
    const totalTerms = (y * 10) + (t - 1) + (count - 1);
    const endY = Math.floor(totalTerms / 10);
    const endT = (totalTerms % 10) + 1;
    return { endY, endT };
  };

  const { endY, endT } = calculateEndTerm(startYear, startTerm, numTerms);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Black-Gold Navigation Bar */}
      <header className="sticky top-0 z-50 glass-black-gold border-b border-amber-500/20 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl gold-gradient-bg p-[1px] shadow-lg shadow-amber-500/10">
              <div className="w-full h-full bg-[#0d1017] rounded-[11px] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-base sm:text-lg tracking-tight gold-gradient-text">TOP SCHOLAR</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 font-medium">CRM v2.1</span>
              </div>
              <p className="text-[11px] text-slate-400">销售管理系统与期制权限引擎 — 汇报蓝图</p>
            </div>
          </div>

          {/* Mode Switcher & Slide Navigator */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => setIsDeckMode(!isDeckMode)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-400 border border-amber-500/30 text-xs font-semibold transition-all shadow-sm"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>{isDeckMode ? '演示模式 (PPT)' : '长页浏览模式'}</span>
            </button>

            <a
              href="https://topscholar.ecapp.my/admin"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium transition-all"
            >
              <span>真实 LMS 后台</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Presentation Deck Mode */}
      {isDeckMode ? (
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {/* Main Slide Card with Black-Gold Aesthetics */}
          <div className="flex-1 flex flex-col justify-center my-auto min-h-[560px]">
            <div className="glass-black-gold p-6 sm:p-12 rounded-3xl border border-amber-500/25 gold-border-glow relative overflow-hidden transition-all duration-300">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(212,175,55,0.08),transparent_70%)] pointer-events-none" />

              {/* Slide 0: Cover */}
              {currentSlide === 0 && (
                <div className="space-y-8 animate-fadeIn">
                  <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium tracking-wide">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{slides[0].tag}</span>
                  </div>

                  <div className="space-y-4">
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                      Top Scholar 销售管理系统 <br />
                      <span className="gold-gradient-text">
                        现况问题诊断与 2 周极速可用实施蓝图
                      </span>
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-lg max-w-3xl leading-relaxed">
                      告别 181 栏复杂脆弱的 Google Sheet。以 Top Scholar 独特的「<strong className="text-amber-300 font-semibold">期制（Term Engine）</strong>」为核心，实现
                      <strong className="text-white"> 笛卡尔积批量建班、整年循环排课、30 秒极速录单与银行流水自动对账</strong>。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-amber-500/20">
                    <div className="p-4 rounded-2xl bg-slate-900/60 border border-amber-500/15">
                      <div className="text-slate-400 text-xs">已扫描真实订单</div>
                      <div className="text-2xl font-bold text-white mt-1">17,075 笔</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">覆盖 16 个分页历史数据</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/60 border border-amber-500/15">
                      <div className="text-slate-400 text-xs">归一化真实学员</div>
                      <div className="text-2xl font-bold text-amber-300 mt-1">7,297 人</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">以家庭手机号聚合档案</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-900/60 border border-amber-500/15">
                      <div className="text-slate-400 text-xs">核心上线交付承诺</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">⚡ 2 周内停用表格</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">第 2 周销售正式进系统录单</div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-400 flex flex-wrap gap-4 pt-2">
                    <span className="text-amber-200/80">{slides[0].presenter}</span>
                    <span className="text-slate-600">•</span>
                    <span>{slides[0].audience}</span>
                  </div>
                </div>
              )}

              {/* Slide 1: 3 Problems */}
              {currentSlide === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[1].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[1].title}</h2>
                    <p className="text-xs text-slate-400">{slides[1].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                    <div className="p-6 rounded-2xl bg-slate-900/80 border border-red-500/30 space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 font-bold">1</div>
                      <h3 className="text-base font-bold text-white">收据造假，查不出来</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        曾有学生伪造几千令吉收据，销售看一眼就录入。直到出佣金阶段财务才发现未收到款项。
                      </p>
                      <div className="text-[11px] text-amber-300/90 pt-2 border-t border-slate-800">
                        🛡️ 需自建银行流水 CSV 自动对账放行佣金。
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">2</div>
                      <h3 className="text-base font-bold text-white">公式算错到期日，不报错</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        公式表中「2030-4.0」重复出现 2 次，而「2030-8.0」整条缺失，导致 2030 年附近的订单结束期数全部错位。
                      </p>
                      <div className="text-[11px] text-amber-300/90 pt-2 border-t border-slate-800">
                        ⚠️ 表格不会报警，只会静默算错。
                      </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-700/80 space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold">3</div>
                      <h3 className="text-base font-bold text-white">181 栏横向撑到极限</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        每张表包含 102 列打勾格子，升学需整行剪切跨表搬运，付款方式 17 种写法，1,176 笔日期空白。
                      </p>
                      <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                        📊 人工维护 6 张巨型表格容易误删公式。
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 2: Comparison */}
              {currentSlide === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[2].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[2].title}</h2>
                    <p className="text-xs text-slate-400">{slides[2].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                        <span className="text-sm font-bold text-slate-300">市面常规系统（按「自然月」设计）</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">标准成熟方案</span>
                      </div>
                      <ul className="text-xs text-slate-300 space-y-3">
                        <li className="flex items-start space-x-2">
                          <span className="text-slate-500 font-bold">•</span>
                          <span>以月份为单位：报读 10 期两科时，需要逐月勾选 120 个商品项。</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-slate-500 font-bold">•</span>
                          <span>一个科目在同期的 3 个时段需创建多个商品，商品库容易膨胀。</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-slate-500 font-bold">•</span>
                          <span>为配合期数，同事需在套餐名字手写「8.0」「9.0」「3期RM680」。</span>
                        </li>
                      </ul>
                      <p className="text-[11px] text-slate-400 italic pt-2">能满足常规培训，但在 Top Scholar 期制业务下需较多人工折衷。</p>
                    </div>

                    <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/40 glow-amber space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
                        <span className="text-sm font-bold text-amber-300">Top Scholar 期制引擎（按「期 (Term)」定制）</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">量身定制</span>
                      </div>
                      <ul className="text-xs text-slate-200 space-y-3">
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span><strong>解绑月份</strong>：选择「起始期 + 购买期数」，系统毫秒级一键展开权限。</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span><strong>笛卡尔积建班</strong>：学段×科目×时段，一键生成 19 个班级与整年 40 堂课表。</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                          <span><strong>自动对账</strong>：银行流水 CSV 自动比对，未对账订单自动冻结佣金。</span>
                        </li>
                      </ul>
                      <p className="text-[11px] text-amber-200/90 pt-2 font-medium">业务契合度极高，录单效率大幅提升，且完全不影响未来 LMS 核心升级。</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 3: Architecture & Course Creation */}
              {currentSlide === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[3].tag}</span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[3].title}</h2>
                      <p className="text-xs text-slate-400">{slides[3].subtitle}</p>
                    </div>
                    <span className="hidden sm:inline-block text-[11px] px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-medium">四大业务流转架构</span>
                  </div>

                  {/* Flow Architecture Diagram (Visualized Interactive Pipeline) */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#090d14] border border-amber-500/25 space-y-4 shadow-inner">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2">
                      <span className="font-semibold text-amber-300 flex items-center space-x-1.5">
                        <Layers2 className="w-3.5 h-3.5" />
                        <span>Top Scholar CRM 核心业务数据流转图 (Graph Pipeline)</span>
                      </span>
                      <span className="text-[10px] text-slate-500">端到端期制闭环</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
                      {/* Step 1 */}
                      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/20 space-y-2 relative group hover:border-amber-500/50 transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold">1. 产品与排课</span>
                          <span className="text-[10px] text-slate-500 font-mono">STEP 01</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="font-bold text-white">TS Course Create</div>
                          <div className="text-[11px] text-slate-400">学段×科目×时段笛卡尔积</div>
                          <div className="text-[11px] text-amber-300">一键生成 19 个班级与排课</div>
                        </div>
                        <div className="pt-1 text-[10px] text-slate-500 border-t border-slate-800">
                          ➔ TS Package 配套 (解绑月份)
                        </div>
                      </div>

                      {/* Step 2 */}
                      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/40 glow-amber space-y-2 relative group transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold">2. 销售进单 (核心)</span>
                          <span className="text-[10px] text-amber-400 font-mono">STEP 02</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="font-bold text-amber-200">Enrollment 极速录单</div>
                          <div className="text-[11px] text-slate-300">11 个字段一屏 30 秒搞定</div>
                          <div className="text-[11px] text-amber-400 font-semibold">期制引擎毫秒级展开区间</div>
                        </div>
                        <div className="pt-1 text-[10px] text-slate-400 border-t border-slate-800">
                          ➔ 物理防呆无重复开课
                        </div>
                      </div>

                      {/* Step 3 */}
                      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/20 space-y-2 relative group hover:border-cyan-500/50 transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-bold">3. 财务与对账</span>
                          <span className="text-[10px] text-slate-500 font-mono">STEP 03</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="font-bold text-white">Payment Verification</div>
                          <div className="text-[11px] text-slate-400">收据强制上传 + 银行流水导入</div>
                          <div className="text-[11px] text-cyan-300">自动三要素匹配 (金额/日期/单号)</div>
                        </div>
                        <div className="pt-1 text-[10px] text-slate-500 border-t border-slate-800">
                          ➔ 未核验佣金安全锁定
                        </div>
                      </div>

                      {/* Step 4 */}
                      <div className="p-3.5 rounded-xl bg-slate-900/90 border border-indigo-500/20 space-y-2 relative group hover:border-indigo-500/50 transition-all">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-bold">4. 学籍与数据</span>
                          <span className="text-[10px] text-slate-500 font-mono">STEP 04</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="font-bold text-white">Students & Reports</div>
                          <div className="text-[11px] text-slate-400">家庭户档案 + 多维透视报表</div>
                          <div className="text-[11px] text-indigo-300">按期/按科目/按销售员分析</div>
                        </div>
                        <div className="pt-1 text-[10px] text-slate-500 border-t border-slate-800">
                          ➔ 提前 1~2 期续费预警
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Feature Breakdown Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                      <strong className="text-amber-300 block mb-1">① 笛卡尔积建 19 班</strong>
                      勾选学段×科目×时段一次生成全校班级，循环排课整年 40 堂。
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                      <strong className="text-amber-300 block mb-1">② 一屏录单与区间回显</strong>
                      实时反馈起止期数区间，数据库唯一复合索引防重复录单。
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                      <strong className="text-cyan-300 block mb-1">③ 银行流水自动对账</strong>
                      Account 每周导入流水 CSV，杜绝假收据套取佣金风险。
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                      <strong className="text-indigo-300 block mb-1">④ 家庭户聚合档案</strong>
                      家长手机聚合多子女就读史，提供可视化续费看板。
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 4: Menu IA */}
              {currentSlide === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[4].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[4].title}</h2>
                    <p className="text-xs text-slate-400">{slides[4].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="text-xs font-bold text-amber-300 border-b border-slate-800 pb-2">
                        📚 Education 分区（追加子组）
                      </div>
                      <div className="space-y-1.5 text-xs text-slate-300">
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          <strong>TS Course Create</strong><br />
                          <span className="text-[10px] text-slate-400">笛卡尔积一键生成 19 班 + 40 堂课排课</span>
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          <strong>TS Package</strong><br />
                          <span className="text-[10px] text-slate-400">配套目录：期数/科目/定价/活动</span>
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          <strong>TS Course Listing</strong><br />
                          <span className="text-[10px] text-slate-400">19 个班级在读与期课表总览</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/40 glow-amber space-y-2">
                      <div className="text-xs font-bold text-amber-300 border-b border-amber-500/20 pb-2">
                        💼 ➕ CRM Sales（新增顶级专区）
                      </div>
                      <div className="space-y-1.5 text-xs text-slate-200">
                        <div className="p-2 bg-amber-500/10 rounded border border-amber-500/30 font-semibold text-amber-200">
                          📝 Enrollment（一屏极速录单 · 核心）
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          📋 Enrollment List（报读流水清单）
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          👥 Students（学籍档案 · 家庭户聚合）
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          📈 Sales Report（多维报表 · 按期透视）
                        </div>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="text-xs font-bold text-cyan-300 border-b border-slate-800 pb-2">
                        💳 Financial 分区（追加核验）
                      </div>
                      <div className="space-y-1.5 text-xs text-slate-300">
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          <strong>Payment Verification</strong><br />
                          <span className="text-[10px] text-slate-400">收据强制核验 + 银行流水自动对账</span>
                        </div>
                        <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                          <strong>Sales Financial Analysis</strong><br />
                          <span className="text-[10px] text-slate-400">销售财务分析、客单价与佣金看板</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 5: Timeline */}
              {currentSlide === 5 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[5].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[5].title}</h2>
                    <p className="text-xs text-slate-400">{slides[5].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                      <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 1 周 (8/20~8/26)</span>
                      <h4 className="font-bold text-sm text-white">产品与班级排课</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        • 干净期日历上线<br />
                        • TS Course 笛卡尔积建 19 班<br />
                        • TS Package 配套目录建档
                      </p>
                      <div className="text-[10px] text-amber-400 pt-2 border-t border-slate-800">👉 教务完成班级与价目配置</div>
                    </div>

                    <div className="p-5 rounded-2xl bg-amber-950/30 border-2 border-amber-500/60 glow-amber space-y-2.5">
                      <span className="text-[10px] font-bold text-amber-300 px-2 py-0.5 bg-amber-500/20 rounded">第 2 周 (8/27~9/02) 🎯</span>
                      <h4 className="font-bold text-sm text-amber-300">销售正式进系统录单！</h4>
                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        • <strong>Enrollment 一屏录单上线</strong><br />
                        • 期制权限自动展开与生效<br />
                        • 学员端同步显示上课权限
                      </p>
                      <div className="text-[10px] text-amber-300 font-bold pt-2 border-t border-amber-500/30">🏆 彻底停止打 Google Sheet</div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                      <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 3 周 (9/03~9/09)</span>
                      <h4 className="font-bold text-sm text-white">收据核验与对账</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        • 收据强制上传<br />
                        • 银行流水 CSV 导入比对<br />
                        • 佣金安全锁启用
                      </p>
                      <div className="text-[10px] text-cyan-400 pt-2 border-t border-slate-800">👉 杜绝假收据套取佣金</div>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                      <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 4 周 (9/10~9/16)</span>
                      <h4 className="font-bold text-sm text-white">多维报表与旧单搬迁</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        • Sales Report 多维透视<br />
                        • 17,075 笔历史旧单清洗搬入<br />
                        • 表格转为只读历史存档
                      </p>
                      <div className="text-[10px] text-indigo-400 pt-2 border-t border-slate-800">👉 全员全面拥抱新系统</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 6: Preparation Items */}
              {currentSlide === 6 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[6].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[6].title}</h2>
                    <p className="text-xs text-slate-400">{slides[6].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-amber-300">19 个班级完整课表</h4>
                        <span className="text-[10px] text-slate-400">教务 / Becky</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        包含上课星期、时间、任课老师与 Zoom 链接，用于 TS Course 一键建班与排课。
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-amber-300">最新标准化报价表</h4>
                        <span className="text-[10px] text-slate-400">Becky</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        含 JV 合作班独立定价、常规班多科折扣等，录入 TS Package 配套产品库。
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-amber-300">佣金结算规则</h4>
                        <span className="text-[10px] text-slate-400">Aaron 老师</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        新生与旧生分佣比例、自拓与公司派单差异，用于配置 CommissionService 自动分佣。
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-amber-300">银行流水 CSV 样例</h4>
                        <span className="text-[10px] text-slate-400">Account</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        银行流水导出格式（表头/日期/金额/参考号），用于配置流水自动对账解析规则。
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 7: Simulator */}
              {currentSlide === 7 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{slides[7].tag}</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">{slides[7].title}</h2>
                    <p className="text-xs text-slate-400">{slides[7].subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
                    <div className="lg:col-span-6 space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">1. 选择产品线与配套</label>
                        <select
                          value={selectedProduct}
                          onChange={(e) => setSelectedProduct(e.target.value)}
                          className="w-full bg-slate-950 border border-amber-500/30 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="regular">常规主修班 (BM + BI 组合套餐 - RM2,880)</option>
                          <option value="jv">JV 合作班 (Math + Sci 旗舰班)</option>
                          <option value="camp">假期特训营 (4期冲刺特训班)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">2. 起始年份</label>
                          <select
                            value={startYear}
                            onChange={(e) => setStartYear(Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            {[2025, 2026, 2027, 2028, 2029, 2030].map((y) => (
                              <option key={y} value={y}>{y} 年</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">3. 起始期号</label>
                          <select
                            value={startTerm}
                            onChange={(e) => setStartTerm(Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
                              <option key={t} value={t}>第 {t} 期</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">4. 购买期数</label>
                          <select
                            value={numTerms}
                            onChange={(e) => setNumTerms(Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            {[1, 2, 3, 4, 5, 10, 20, 30, 40].map((n) => (
                              <option key={n} value={n}>{n} 期 ({n * 4} 堂)</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/20 text-[11px] text-slate-300 flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>自动跳过 11、12 月，底层一年 10 期物理展开，不依赖表格公式</span>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/40 gold-border-glow space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
                          <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">系统即时开通反馈</span>
                          <span className="px-2 py-0.5 text-[10px] rounded bg-amber-500/20 text-amber-300 font-mono">100% 精确</span>
                        </div>

                        <div className="space-y-3">
                          <div className="text-xs text-slate-300">
                            报读起止区间：
                            <div className="text-lg sm:text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
                              <span className="text-amber-400">{startYear} 第 {startTerm} 期</span>
                              <ArrowRight className="w-4 h-4 text-slate-500" />
                              <span className="text-cyan-400">{endY} 第 {endT} 期</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">合计权限期数</span>
                              <span className="font-bold text-white text-sm">{numTerms} 期 ({numTerms * 4} 堂课)</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                              <span className="text-slate-400 block text-[10px]">防呆校验状态</span>
                              <span className="font-bold text-amber-400 text-sm">✓ 无遗漏 (含2030-8)</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                          <span>销售录单即时可见，告别数格子！</span>
                          <span className="text-amber-300 font-bold">2周内上线</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Slide Deck Navigation Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-amber-500/15">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-mono">
                Slide {currentSlide + 1} / {totalSlides}
              </span>
              <div className="flex space-x-1">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentSlide === idx ? 'w-6 bg-amber-400' : 'bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev))}
                disabled={currentSlide === 0}
                className="p-2 rounded-xl bg-slate-900 border border-amber-500/20 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev < totalSlides - 1 ? prev + 1 : prev))}
                disabled={currentSlide === totalSlides - 1}
                className="p-2 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-bold hover:brightness-110 disabled:opacity-30 transition-all shadow-md shadow-amber-500/20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Scroll Full-Page Presentation Mode */
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 space-y-12 animate-fadeIn">
          {/* Cover Section */}
          <section className="glass-black-gold p-8 sm:p-12 rounded-3xl border border-amber-500/25 gold-border-glow space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>EXECUTIVE REPORT</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Top Scholar 销售管理系统 <br />
              <span className="gold-gradient-text">
                现况问题诊断与 2 周极速可用实施蓝图
              </span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
              全面取代 181 列复杂脆弱的 Google Sheet。以 Top Scholar 独特的「期制（Term Engine）」为核心，实现
              <strong> 笛卡尔积批量建班、整年循环排课、30秒一屏录单与银行流水自动对账</strong>。
            </p>
          </section>

          {/* Section 1: 3 Problems */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                <span>一、现有 Google Sheet 运作中的 3 大关键痛点</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">基于 16 个分页、17,075 笔真实订单数据扫描分析</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-red-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 font-bold">1</div>
                <h3 className="text-base font-bold text-white">收据造假，查不出来</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  曾有学生伪造几千令吉收据，销售看一眼就录入。直到出佣金阶段财务才发现未收到款项。
                </p>
                <div className="text-[11px] text-amber-300/90 pt-2 border-t border-slate-800">
                  🛡️ 需自建银行流水 CSV 自动对账放行佣金。
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/70 border border-amber-500/30 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">2</div>
                <h3 className="text-base font-bold text-white">公式算错到期日，不报错</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  公式表中「2030-4.0」重复出现 2 次，而「2030-8.0」整条缺失，导致 2030 年附近的订单结束期数全部错位。
                </p>
                <div className="text-[11px] text-amber-300/90 pt-2 border-t border-slate-800">
                  ⚠️ 表格不会报警，只会静默算错。
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-700/80 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 font-bold">3</div>
                <h3 className="text-base font-bold text-white">181 栏横向撑到极限</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  每张表包含 102 列打勾格子，升学需整行剪切跨表搬运，付款方式 17 种写法，1,176 笔日期空白。
                </p>
                <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                  📊 人工维护 6 张巨型表格容易误删公式。
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Compare */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                <span>二、市面成熟系统与 Top Scholar 业务特性的对比与考量</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">外部系统功能很完整，但在我们特定「期制」流程上需要较多人工折衷</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-sm font-bold text-slate-300">市面常规系统（按「自然月」设计）</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">标准成熟方案</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-3">
                  <li className="flex items-start space-x-2">
                    <span className="text-slate-500 font-bold">•</span>
                    <span>以月份为单位：报读 10 期两科时，需要逐月勾选 120 个商品项。</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-slate-500 font-bold">•</span>
                    <span>一个科目在同期的 3 个时段需创建多个商品，商品库容易膨胀。</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-slate-500 font-bold">•</span>
                    <span>为配合期数，同事需在套餐名字手写「8.0」「9.0」「3期RM680」。</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/40 glow-amber space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-amber-500/20">
                  <span className="text-sm font-bold text-amber-300">Top Scholar 期制引擎（按「期 (Term)」定制）</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">量身定制</span>
                </div>
                <ul className="text-xs text-slate-200 space-y-3">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span><strong>解绑月份</strong>：选择「起始期 + 购买期数」，系统毫秒级一键展开权限。</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span><strong>笛卡尔积建班</strong>：学段×科目×时段，一键生成 19 个班级与整年 40 堂课表。</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span><strong>自动对账</strong>：银行流水 CSV 自动比对，未对账订单自动冻结佣金。</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: Features */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                  <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                  <span>三、系统核心功能设计（含课程创建与排课）</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">覆盖产品建档、循环排课、一屏录单与财务核验全流程</p>
              </div>
              <span className="hidden sm:inline-block text-xs px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-medium">四大业务流转架构</span>
            </div>

            {/* Visual Pipeline Flowchart matching Mermaid graph */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#090d14] border border-amber-500/25 space-y-4 shadow-inner">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-semibold text-amber-300 flex items-center space-x-1.5">
                  <Layers2 className="w-4 h-4" />
                  <span>CRM 核心业务数据流转流程图 (Graph Pipeline)</span>
                </span>
                <span className="text-[11px] text-slate-500 font-mono">端到端期制闭环</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                {/* Stage 1 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/20 space-y-2.5 hover:border-amber-500/50 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold">1. 产品与排课</span>
                    <span className="text-[10px] text-slate-500 font-mono">STEP 01</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white text-sm">TS Course Create</div>
                    <div className="text-slate-400">学段×科目×时段笛卡尔积</div>
                    <div className="text-amber-300 font-medium">一键生成 19 个班级与排课</div>
                  </div>
                  <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-800">
                    ➔ TS Package 配套 (解绑月份)
                  </div>
                </div>

                {/* Stage 2 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/40 glow-amber space-y-2.5 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 font-bold">2. 销售进单 (核心)</span>
                    <span className="text-[10px] text-amber-400 font-mono">STEP 02</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-amber-200 text-sm">Enrollment 极速录单</div>
                    <div className="text-slate-300">11 个字段一屏 30 秒搞定</div>
                    <div className="text-amber-400 font-semibold">期制引擎毫秒级展开区间</div>
                  </div>
                  <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-800">
                    ➔ 物理防呆无重复开课
                  </div>
                </div>

                {/* Stage 3 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 space-y-2.5 hover:border-cyan-500/50 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-bold">3. 财务与对账</span>
                    <span className="text-[10px] text-slate-500 font-mono">STEP 03</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white text-sm">Payment Verification</div>
                    <div className="text-slate-400">收据强制上传 + 银行流水导入</div>
                    <div className="text-cyan-300 font-medium">自动三要素匹配 (金额/日期/单号)</div>
                  </div>
                  <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-800">
                    ➔ 未核验佣金安全锁定
                  </div>
                </div>

                {/* Stage 4 */}
                <div className="p-4 rounded-xl bg-slate-900/90 border border-indigo-500/20 space-y-2.5 hover:border-indigo-500/50 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-bold">4. 学籍与数据</span>
                    <span className="text-[10px] text-slate-500 font-mono">STEP 04</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white text-sm">Students & Reports</div>
                    <div className="text-slate-400">家庭户档案 + 多维透视报表</div>
                    <div className="text-indigo-300 font-medium">按期/按科目/按销售员分析</div>
                  </div>
                  <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-800">
                    ➔ 提前 1~2 期续费预警
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">01</div>
                <h4 className="font-bold text-sm text-white">产品与排课整年</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • <strong>TS Course Create</strong>：笛卡尔积批量生成 19 个班，并循环排课 40 堂。<br />
                  • <strong>TS Package</strong>：管理 5 大产品线配套，期数解绑月份。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">02</div>
                <h4 className="font-bold text-sm text-white">一屏极速录单</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • <strong>Enrollment 录单</strong>：11 个必填字段，30 秒完成录入。<br />
                  • 实时回显到期区间（如 2026 第 3 期 ➔ 2027 第 2 期），物理防呆。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">03</div>
                <h4 className="font-bold text-sm text-white">财务自动核验</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • <strong>Payment Verification</strong>：强制收据上传。<br />
                  • 导入银行流水 CSV 自动三要素比对，未对账佣金保持锁定。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/20 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold text-xs">04</div>
                <h4 className="font-bold text-sm text-white">学籍与多维报表</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  • <strong>Students 学籍中心</strong>：家庭户手机号聚合。<br />
                  • <strong>Sales Report</strong>：按期数/科目/销售员多维透视，到期前 1~2 期预警。
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Menu IA */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                <span>四、LMS 后台菜单与信息架构</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">在现有 Rocket LMS 架构上精准扩展，保持原生功能 100% 稳定</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-amber-300 border-b border-slate-800 pb-2">
                  📚 Education 分区（追加子组）
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    <strong>TS Course Create</strong><br />
                    <span className="text-[10px] text-slate-400">笛卡尔积一键生成 19 班 + 40 堂课排课</span>
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    <strong>TS Package</strong><br />
                    <span className="text-[10px] text-slate-400">配套目录：期数/科目/定价/活动</span>
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    <strong>TS Course Listing</strong><br />
                    <span className="text-[10px] text-slate-400">19 个班级在读与期课表总览</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-amber-500/40 glow-amber space-y-2">
                <div className="text-xs font-bold text-amber-300 border-b border-amber-500/20 pb-2">
                  💼 ➕ CRM Sales（新增顶级专区）
                </div>
                <div className="space-y-1.5 text-xs text-slate-200">
                  <div className="p-2 bg-amber-500/10 rounded border border-amber-500/30 font-semibold text-amber-200">
                    📝 Enrollment（一屏极速录单 · 核心）
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    📋 Enrollment List（报读流水清单）
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    👥 Students（学籍档案 · 家庭户聚合）
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    📈 Sales Report（多维报表 · 按期透视）
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="text-xs font-bold text-cyan-300 border-b border-slate-800 pb-2">
                  💳 Financial 分区（追加核验）
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    <strong>Payment Verification</strong><br />
                    <span className="text-[10px] text-slate-400">收据强制核验 + 银行流水自动对账</span>
                  </div>
                  <div className="p-2 bg-slate-950/60 rounded border border-slate-800">
                    <strong>Sales Financial Analysis</strong><br />
                    <span className="text-[10px] text-slate-400">销售财务分析、客单价与佣金看板</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Timeline */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                <span>五、开发与上线时间表（🔥 2 周内核心上线可用）</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">以最快速度止血，第 2 周销售正式进系统录单，停用 Google Sheet</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 1 周 (8/20~8/26)</span>
                <h4 className="font-bold text-sm text-white">产品与班级排课</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  • 干净期日历上线<br />
                  • TS Course 笛卡尔积建 19 班<br />
                  • TS Package 配套目录建档
                </p>
                <div className="text-[10px] text-amber-400 pt-2 border-t border-slate-800">👉 教务完成班级与价目配置</div>
              </div>

              <div className="p-5 rounded-2xl bg-amber-950/30 border-2 border-amber-500/60 glow-amber space-y-2.5">
                <span className="text-[10px] font-bold text-amber-300 px-2 py-0.5 bg-amber-500/20 rounded">第 2 周 (8/27~9/02) 🎯</span>
                <h4 className="font-bold text-sm text-amber-300">销售正式进系统录单！</h4>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  • <strong>Enrollment 一屏录单上线</strong><br />
                  • 期制权限自动展开与生效<br />
                  • 学员端同步显示上课权限
                </p>
                <div className="text-[10px] text-amber-300 font-bold pt-2 border-t border-amber-500/30">🏆 彻底停止打 Google Sheet</div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 3 周 (9/03~9/09)</span>
                <h4 className="font-bold text-sm text-white">收据核验与对账</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  • 收据强制上传<br />
                  • 银行流水 CSV 导入比对<br />
                  • 佣金安全锁启用
                </p>
                <div className="text-[10px] text-cyan-400 pt-2 border-t border-slate-800">👉 杜绝假收据套取佣金</div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 bg-slate-800 rounded">第 4 周 (9/10~9/16)</span>
                <h4 className="font-bold text-sm text-white">多维报表与旧单搬迁</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  • Sales Report 多维透视<br />
                  • 17,075 笔历史旧单清洗搬入<br />
                  • 表格转为只读历史存档
                </p>
                <div className="text-[10px] text-indigo-400 pt-2 border-t border-slate-800">👉 全员全面拥抱新系统</div>
              </div>
            </div>
          </section>

          {/* Section 6: Preparation */}
          <section className="glass-black-gold p-8 rounded-3xl border border-amber-500/20 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                <span className="w-2.5 h-6 rounded-full bg-amber-400 inline-block" />
                <span>六、需要准备的东西</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">为确保系统参数与业务数据无缝对接，在第 1 周内准备好以下资料即可</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-amber-300">19 个班级完整课表</h4>
                  <span className="text-[10px] text-slate-400">教务 / Becky</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  包含上课星期、时间、任课老师与 Zoom 链接，用于 TS Course 一键建班与排课。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-amber-300">最新标准化报价表</h4>
                  <span className="text-[10px] text-slate-400">Becky</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  含 JV 合作班独立定价、常规班多科折扣等，录入 TS Package 配套产品库。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-amber-300">佣金结算规则</h4>
                  <span className="text-[10px] text-slate-400">Aaron 老师</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  新生与旧生分佣比例、自拓与公司派单差异，用于配置 CommissionService 自动分佣。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-amber-300">银行流水 CSV 样例</h4>
                  <span className="text-[10px] text-slate-400">Account</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  银行流水导出格式（表头/日期/金额/参考号），用于配置流水自动对账解析规则。
                </p>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Presentation Footer */}
      <footer className="border-t border-amber-500/15 bg-[#05070a] py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-1.5">
          <p className="text-amber-200/80 font-medium">© 2026 TOP SCHOLAR EDUCATION GROUP SDN. BHD. All rights reserved.</p>
          <p className="text-[11px] text-slate-500">
            内部系统方案汇报 · 基于 Top Scholar LMS 独立部署栈 · 汇报人: Elson
          </p>
        </div>
      </footer>
    </div>
  );
}

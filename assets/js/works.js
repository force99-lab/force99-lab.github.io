/* ============================================================































   works.js  —  作品数据（集中管理，添加作品只需在此追加一条）































   字段说明：































     type   : 'article' 文章 | 'animation' HTML动画 | 'solve' 解题 | 'video' 视频 | 'work' 作品































     title  : 标题































     desc   : 一句话简介































     icon   : 封面图标（emoji，也可用 SVG）































     link   : 链接（文章页 / 动画 html / 视频地址 / 作品页）































     date   : 日期 YYYY-MM-DD































     tag    : 标签（可选）































   ============================================================ */































const WORKS = [































  /* ---------------- 文章 ---------------- */































  {































    type:"article", title:"2026年高考物理压轴题系统性分析",































    desc:"逐题拆解 2026 高考物理压轴题的命题思路、模型建构与解题通法。",































    icon:"🏅", link:"articles/2026-gaokao-physics-final-analysis.html", date:"2026-08-13", tag:"高考研究"































  },































  {































    type:"article", title:"高三物理一轮复习的四条主线",































    desc:"以「概念—模型—方法—误差」为主线重构复习框架，提升课堂效率。",































    icon:"📐", link:"articles/sample.html", date:"2026-07-20", tag:"复习策略"































  },































  {































    type:"article", title:"楞次定律的三种理解层次",































    desc:"从「阻碍」到「能量守恒」再到「动力学」，逐层拆解教学难点。",































    icon:"🧲", link:"articles/sample.html", date:"2026-06-11", tag:"电磁学"































  },































  {































    type:"article", title:"把实验搬进课堂：低成本演示装置设计",































    desc:"用日常材料搭建可量化演示实验，让抽象规律看得见。",































    icon:"🔬", link:"articles/sample.html", date:"2026-05-02", tag:"实验教学"































  },































  {































    type:"article", title:"物理如何「开窍」· 教育理论重构（实例版）",































    desc:"以「开窍」为核心重构物理教学：从直觉唤醒到模型建构的实例路径。",































    icon:"💡", link:"articles/物理开窍教育理论文章.html", date:"2026-08-14", tag:"教育理论"































  },















  {







    type:"article", title:"物理笔忌：从课堂复印机到思维炼炉",







    desc:"反思物理课堂中的“复印机式”灌输，倡导把课堂从知识搬运变为思维炼炉。",







    icon:"✍️", link:"articles/physics-pitfalls.html", date:"2026-08-14", tag:"教学反思"







  },















  {



    type:"article", title:"从漫灌到导灌：高中物理课堂讲授法的内涵重塑与实践路径",



    desc:"从“漫灌”式讲授转向“导灌”式讲授，重塑高中物理课堂讲授法的内涵与实践路径。",



    icon:"📝", link:"articles/从漫灌到导灌.html", date:"2026-08-24", tag:"教学实践"



  },







  /* ---------------- HTML 动画 ---------------- */































  {































    type:"animation", title:"三棱镜色散",































    desc:"白光经三棱镜分解为七色光谱，直观演示光的色散与折射率。",































    icon:"🌈", cover:"assets/img/prism-dispersion-cover.png",































    link:"animations/三棱镜色散.html", date:"2026-08-14", tag:"光学"































  },































  {































    type:"animation", title:"波的叠加原理",































    desc:"双波源反向传播、质点依次被带动与脉冲模式，直观演示波的叠加。",































    icon:"🌊", cover:"assets/img/wave-superposition-cover.png",































    link:"animations/wave-superposition.html", date:"2026-08-13", tag:"波动"































  },































  {































    type:"animation", title:"波的反射与驻波",































    desc:"行波遇壁反射，与入射波叠加形成驻波，直观呈现波节与波腹。",































    icon:"〰️", cover:"assets/img/wave-reflection-standing-cover.png",































    link:"animations/wave-reflection-standing.html", date:"2026-08-13", tag:"波动"































  },































  {































    type:"animation", title:"纵波的产生",































    desc:"质点沿波传播方向振动，演示疏密相间的纵波形成过程。",































    icon:"📳", cover:"assets/img/longitudinal-wave-cover.png",































    link:"animations/longitudinal-wave.html", date:"2026-08-13", tag:"波动"































  },































  {































    type:"animation", title:"驻波的产生",































    desc:"两列同频反向波叠加，形成稳定波节与波腹的驻波图样。",































    icon:"🌐", cover:"assets/img/standing-wave-cover.png",































    link:"animations/standing-wave.html", date:"2026-08-13", tag:"波动"































  },































 {































    type:"animation", title:"示波器工作原理",































    desc:"演示电子束在电场中偏转、逐点扫描合成波形，直观呈现示波器成像原理。",































    icon:"📺", cover:"assets/img/oscilloscope-cover.jpg",































    link:"animations/oscilloscope.html", date:"2026-08-13", tag:"电学"































  },































  {































    type:"animation", title:"游标卡尺交互动画",































    desc:"10/20 分度游标卡尺的刻度原理与加减法读数交互演示。",































    icon:"📏", cover:"assets/img/vernier-caliper-cover.jpg",































    link:"animations/vernier-caliper.html", date:"2026-08-14", tag:"测量"































  },































  {































    type:"animation", title:"圆形磁场区·磁聚焦与磁发散",































    desc:"带电粒子在圆形边界磁场中的聚焦与发散轨迹交互演示。",































    icon:"🧲", cover:"assets/img/circular-bfield-focus-cover.jpg",































    link:"animations/circular-bfield-focus.html", date:"2026-08-14", tag:"电磁学"































  },































  {































    type:"animation", title:"带电粒子射入圆形边界磁场",































    desc:"粒子射入圆形边界磁场的偏转、临界与边界轨迹分析。",































    icon:"⚡", cover:"assets/img/charged-particle-circular-boundary-cover.jpg",































    link:"animations/charged-particle-circular-boundary.html", date:"2026-08-14", tag:"电磁学"































  },































  {































    type:"animation", title:"斜抛运动",































    desc:"二维斜抛运动的轨迹、射程与最高点交互演示。",































    icon:"🎯", cover:"assets/img/oblique-projectile-cover.png",































    link:"animations/oblique-projectile.html", date:"2026-08-14", tag:"力学"































  },































  {































    type:"animation", title:"波的反向与驻波",































    desc:"入射波与反向波叠加形成驻波，演示波节与波腹。",































    icon:"〰️", cover:"assets/img/wave-reflection-standing-2-cover.jpg",































    link:"animations/wave-reflection-standing-2.html", date:"2026-08-14", tag:"波动"































  },































  {































    type:"animation", title:"放射源粒子在匀强磁场中的运动",































    desc:"放射源向各方向发射带电粒子，在匀强磁场中做圆周运动。",































    icon:"☢️", cover:"assets/img/magnetic-radioactive-source-cover.jpg",































    link:"animations/磁场放射源粒子.html", date:"2026-08-14", tag:"电磁学"































  },































    {







    type:"animation", title:"运动学追赶动画",







    desc:"两物体直线追赶的运动学动画，可调初始间距与速度，直观演示追及过程与方法。",







    icon:"🏃", cover:"assets/img/kinematics-chase-cover.png", link:"animations/kinematics-chase.html", date:"2026-08-17", tag:"运动学"







  },















  {







    type:"animation", title:"匀变速位移逼近",







    desc:"匀变速直线运动中用矩形条逼近位移，直观演示极限思想与 v-t 图面积含义。",







    icon:"📐", cover:"assets/img/uniform-acceleration-displacement-cover.png", link:"animations/uniform-acceleration-displacement.html", date:"2026-08-17", tag:"运动学"







  },















  {







    type:"animation", title:"高中物理实验数据处理系统",







    desc:"高中物理实验数据处理系统：数据记录、数据变换、坐标建立、描点、线形拟合、由线出结果。",







    icon:"📊", link:"animations/物理实验数据处理系统.html", date:"2026-08-18", tag:"实验探究"







  },















  {

    type:"animation", title:"七彩喷泉粒子动画",

    desc:"喷泉彩色粒子动画，演示水流喷射与粒子扩散的视觉效果。",

    icon:"💧", cover:"assets/img/fountain-cover.png", link:"animations/fountain_animation.html", date:"2026-08-27", tag:"流体动画"

  },



    {

    type:"animation", title:"带电粒子在环形磁场中的运动",

    desc:"带电粒子在环形磁场中的圆周运动与偏转动画演示。",

    icon:"⭕", cover:"assets/img/ring-field-cover.png", link:"animations/环形磁场_particle_ring_field.html", date:"2026-08-27", tag:"电磁学"

  },



/* ---------------- 解题 ------------

  /* ---------------- 解题 -----------

  

  {

      type:"animation", title:"光通过半圆形玻璃砖·时序生长",

      desc:"光从空气射入半圆形玻璃砖的折射动画，展示入射角、折射角与折射率关系，时序生长演示光路。",

      icon:"💎", cover:"assets/img/glass-brick-cover.png", link:"animations/glass-brick-refraction.html", date:"2026-08-27", tag:"光学"

    },

  /* ---------------- 解题 ---------------- */































  {































    type:"solve", title:"2026湖北高考物理压轴题",































    desc:"电场与磁场中的往复运动综合题，分步拆解高考压轴难点。",































    icon:"🏆", link:"solutions/2026-hubei-final.html", cover:"assets/img/2026-hubei-final-cover.jpg", date:"2026-08-13", tag:"高考压轴"































  },































  /* ---- 题典三页式解题讲解（2026-08-14 批量注册）---- */















  {















    type:"solve", title:"2025河南卷T3 · 磁场电场复合场",















    desc:"复合场中粒子的偏转与运动，三步拆解电场+磁场综合题。",















    icon:"🧲", link:"solutions/magnetic2_animation.html", cover:"assets/img/2025-henan-t3-cover.png", date:"2026-08-14", tag:"电磁学"















  },















  {















    type:"solve", title:"2026四川卷T15 · 带电粒子在组合磁场中的运动",















    desc:"组合磁场中粒子的临界与周期性运动，逐问拆解。",















    icon:"🌀", link:"solutions/magnetic3_animation.html", cover:"assets/img/2026-sichuan-t15-cover.png", date:"2026-08-14", tag:"电磁学"















  },















  {















    type:"solve", title:"2025甘肃卷T10 · 托卡马克环形磁场（三粒子轨迹）",















    desc:"托卡马克截面磁场中三类粒子的轨迹比较与半径判定。",















    icon:"⚛️", link:"solutions/magnetic4_animation.html", cover:"assets/img/2025-gansu-cover.png", date:"2026-08-14", tag:"电磁学"















  },















  {















    type:"solve", title:"2025广西卷T10 · 速度选择器与偏转磁场",















    desc:"速度选择器筛选原理 + 偏转磁场中的圆周运动通法。",















    icon:"🎯", link:"solutions/magnetic5_animation.html", cover:"assets/img/2025-guangxi-cover.png", date:"2026-08-14", tag:"电磁学"















  },















  {















    type:"solve", title:"2025广东深圳三模 · 叠加场中小球的运动",















    desc:"叠加场中小球受力与运动过程的分段拆解。",















    icon:"🔋", link:"solutions/magnetic6_animation.html", cover:"solutions/magnetic6_animation.png", date:"2026-08-14", tag:"电磁学"















  },















  {















    type:"solve", title:"2026宁夏吴忠三模T24 · 圆弧槽与弹簧",















    desc:"圆弧槽+弹簧系统的能量与动量综合，分步建模。",















    icon:"🪀", link:"solutions/mock_exam_animation.html", cover:"solutions/mock_exam_animation.png", date:"2026-08-14", tag:"力学"















  },















  {















    type:"solve", title:"2026广东高考物理 · 球形机器人跳跃",















    desc:"球形机器人跳跃的能量转化与动力学过程拆解。",















    icon:"🤖", link:"solutions/physics_animation.html", cover:"assets/img/2026-guangdong-cover.png", date:"2026-08-14", tag:"力学"















  },







  {







    type:"solve",







    title:"2026黑吉辽蒙T14 · 单摆碰撞弹簧系统",







    desc:"单摆与弹簧系统的碰撞综合问题，三页式交互讲解：试题环绕、物理过程动画、交互式填空解题。",







    icon:"🪀",







    cover:"assets/img/doc7-solve-cover.png",







    link:"solutions/doc7_animation.html",







    date:"2026-08-16",







    tag:"力学"







  },







  {







    type:"solve",







    title:"2026云南卷T15 · 弹球游戏装置",







    desc:"弹球游戏装置的碰撞与能量综合问题，三页式交互讲解：试题环绕、物理过程动画、交互式填空解题。",







    icon:"🔵",







    cover:"assets/img/doc4-solve-cover.png",







    link:"solutions/doc4_animation.html",







    date:"2026-08-16",







    tag:"力学"







  },































    {







    type:"solve", title:"2026黑吉辽蒙T15 解题",







    desc:"2026 黑吉辽蒙高考物理压轴题分步拆解：电场+磁场+能量分析完整解题过程。",







    icon:"💡", cover:"assets/img/2026-heijiliaomeng-t15-cover.png", link:"solutions/2026-heijiliaomeng-t15-solution.html", date:"2026-08-17", tag:"高考压轴"







  },















  /* ---------------- 视频 ---------------- */































  {































    type:"video", title:"钱塘大潮",































    desc:"钱塘江潮汐涌潮航拍实录：把自然界中的“波”搬进物理课堂。",































    icon:"🌊", cover:"assets/img/qiantang-tide-cover.png",































    link:"videos/qiantang-tide.html", date:"2026-08-13", tag:"自然现象"































  },































  {































    type:"video", title:"杨氏双缝干涉实验",































    desc:"单色光通过双缝产生等间距干涉条纹，验证光的波动性。",































    icon:"🔬", link:"videos/young-double-slit.html", cover:"assets/img/young-double-slit-cover.jpg", date:"2026-08-14", tag:"光学"































  },































  {































    type:"video", title:"蛇形摆（摆波）",































    desc:"摆长略异的单摆同步释放，呈现蛇形、聚散与复原的周期性图案。",































    icon:"🌀", link:"videos/蛇形摆.html", cover:"assets/img/snake-pendulum-cover.jpg", date:"2026-08-14", tag:"机械振动"































  },































  {































    type:"video", title:"密立根油滴实验",































    desc:"带电油滴在电场中受力平衡，测定基本电荷 e，证实电荷量子化。",































    icon:"💧", cover:"assets/img/millikan-oil-drop-cover.jpg", link:"videos/millikan-oil-drop.html", date:"2026-08-14", tag:"电场"































  },































  {































    type:"video", title:"伽利略斜面实验",































    desc:"用斜面“冲淡重力”研究自由落体，是匀变速运动与实验科学方法的经典开端。",































    icon:"🧪", cover:"assets/img/galileo_inclined_plane-cover.jpg", link:"videos/galileo_inclined_plane.html", date:"2026-08-14", tag:"运动学"































  },































  {































    type:"video", title:"伽利略理想斜面实验",































    desc:"思想实验：无摩擦小球将沿水平面匀速永远运动，为惯性定律埋下伏笔。",































    icon:"🧪", cover:"assets/img/galileo_ideal_inclined_plane-cover.jpg", link:"videos/galileo_ideal_inclined_plane.html", date:"2026-08-14", tag:"运动学"































  },















  /* ---------------- 作品 ---------------- */































  {































    type:"work", title:"LXQ 教学品牌视觉设计",































    desc:"深蓝绿科技风 Logo 与规范，棱镜色散概念贯穿始终。",































    icon:"💠", link:"#", date:"2026-02-14", tag:"品牌设计"































  },































  {































    type:"work", title:"自编校本教材《物理可视化》",































    desc:"面向本校学生的可视化助学手册，配套动画与习题。",































    icon:"📚", link:"#", date:"2026-01-09", tag:"教材"































  },







  {







    type:"animation",







    title:"卡文迪许扭秤实验·交互动画讲解",







    desc:"装置设计精妙、光路放大法测微小扭转、操作数据处理与万有引力常量 G 的现实意义，含光路转动动画。",







    icon:"⚖️",







    cover:"assets/img/cavendish-torsion-balance-cover.png",







    link:"animations/cavendish-torsion-balance.html",







    date:"2026-08-14",







    tag:"万有引力"







  },







  {







    type:"animation",







    title:"传感器测速",







    desc:"脉冲测距与实时速度计算的传感器测速交互动画，演示测速原理、脉冲测距与速度数据处理过程。",







    icon:"📡",







    cover:"assets/img/sensor-cover.png",







    link:"animations/传感器测量.html",







    date:"2026-08-15",







    tag:"力学"







  },







  {







    type:"animation",







    title:"电势电场线 3D（四类电荷）",







    desc:"演示四类电荷分布下的电场线与等势面三维模型，支持 2D/3D 切换与实时旋转观察。",







    icon:"⚡",







    cover:"assets/img/field-lines-cover.png",







    link:"animations/电势电场线3D.html",







    date:"2026-08-15",







    tag:"电磁学"







  },







  {







    type:"animation",







    title:"水下点光源折射与全反射",







    desc:"演示水下点光源发出的光线经水面折射与全反射的三维光路，可调折射率与光源深度观察临界角与光斑。",







    icon:"💡",







    cover:"assets/img/underwater-cover.png",







    link:"animations/水下点光源折射全反射.html",







    date:"2026-08-16",







    tag:"光学"







  },







  {







    type:"solve",







    title:"2026江苏卷T16 · 四球双弹簧弹性碰撞",







    desc:"江苏卷压轴：四个小球通过两根弹簧连接，弹簧振子与弹性碰撞耦合，三段式交互讲解碰撞序列与能量分配。",







    icon:"🔵",







    cover:"assets/img/doc2-solve-cover.png",







    link:"solutions/doc2_animation.html",







    date:"2026-08-16",







    tag:"力学"







  },







  {







    type:"solve",







    title:"2026湖北卷T15 · 光滑轨道弹性碰撞链",







    desc:"光滑轨道上的弹性碰撞链问题，三页式交互讲解：试题环绕、物理过程动画、交互式填空解题。",







    icon:"🔵",







    cover:"assets/img/2026-hubei-t15-cover.png",







    link:"solutions/doc3_animation.html",







    date:"2026-08-16",







    tag:"力学"







  },







  {







    type:"animation",







    title:"传送带上的滑块运动",







    desc:"水平传送带滑块动力学：可调传送带速度、滑块初速与摩擦系数，实时观察相对运动、摩擦方向切换与加速过程。",







    icon:"🏭",







    cover:"assets/img/conveyor-belt-cover.png",







    link:"animations/传送带滑块运动.html",







    date:"2026-08-16",







    tag:"力学"







  },







  {







    type:"animation",







    title:"滑块与木板模型",







    desc:"滑块在木板上的相对运动动力学动画，直观展示摩擦力、加速度与相对位移的关系。",







    icon:"🧱",







    cover:"assets/img/block-plank-cover.png",







    link:"animations/滑块木板模型.html",







    date:"2026-08-16",







    tag:"力学"







  },







  {







    type:"solve",







    title:"2026四川T14 · U形框导体棒弹簧电磁感应",







    desc:"U形框-导体棒-弹簧电磁感应系统，演示导体棒在磁场中运动产生感应电流与阻尼振动的过程。",







    icon:"🧲",







    cover:"assets/img/2026-sichuan-t14-cover.png",







    link:"animations/doc8_animation.html",







    date:"2026-08-17",







    tag:"电磁学"







  },







































  {







    type:"article",







    title:"物理迁移能力的野蛮生长",







    desc:"知识半衰期缩到三五年，AI 让“记住答案”一文不值。本文探讨物理迁移能力如何把一处长出的思维扦插到另一处照样成活。",







    icon:"🌱",







    link:"articles/物理迁移能力的野蛮生长.html",







    date:"2026-08-15",







    tag:"学习方法"







  },







  {















    type:"article", title:"与高考物理命题老师的思维同频共振",















    desc:"透视高考物理命题的金字塔结构（一核四层四翼），拆解命题人“建塔”逻辑，给出反向拆题与同频备考路径。",















    icon:"🧠", link:"articles/与高考物理命题老师思维同频共振.html", date:"2026-08-15", tag:"命题思维"















  },

    {

      type:"article", title:"高三物理复习数学能力上限——2026 真题实证与能力重组",

      desc:"近年各省高考物理真题揭示：学生完卷率低，常被忽视的关键短板是数学运算速度与精度。本文以2026年真题为实证，重组十项数学能力的最高要求层级。",

      icon:"📐", link:"articles/高三物理复习数学能力上限.html", date:"2026-08-29", tag:"教学方法"

    },







  {







    type:"video", title:"卡文迪许扭秤实验",







    desc:"用光路放大法测量微小引力，首次测得万有引力常量 G 并称量地球质量。",







    icon:"⚖️", cover:"assets/img/cavendish-torsion-balance-cover.png",







    link:"videos/cavendish_torsion_balance_video.html", date:"2026-08-15", tag:"万有引力"







  },















  {







    type:"video", title:"傅科摆",







    desc:"单摆摆动平面随时间缓慢进动，直观证明地球自转，是课堂上经典的地转演示。",







    icon:"🌍", link:"videos/foucault_pendulum.html", date:"2026-08-16", tag:"机械振动"







  },















  {







    type:"video", title:"时钟变慢",







    desc:"从爱因斯坦到光钟推导，用动画看懂狭义相对论的时间膨胀。物理小新口播讲解。",







    icon:"⏳", link:"videos/time_dilation.html", date:"2026-08-17", tag:"近代物理"







  },

  {
    type:"video", title:"2026诺贝尔物理学奖 · 冰立方中微子",
    desc:"60秒动画讲清2026诺贝尔物理学奖：哈尔岑与冰立方，从三位宇宙信使到冰下5160个光学传感器探测高能中微子。",
    icon:"🏅", cover:"assets/img/nobel-neutrino-cover.png", link:"videos/nobel_neutrino.html", date:"2026-10-07", tag:"近代物理"
  }








,

    {

      type:"animation", title:"薄膜干涉·平面检测",

      desc:"等厚干涉条纹的形成与平面检测原理动画演示，展示干涉条纹随厚度变化的规律。",

      icon:"🔬", cover:"assets/img/thin-film-cover.png", link:"animations/thin-film-plane-detection.html", date:"2026-08-29", tag:"光学"

    }

,

      {

      type:"animation", title:"电学实验教学平台",

      desc:"交互式电学实验教学平台：电路搭建、电表读数、传感器与示波器联用，支持信号采集与实时波形显示。",

      icon:"🔌", cover:"assets/img/electrical-lab-cover.png", link:"animations/electrical-lab-platform.html", date:"2026-08-29", tag:"电学"

    }

,

      {

      type:"animation", title:"天体运动大模型 · 高中物理交互教学系统",

      desc:"用交互大屏讲透天体运动——开普勒三定律、万有引力定律与轨道演化，高中物理可视化教学。",

      icon:"🎬", cover:"assets/img/celestial-mechanics-cover.png", link:"animations/celestial_mechanics.html", date:"2026-08-29", tag:"天体运动"

    }

,

      {

      type:"solve", title:"第43届预赛第15题精讲",

      desc:"斜面—挡板往复运动，级数求时间，双滑块速度交换接力，计算题40分，官方评分标准一致。",

      icon:"📐", cover:"assets/img/contest43-q15-cover.png", link:"solutions/contest43-q15.html", date:"2026-09-07", tag:"物理竞赛"

    }

,

      {

      type:"animation", title:"光与线 Light & Line",

      desc:"Three.js 三维光线与线条交互演示，可切换光色，科技风视觉动画。",

      icon:"🎬", cover:"", link:"animations/light-line.html", date:"2026-09-07", tag:"光学"

    },

  {

    type:"animation", title:"椭圆光路 Ellipse Optical Path", desc:"光线在椭圆两焦点间多次反射，直观演示椭圆的光学聚焦特性。",

    icon:"🔆", cover:"assets/img/ellipse-optical-path-cover.png", link:"animations/ellipse-optical-path-2.html", date:"2026-09-07", tag:"光学"

  },
  {
    type:"solve", title:"第43届预赛第14题精讲", desc:"线性变力与洛伦兹力复合场中带电粒子的运动过程与临界分析。",
    icon:"📝", cover:"assets/img/contest43-q14-cover.png", link:"solutions/contest43-q14.html", date:"2026-09-07", tag:"竞赛"
  },
  {
    type:"article", title:"第42届与第43届物理竞赛初赛对比分析 · 科技版",
    desc:"横向对比第42届与第43届全国中学生物理竞赛初赛的命题风格、知识点分布与难度走向，附科技版可视化解读。",
    icon:"🏆", cover:"assets/img/physics-olympiad-compare-cover.png", link:"articles/physics-olympiad-compare-tech.html", date:"2026-09-07", tag:"竞赛研究"
  },
  {
    type:"solve", title:"第43届预赛第11题精讲", desc:"攀岩弹性绳模型：机械能守恒与弹性势能转化的综合应用。",
    icon:"📝", cover:"assets/img/contest43-q11-cover.png", link:"solutions/contest43-q11.html", date:"2026-09-08", tag:"竞赛"
  },
  {
    type:"solve", title:"第43届预赛第12题精讲", desc:"磁镜效应：磁场梯度中带电粒子磁矩守恒与往复振荡。",
    icon:"📝", cover:"assets/img/contest43-q12-cover.png", link:"solutions/contest43-q12.html", date:"2026-09-08", tag:"竞赛"
  },
  {
    type:"animation", title:"频闪照相 · 自由落体 3D 模拟", desc:"以频闪照相方式逐帧记录自由落体，3D 呈现匀变速直线运动规律。",
    icon:"📸", cover:"assets/img/strobe-3d-cover.png",
    link:"animations/strobe-3d-animation.html", date:"2026-09-08", tag:"力学"
  },

      {
      type:"article", title:"把时间还给数理化——关于高考英语配分的冷思考",
      desc:"从5292小时时间账、约5000亿社会内耗、现代战争与科技立国三维度，论证削减高考英语配分的必要性，并给出改考试内容、降应试内耗、大学达标线衔接三位一体的可落地复方。",
      icon:"📄", cover:"assets/img/gaokao-english-cover.png", link:"articles/gaokao-english-weight.html", date:"2026-09-10", tag:"教育观察"
    }
,
      {
      type:"article", title:"把时间还给数理化——关于高考英语配分的冷思考",
      desc:"从5292小时时间账、约5000亿社会内耗、现代战争与科技立国三维度，论证削减高考英语配分的必要性，并给出改考试内容、降应试内耗、大学达标线衔接三位一体的可落地复方。",
      icon:"📄", cover:"assets/img/gaokao-english-cover.png", link:"articles/gaokao-english-weight.html", date:"2026-09-10", tag:"教育观察"
    }
,
      {
      type:"article", title:"把时间还给数理化——关于高考英语配分的冷思考",
      desc:"从5292小时时间账、约5000亿社会内耗、现代战争与科技立国三维度，论证削减高考英语配分的必要性，并给出改考试内容、降应试内耗、大学达标线衔接三位一体的可落地复方。",
      icon:"📄", cover:"assets/img/gaokao-english-cover.png", link:"articles/gaokao-english-weight.html", date:"2026-09-10", tag:"教育观察"
    },
  {
    type:"solve", title:"离子分析器 · 三页式讲解", desc:"离子分析器：偏转区静电场与检测区磁场的复合作用与定量计算。",
    icon:"📝", cover:"assets/img/ion-analyzer-cover.png",
    link:"solutions/ion-analyzer.html", date:"2026-09-10", tag:"电磁学"
  },
  {
    type:"solve", title:"双球平抛反弹 · 轨迹交点与相遇", desc:"两球平抛与反弹轨迹的交点求解与相遇时刻分析。",
    icon:"🏀", cover:"assets/img/double-ball-cover.png",
    link:"solutions/double-ball-projectile.html", date:"2026-09-10", tag:"力学"
  },
  {
    type:"solve", title:"激光玻璃块折射测屏幕曲率半径", desc:"激光经玻璃块折射后投射屏幕，测量屏幕曲率半径的光学方法。",
    icon:"📝", cover:"assets/img/glass-curvature-cover.png",
    link:"solutions/laser-glass-curvature.html", date:"2026-09-10", tag:"光学"
  },
  {
    type:"animation", title:"螺旋测微器 3D 交互演示", desc:"螺旋测微器 3D 交互演示：读数方法与螺旋放大原理。",
    icon:"📏", cover:"assets/img/micrometer-3d-cover.png",
    link:"animations/micrometer-3d.html", date:"2026-09-10", tag:"力学实验"
  },
  {
    type:"solve", title:"板块弹簧模型 · 三页式讲解", desc:"板块弹簧模型：摩擦力做功、能量转化与临界条件判定。",
    icon:"🧱", cover:"assets/img/block-spring-cover.png",
    link:"solutions/block-spring-model.html", date:"2026-09-11", tag:"动量与能量"
  },
  {
    type:"solve", title:"连接体 + 弹簧模型 · 三页式讲解", desc:"连接体与弹簧模型：动量守恒、机械能守恒与简谐运动分析。",
    icon:"🌀", cover:"assets/img/connected-body-spring-cover.png",
    link:"animations/connected-body-spring.html", date:"2026-09-11", tag:"动量与能量"
  },
  {
    type:"solve", title:"球壳与小球竖直弹性碰撞 · 三页式讲解", desc:"球壳与小球竖直弹性碰撞：动量守恒与弹性碰撞规律应用。",
    icon:"📝", cover:"assets/img/henan15-ball-shell-cover.png",
    link:"solutions/henan15-ball-shell-collision.html", date:"2026-09-11", tag:"力学"
  },
  {
    type:"solve", title:"圆环与定滑轮连接的两球 · 三页式讲解", desc:"圆环与定滑轮连接的两球：关联速度与机械能守恒。",
    icon:"📝", cover:"assets/img/ring2-pulley-two-balls-cover.png",
    link:"solutions/ring2-pulley-two-balls.html", date:"2026-09-12", tag:"力学"
  },
  {
    type:"solve", title:"滑道双段摩擦追击 · 三页式讲解", desc:"滑道双段摩擦追击：分段受力分析与临界速度判断。",
    icon:"📝", cover:"assets/img/shanxi2026-T14-cover.png",
    link:"solutions/shanxi2026-T14.html", date:"2026-09-17", tag:"力学"
  },
  {
    type:"solve", title:"传送带模型 · 三页式讲解", desc:"传送带模型：相对滑动、摩擦生热与临界速度分析。",
    icon:"📝", cover:"assets/img/docx13-conveyor-cover.png",
    link:"solutions/docx13-conveyor.html", date:"2026-09-17", tag:"力学"
  }
,
      {
      type:"solve", title:"斜面双物块·系统牛顿第二定律",
      desc:"质量相等的甲、乙以初速v0沿同一斜面下滑、动摩擦因数不同，用系统牛顿第二定律判定 μ1+μ2=2tanθ 及地面对斜面摩擦方向（2025·黑吉辽蒙卷·T10）。",
      icon:"📐", cover:"assets/img/incline-two-blocks-cover.png", link:"solutions/incline-two-blocks.html", date:"2026-09-18", tag:"动力学"
    },
  { type:"animation", title:"水面波的传播与干涉 3D", desc:"双波源相干叠加：3D 水面波纹的传播、干涉加强与减弱区的动态演示。", icon:"🌊", cover:"assets/img/water-wave-interference-cover.png", link:"animations/water-wave-interference-3d.html", date:"2026-09-19", tag:"机械波" },
  { type:"animation", title:"转盘上的静摩擦力 3D", desc:"转盘带动木块：静摩擦力方向判定、角速度动态变化与临界打滑条件的 3D 演示。", icon:"🌀", cover:"assets/img/turntable-static-friction-cover.png", link:"animations/turntable-static-friction-3d.html", date:"2026-09-19", tag:"圆周运动" }
,
      {
      type:"animation", title:"竖直圆轨道 · 圆周运动临界",
      desc:"光滑竖直圆轨道与水平面相切，小球自最低点以可控初速度进入；实时绘制速率与轨道弹力的 v-t、N-t 图像，直观演示整圈、上半圆脱离与下半圆往复三种临界工况。",
      icon:"🎬", cover:"assets/img/vertical-circle-critical-cover.png", link:"animations/vertical-circle-critical.html", date:"2026-09-20", tag:"圆周运动"
    }
,
      {
      type:"animation", title:"子弹—木块—滑环 摆动力学",
      desc:"子弹水平击入木块（完全非弹性碰撞）后与木块共速摆动，带动穿在固定导轨上的金属圆环向右滑移；交互演示水平动量守恒、机械能守恒与系统质心恒速漂移。",
      icon:"🎬", cover:"assets/img/bullet-ring-pendulum-cover.png", link:"animations/bullet-ring-pendulum.html", date:"2026-09-23", tag:"动量"
    }
,
      {
      type:"animation", title:"人船模型 · 动量守恒",
      desc:"船静止于水面、不计水阻，人从船头走至船尾：实时绘制人与船的位移矢量及 v-t、p-t 图像，直观演示动量守恒下速度、动量与位移的变化关系。",
      icon:"🎬", cover:"assets/img/human-boat-model-cover.png", link:"animations/human-boat-model.html", date:"2026-09-24", tag:"动量"
    }
,
      {
      type:"solve", title:"第43届复赛第4题精讲",
      desc:"空间电动力绳系卫星：运动电动势发电、洛伦兹阻力致轨道衰减、重力梯度与洛伦兹力矩平衡偏角。",
      icon:"📐", cover:"assets/img/contest43-q4-cover.png", link:"solutions/contest43-q4.html", date:"2026-09-24", tag:"物理竞赛"
    }
,
      {
      type:"animation", title:"匀变速直线运动的速度—时间图像",
      desc:"以真实赛车演示匀变速直线运动：自动采集时间-速度数据、拟合 v-t 图像，并取两点求斜率得出加速度 a 与初速度 v₀，直观呈现速度正负与图像的对应关系。",
      icon:"🎬", cover:"assets/img/uniform-vt-graph-cover.png", link:"animations/uniform-vt-graph.html", date:"2026-09-24", tag:"运动学"
    }
,
      {
      type:"animation", title:"直线加速器的工作原理",
      desc:"电子枪发射电子，六节金属圆筒（漂移管）交替接交流电源两极；电子在缝隙中被电场加速、在筒内匀速漂移，圆筒与导线随极性红蓝交替变化，并配 U–t、v–t 双图揭示共振加速规律。",
      icon:"🎬", cover:"assets/img/linear-accelerator-cover.png", link:"animations/linear-accelerator.html", date:"2026-09-25", tag:"电场"
    }
,
      {
      type:"animation", title:"回旋加速器的工作原理（三维演示）",
      desc:"三维透视演示回旋加速器：粒子在 D 形盒内做匀速圆周运动，每次经过缝隙都被交变电场加速，并同步生成速度与动能随时间变化的图像。",
      icon:"🌀", cover:"assets/img/cyclotron3d-cover.png", link:"animations/cyclotron3d.html", date:"2026-09-26", tag:"电磁学"
    }
,
      {
      type:"animation", title:"关联速度 · 五模型交互演示",
      desc:"关联速度五模型（绳拉/轻杆/接触/光线转动/投影）交互动画：动态矢量平行四边形展示沿约束方向分量相等与合速度分解，并含点光源下小球影子在墙上运动的投影关联。",
      icon:"🎬", cover:"assets/img/related-velocity-cover.png", link:"animations/related-velocity.html", date:"2026-09-26", tag:"关联速度"
    }
,
      {
      type:"animation", title:"晾衣架模型 · 平衡与张力",
      desc:"光滑挂钩挂在绳上，两段绳张力大小相等、且与等效重力方向夹角相等；拖动左右挂点或施加水平风力，实时观察绳张力与两绳夹角的变化。",
      icon:"🎬", cover:"assets/img/clothes-rack-cover.png", link:"animations/clothes-rack.html", date:"2026-09-26", tag:"力学"
    }
,
      {
      type:"solve", title:"传送带与长木板 · 多过程动力学",
      desc:"传送带+长木板多过程动力学综合题：滑块沿传送带两段加速后滑上长木板，二者共速再一起减速停下，含零JS动画（四个面板，含 v-t 动态图像）与折叠解题。",
      icon:"📐", cover:"assets/img/conveyor-plank-cover.png", link:"solutions/conveyor-plank-solve.html", date:"2026-09-27", tag:"力学"
    }
,
      {
      type:"solve", title:"传送带+长木板 v-t 动态图像",
      desc:"传送带+长木板 v-t 动态图像：滑块与木板速度随时间变化的动态曲线，标出落地、共速与停下关键帧，面积直观对应相对滑动位移。",
      icon:"📐", cover:"assets/img/conveyor-plank-vt-cover.png", link:"solutions/conveyor-plank-vt.html", date:"2026-09-27", tag:"力学"
    }
,
      {
      type:"solve", title:"细管类碰撞模型 · 三球弹性碰撞",
      desc:"细管类碰撞模型：小球 C 与光滑细管弹性碰撞后，A、B 沿管壁滑动并再次相遇，用动量与动能守恒求管速、管位移与 A 的最大速度位置，含零JS动画与折叠解题。",
      icon:"📐", cover:"assets/img/thin-tube-collision-cover.png", link:"solutions/thin-tube-collision.html", date:"2026-09-27", tag:"动量"
    }
,
      {
      type:"solve", title:"斜传送带与货架板块 · 平抛衔接多过程",
      desc:"2027 届南京零模 T15：平抛衔接斜传送带与双货架板块模型——由「刚好无碰撞」反推平抛初速度，再求物块到达带底 C 的动能，最后用摩擦力供需关系判定货架 D、E 静止与否并求 E 的最小长度，含零JS四面板动画（平抛 / 斜带 / 货架 / v-t）与折叠解题。",
      icon:"📐", cover:"assets/img/incline-conveyor-shelf-cover.png", link:"solutions/incline-conveyor-shelf-solve.html", date:"2026-09-27", tag:"力学"
    }
,
      {
      type:"animation", title:"磁场磁感线空间分布（六模型 3D）",
      desc:"地磁场、条形磁铁、蹄形磁铁、通电直导线、环形电流、通电螺旋管六种磁场的三维磁感线分布：可拖动旋转、滚轮缩放，三维视图与总视图一键切换，磁感线按弧长流动的粒子由 N 极流向 S 极，N 极红 / S 极蓝 / 磁感线配色与电流方向（绿）可调，右侧同步归纳物理规律与易错点。",
      icon:"🧲", cover:"assets/img/magnetic-field-lines-cover.png", link:"animations/magnetic-field-lines.html", date:"2026-09-27", tag:"磁场"
    }
,
      {
      type:"animation", title:"关联速度 02 · 四模型交互演示",
      desc:"关联速度四模型（悬线抽动 / 双圆环交点 / 剪叉伸缩机构 / 斜抛影子投影）交互动画：匀速拉动下各点速度的矢量分解与线性分配，附 v–x 直线图与 Y–t 影子图佐证。",
      icon:"🎬", cover:"assets/img/related-velocity-02-cover.png", link:"animations/related-velocity-02.html", date:"2026-09-28", tag:"关联速度"
    }
,
      {
      type:"animation", title:"小球落体压缩弹簧",
      desc:"小球自空中静止下落、撞击竖直弹簧后弹回：实时动画配合合力–位移与速度–时间图像，含阻尼简谐接触模型与参数实时读数。",
      icon:"🎬", cover:"assets/img/falling-spring-cover.png", link:"animations/falling-spring.html", date:"2026-09-29", tag:"力学"
    }
,
      {
      type:"solve", title:"2026年1月浙江选考·第18题 俄歇电子能谱",
      desc:"俄歇电子能谱（AES）中 KLM 俄歇过程的能级守恒分析与动能计算。",
      icon:"📐", cover:"assets/img/aes18-cover.png", link:"solutions/aes18_threepage.html", date:"2026-10-01", tag:"原子物理"
    }
,
      {
      type:"animation", title:"双线沙摆 · 木板运动轨迹演示",
      desc:"双线沙摆沿纵深方向做简谐运动，沙粒竖直漏下落在匀速或加速运动的纯白木板上，在运动参考系中留下正弦轨迹曲线；摆动周期越长，双线摆摆长越长。",
      icon:"🎬", cover:"assets/img/sand-pendulum-cover.png", link:"animations/sand-pendulum.html", date:"2026-10-04", tag:"力学"
    }
,
      {
      type:"animation", title:"斜面抛体运动 · 动态矢量分解",
      desc:"斜面上的抛体运动动态演示：可切换平抛 / 斜抛，实时分解位移与速度矢量（水平 / 竖直、平行 / 垂直斜面、初速 / 重力三种基），落回斜面后自动归纳物理公式。",
      icon:"🎬", cover:"assets/img/projectile-slope-cover.png", link:"animations/projectile-slope.html", date:"2026-10-04", tag:"力学"
    }
,
      {
      type:"animation", title:"交流发电机工作原理",
      desc:"交流发电机结构与工作原理动态演示：线圈在匀强磁场中匀速转动，滑环+电刷把交变电流引出外电路，磁通量、电流及其平方随时间变化的三幅图像实时联动。",
      icon:"🎬", cover:"assets/img/ac-generator-cover.png", link:"animations/ac-generator.html", date:"2026-10-05", tag:"电学"
    }
,
      {
      type:"animation", title:"正弦交流电有效值的图像推导",
      desc:"用面积法将 i²–t 曲线下的面积转化为等面积矩形，配合割补法动画，直观推导正弦交流电的有效值 I = iₘ/√2 ≈ 0.707 iₘ。",
      icon:"🎬", cover:"assets/img/rms-derivation-cover.png", link:"animations/rms-derivation.html", date:"2026-10-06", tag:"电学"
    }
,
      {
      type:"animation", title:"汽车刹车 · 木箱会撞到驾驶室吗",
      desc:"交互动画：拖车刹车时木箱能否跟住拖车，取决于 μmg 与 ma 的比较；实时演示相对滑动位移 Δs 与间距 d 的关系。",
      icon:"🎬", cover:"assets/img/truck-brake-cover.png", link:"animations/truck-brake.html", date:"2026-10-07", tag:"力学"
    }
,
      {
      type:"solve", title:"9 球链式碰撞（自编题）",
      desc:"光滑水平面 9 球链式碰撞：恒力作用下的弹性与完全非弹性过程及动量守恒分析。",
      icon:"📐", cover:"assets/img/chain9-cover.png", link:"solutions/chain9_threepage.html", date:"2026-10-08", tag:"动量守恒·碰撞模型"
    }
,
      {
      type:"solve", title:"电磁驱动机械臂（2025 高考·甘肃卷）",
      desc:"光滑平行导轨上双导体棒与电容器构成的电磁驱动模型：感应电动势、安培力、电容器电荷及稳定速度与最小间距分析。",
      icon:"📐", cover:"assets/img/doc10-cover.png", link:"solutions/doc10_threepage.html", date:"2026-10-08", tag:"电磁感应·双棒电容器模型"
    }
,
      {
      type:"animation", title:"弹性碰撞·轻弹簧小球链速度交换",
      desc:"六个等质量小球，球①自由出发与②弹性碰撞交换速度；②—③经轻弹簧耦合后③再与⑤交换速度，⑤带动④⑥。演示轻弹簧传递速度与等质量弹性碰撞速度交换。",
      icon:"🎬", cover:"assets/img/spring-collision-cover.png", link:"animations/spring-collision.html", date:"2026-10-09", tag:"力学"
    }
,
      {
      type:"solve", title:"匀强电场等速率椭圆曲线",
      desc:"2026年重庆高考物理第10题。带电粒子在匀强电场中做类平抛运动，速率相同的点连成椭圆族，求电场强度、M与N两点电势差、初速度与运动时间之比，答案为A、B。",
      icon:"📐", cover:"assets/img/p10-cover.png", link:"solutions/p10_threepage.html", date:"2026-10-10", tag:"电场"
    }
,
      {
      type:"solve", title:"导轨导体棒与滑动变阻器（2026 高考·重庆卷）",
      desc:"2026 高考重庆卷 T15（16 分）：导轨导体棒接滑动变阻器，外力 F 随动能 Ek 分段变化（Ek<2 J 时 F=3Ek+1，Ek≥2 J 时 F=7 N）；求安培力、稳定速度与合外力做功，以及存在两个稳定速度时的变阻器阻值，含零JS三页式动画与折叠解题。",
      icon:"📐", cover:"assets/img/cq15-cover.png", link:"solutions/cq15_threepage.html", date:"2026-10-10", tag:"电磁感应·导轨变阻器"
    }
,
      {
      type:"solve", title:"储能器与导轨单杆电路（2026 高考·湖南卷）",
      desc:"2026 高考湖南卷 T14（14 分）：储能器（U=kq）与导轨单杆电路，开关 S 接 a/b/c 三种工况——直连电源求初加速度、接入储能器充电求末速度、与定值电阻成回路求棒上焦耳热，含零JS三页式动画与折叠解题。",
      icon:"📐", cover:"assets/img/hn-cover.png", link:"solutions/hn_threepage.html", date:"2026-10-10", tag:"电磁感应·储能器单杆"
    }
,
      {
      type:"animation", title:"抽桌面布·物块是否掉落",
      desc:"长桌布以加速度a抽出，物块与桌布摩擦因数μ、离桌边距离dE、与布左缘距离dL。判定物块是否随布滑动、是否在裸桌面减速停下而不掉落，附v–t图。",
      icon:"🎬", cover:"assets/img/tablecloth-cover.png", link:"animations/tablecloth.html", date:"2026-10-10", tag:"力学"
    }
,
      {
      type:"solve", title:"反射式飞行时间质谱仪（2026 高考·河南卷）",
      desc:"2026 高考河南卷 T14（14 分）：反射式飞行时间质谱仪——离子经加速电场 U₁ 加速、无场区飞行后进入与 AB 成 θ 角的反射电场 U₂，证明所有离子从同一点射出、垂直位移与比荷无关，并由飞行时间比 τ₁/τ₂=2/3 求质量比 α₁/α₂=9/4，含零JS三页式动画与折叠解题。",
      icon:"📐", cover:"assets/img/henan14-tofms-cover.png", link:"solutions/henan14_threepage.html", date:"2026-10-11", tag:"电场·加速与偏转"
    }
,
      {
      type:"animation", title:"力的动态平衡 · 五类模型图解",
      desc:"五种模型图解力的动态平衡：动态三角形、相似三角形、矢量圆、衣架模型与挡板转动，实时展示力的矢量变化与临界规律。",
      icon:"📐", cover:"assets/img/force-equilibrium-cover.png", link:"animations/force-equilibrium.html", date:"2026-10-16", tag:"力学"
    }
,
      {
      type:"solve", title:"几何光学·折射与全反射·扩角",
      desc:"2026 湖南高考 第13题（10分）：车载摄像头嵌入均匀透明介质，将视场角由120度扩至180度，求介质折射率与光线入射角",
      icon:"📐", cover:"assets/img/hn13-cover.png", link:"solutions/hn13_threepage.html", date:"2026-10-18", tag:"光学"
    }
,
      {
      type:"solve", title:"机械波·波的图像与传播",
      desc:"2026 贵州高考 第13题（9分）：绳波两波形（t=0 实线、t=0.25s 虚线），求波长、周期、波速及 t=0.5s 波形",
      icon:"📐", cover:"assets/img/gz13-cover.png", link:"solutions/gz13_threepage.html", date:"2026-10-18", tag:"机械波"
    }
,
      {
      type:"solve", title:"热力学·气体定律与受力平衡",
      desc:"2026 甘肃高考 第13题（10分）：汽缸+弹簧+理想气体，水平初态到倾斜30度等温压缩再到加热回原长，求劲度系数与末态压强温度",
      icon:"📐", cover:"assets/img/gs13-cover.png", link:"solutions/gs13_threepage.html", date:"2026-10-18", tag:"热学"
    }
,
      {
      type:"animation", title:"示波器原理 · 真三维动态演示",
      desc:"真三维动态演示示波器工作原理：电子经加速电场获得速度，再由水平与竖直偏转电场控制打在荧光屏上，实时绘出 X 扫描与 Y 信号合成的波形，并配相似三角形与电压—时间图。",
      icon:"🎬", cover:"assets/img/oscilloscope-3d-cover.png", link:"animations/oscilloscope-3d.html", date:"2026-10-18", tag:"电学"
    }
,
      {
      type:"animation", title:"带电粒子在磁场中的运动 · 20 模型精讲",
      desc:"从有界磁场的动态圆、圆形边界，到组合场、质谱仪与回旋加速器等 20 个经典模型；含配速法旋轮线与分界磁场「拱+环」轨迹的交互演示，右侧同步归纳物理规律与实时物理量。",
      icon:"🧲", cover:"assets/img/magnetic-particle-cover.png", link:"animations/magnetic-particle-18.html", date:"2026-11-02", tag:"磁场"
    }
,
      {
      type:"animation", title:"动量守恒 8 大模型",
      desc:"动量守恒八大经典模型总览：流体、碰撞、子弹打木块、滑块木板、滑块曲面、滑块弹簧、人船、爆炸，点击卡片进入对应交互动画。",
      icon:"🎬", cover:"assets/img/momentum-8models-overview-cover.png", link:"animations/momentum-8models-one.html", date:"2026-11-03", tag:"动量守恒"
    }








,
      {
      type:"solve", title:"三维运动·正交分解·空间轨迹",
      desc:"2026 学年第一学期杭州一模 第16题（11分）：倾斜半圆弧槽空间轨迹，沿母线匀加速与垂直母线截面内圆弧及上抛运动的正交分解，求速度、时间、槽长与末动能，含可切换视角的3D动画",
      icon:"📐", cover:"assets/img/hz16-cover.png", link:"solutions/hz16_threepage.html", date:"2026-11-06", tag:"力学"
    }
,
      {
      type:"solve", title:"半圆凹槽与小球 · 两种参考系",
      desc:"同一段运动，地面参考系看到打圈、轨道参考系只是往复滚；含实体凹槽三面板同步动画、质量比三档切换与逐帧闭合的速度矢量平行四边形。",
      icon:"📐", cover:"assets/img/glx-cover.png", link:"solutions/glx_threepage.html", date:"2026-11-08", tag:"力学"
    }
,
      {
      type:"solve", title:"2026江西省九校联考T15 · 带电粒子在复合场中的三维运动",
      desc:"以原题装置图为基础，三页式拆解初速度、最大动能与叠加电场后的空间落点，第三问提供可切换五视角的三维仿真。",
      icon:"📐", cover:"assets/img/composite-field-3d-motion-cover.png", link:"solutions/composite-field-3d-motion-threepage.html", date:"2026-11-22", tag:"电磁学"
    }
,
      {
      type:"animation", title:"高中物理器具读数九类交互版",
      desc:"九类高中物理测量器具读数交互课件：游标卡尺、螺旋测微器、机械秒表、电流表与电阻箱等，读数默认隐藏、点击揭晓，支持拖动仿真与放大读数，适配86寸白板。",
      icon:"📏", cover:"assets/img/reading9-cover.png", link:"animations/physics-reading-9-instruments.html", date:"2026-11-25", tag:"物理"
    }
,
      {
      type:"solve", title:"2025湖州二模 · 通电圆筒的磁场与受力",
      desc:"以原题甲乙丙三图为基础，三页式拆解通电圆筒的磁场矢量合成原理：16根电流丝dB首尾相接闭合、左右半筒等大反向、平均场求受力、环向平行判据，答案BD。",
      icon:"📐", cover:"assets/img/cylinder-magnetism-cover.png", link:"solutions/cylinder-magnetism-threepage.html", date:"2026-11-26", tag:"电磁学"
    }
,
      {
      type:"work", title:"共板课堂 · 在线物理辅导白板",
      desc:"师生共用白板实时书写，小方格网格与背景色可换、PDF 可缩放平移、双向语音与屏幕共享，链接分享跨 WiFi 即可开课。",
      icon:"🛠", cover:"assets/img/tutorboard-cover.png", link:"works/tutorboard-whiteboard.html", date:"2026-11-27", tag:"教学工具"
    }
,
      {
      type:"work", title:"共板课堂 · 一对一线上辅导教室",
      desc:"纯静态托管、无需本机开服务，师生走公共中继实时同板书写、导入讲义课件、双向语音与举手；老师房号固定，链接发给学生点开即进。",
      icon:"🛠", cover:"assets/img/tutorboard-cover.png", link:"works/tutor/", date:"2026-11-28", tag:"教学工具"
    }
,
      {
      type:"solve", title:"2026联盟考试T15 · 滑轮组三物块的碰撞冲量",
      desc:"以原题装置图为基础，三页式拆解绳关联速度与碰撞瞬间的冲量方程：动滑轮约束、绳张力冲量传递与碰后速度求解。",
      icon:"📐", cover:"assets/img/puliy-impulse-cover.png", link:"solutions/puliy-impulse-threepage.html", date:"2026-12-04", tag:"动量定理"
    }
,
      {
      type:"solve", title:"2026联盟考试T16 · 辐条转轮电磁感应",
      desc:"以原题装置图为基础，三页式拆解转动切割电动势、安培力矩与功率、撤力后减速一圈的发热分配，全程高中方法不用积分。",
      icon:"📐", cover:"assets/img/spoke-wheel-induction-cover.png", link:"solutions/spoke-wheel-induction-threepage.html", date:"2026-12-04", tag:"电磁感应"
    }
,
      {
      type:"solve", title:"2027雅礼中学月考四T15 · 带电滑块的电场往返碰撞",
      desc:"原题装置图三页式拆解：右行与左行合力不同的分段动能定理、碰撞动能减半递推、回到A的临界条件，以及无限次碰撞的时间极限，全程高中方法不用积分。",
      icon:"📐", cover:"assets/img/electric-field-bounce-cover.png", link:"solutions/electric-field-bounce-threepage.html", date:"2026-12-07", tag:"电场与碰撞"
    }
,
      {
      type:"solve", title:"倾斜导轨 · 导体棒电磁感应",
      desc:"昆明一中2027届冲刺卷第15题三页式讲解：从几何 L=2x·tanθ 破题，用图像与动量定理搞定电流恒定与双解。",
      icon:"🧬", cover:"assets/img/tilted-rail-rod-induction-cover.png", link:"solutions/tilted-rail-rod-induction-threepage.html", date:"2026-12-11", tag:"解题"
    }
,
      {
      type:"animation", title:"平抛运动 · 等速率位置形成椭圆",
      desc:"同一点左右抛出的一簇小球，落地前速率恰为 v 的位置落在同一个椭圆上；拖动滑块看抛物线轨迹长成闭合椭圆，右侧附完整配方证明。",
      icon:"🔵", cover:"assets/img/pingpao-equal-speed-ellipse-cover.png", link:"animations/pingpao-equal-speed-ellipse.html", date:"2026-12-12", tag:"力学"
    }
,
      {
      type:"solve", title:"倾斜-水平导轨双磁场三问",
      desc:"倾斜段两种磁场下的稳定电流与速度，水平段双棒动量守恒与相遇问题，精细 v-t 图像配合动量定理通关。",
      icon:"🧬", cover:"assets/img/dual-field-rail-cover.png", link:"solutions/dual-field-rail-threepage.html", date:"2026-12-13", tag:"电磁感应"
    }
,
      {
      type:"solve", title:"弹簧耦合双球碰撞 · 精细速度图像",
      desc:"三轨道双弹簧四球系统，弹性碰撞冲量、弹性势能最大值与第三次恢复原长速度，配合精细 v-t 图像逐段通关。",
      icon:"🌀", cover:"assets/img/spring-double-ball-collision-cover.png", link:"solutions/spring-double-ball-collision-threepage.html", date:"2026-12-13", tag:"力学"
    }
,
      {
      type:"solve", title:"长木板双物块碰撞与挡板多次反弹",
      desc:"2027郴州一模第15题三页式精讲：匀加速追及、等质量弹性碰撞交换速度、碰板反弹动量守恒与等比数列，配精细v-t图与受力分析。",
      icon:"💥", cover:"assets/img/board-double-block-baffle-cover.png", link:"solutions/board-double-block-baffle-threepage.html", date:"2026-12-13", tag:"力学"
    }
,
      {
      type:"solve", title:"绳连双球槽中运动 · 动量与冲量",
      desc:"2026 湖南邵阳二模压轴第15题：光滑桌面上绳连双球，用质心运动守恒求碰前位移、绳由松弛拉直的几何关系求冲量，再用沿槽动量守恒与动量定理求碰后速度，全程高考方法、无积分。",
      icon:"🔗", cover:"assets/img/shaoyang-groove-two-balls-cover.png", link:"solutions/shaoyang-groove-two-balls-threepage.html", date:"2026-12-15", tag:"力学"
    }
,
      {
      type:"animation", title:"网课录屏工具 · 网页版",
      desc:"纯前端网课录屏工具：浏览器直接录屏，可同时采集课件系统声与麦克风讲课声并混音、音量增益可调，支持分辨率帧率码率设置、暂停继续与一键下载，视频不离开本机。",
      icon:"🎥", cover:"assets/img/online-class-recorder-cover.png", link:"animations/online-class-recorder.html", date:"2026-12-16", tag:"教学工具"
    }
,
      {
      type:"solve", title:"双半环辐向磁场 · 电磁感应",
      desc:"浙江镇海中学高三12月月考第17题：辐向磁场中金属半环的有效长度为弧长 πL/2，结合匀加速、动量定理与电荷量关系求两环速度、电荷量、焦耳热与最小间距，全程高考方法、无积分。",
      icon:"🧲", cover:"assets/img/zhenhai-double-half-ring-cover.png", link:"solutions/zhenhai-double-half-ring-radial-field.html", date:"2026-12-23", tag:"电磁感应"
    }
,
      {
      type:"solve", title:"磁聚焦法测地磁场",
      desc:"浙江镇海中学高三12月月考第18题：电子经电场偏转后进入螺线管磁场，用类平抛、洛伦兹力矢量合成与聚焦周期求荧光屏光斑线段长度及地磁场大小，含沿+x观察的矢量视角。",
      icon:"🧭", cover:"assets/img/zhenhai-magnetic-focusing-cover.png", link:"solutions/zhenhai-magnetic-focusing-geomagnetism.html", date:"2026-12-23", tag:"磁场"
    }
,
      {
      type:"solve", title:"弹簧弹开 · 斜面圆弧与传送带",
      desc:"浙江镇海中学高三12月月考第16题：弹簧弹开双滑块后，甲在倾角30°斜面上贴半圆弧侧壁内侧滑行，结合动能定理、圆周临界与传送带共速条件求P点弹力、乙的速度与弹簧形变量范围；动画强调甲并非穿套在轨道上。",
      icon:"🎯", cover:"assets/img/zhenhai-spring-slope-arc-cover.png", link:"solutions/zhenhai-spring-slope-arc-conveyor.html", date:"2026-12-23", tag:"力学综合"
    }
,
      {
      type:"solve", title:"水银柱封闭气体 · 等温变化与做功",
      desc:"浙江镇海中学高三12月月考第15题：导热注射器吸入水银柱，用玻意耳定律求气柱长度、由热力学第一定律判断吸放热、再用活塞动能定理求拉力做功，答案 L₁=38cm、W=3.3J；末附老师参考的等温吸热量说明（高考不作要求）。",
      icon:"🧪", cover:"assets/img/zhenhai-syringe-mercury-cover.png", link:"solutions/zhenhai-syringe-mercury-gas.html", date:"2026-12-23", tag:"热学"
    }
,
      {
      type:"solve", title:"变力作用下的曲线运动",
      desc:"线性阻力与侧向变力共同作用下的曲线运动：用分量冲量与切向冲量求 O 到相切点 P 的路程。",
      icon:"📐", cover:"assets/img/variable-force-curved-motion-cover.png", link:"solutions/variable-force-curved-motion.html", date:"2026-12-28", tag:"变力曲线运动"
    }
,
      {
      type:"solve", title:"第6题 · 双星与三星共线",
      desc:"内层双星质量、周期与外层伴星共线追及：开普勒第三定律与相对角速度分析。",
      icon:"📐", cover:"assets/img/q6-binary-star-collinearity-cover.png", link:"solutions/q6-binary-star-collinearity.html", date:"2026-12-28", tag:"双星模型"
    }
,
      {
      type:"solve", title:"第7题 · 传送带连接体与弹簧",
      desc:"斜传送带驱动下的弹簧连接体：初态压缩、摩擦方向判定、功能关系与离地条件。",
      icon:"📐", cover:"assets/img/q7-conveyor-spring-blocks-cover.png", link:"solutions/q7-conveyor-spring-blocks.html", date:"2026-12-28", tag:"传送带模型"
    }
,
      {
      type:"animation", title:"向心力演示仪 · 3D 控制变量实验",
      desc:"对照 J2130 实物建模的 3D 向心力演示仪：五级塔轮皮带传动，实时转速经 F=mω²r 与弹簧阻尼驱动蓝筒下移露出刻度；可探究 F 与 m、ω、r 的关系，支持点击钢球换挡、调速暂停与四视角观察。",
      icon:"🎬", cover:"assets/img/centripetal-force-demo-cover.png", link:"animations/centripetal-force-demo.html", date:"2026-12-29", tag:"圆周运动"
    }
];





















const TYPE_LABEL = {







  article:"文章", animation:"HTML动画", solve:"解题", video:"视频", work:"作品"







};















const TYPE_GRAD = {







  article:"grad-article", animation:"grad-animation", solve:"grad-solve", video:"grad-video", work:"grad-work"







};

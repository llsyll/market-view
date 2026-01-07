
export type Asset = {
  symbol: string;
  name: string;
  provider_symbol_yahoo?: string;
  provider_symbol_finnhub?: string;
  description?: string;
};

export type AssetGroup = {
  id: string;
  title: string;
  description: string;
  details?: string; // New: Detailed educational content (Markdown supported)
  assets: Asset[];
};

export const ASSET_GROUPS: AssetGroup[] = [
  {
    id: "geopolitics",
    title: "地缘政治 / 战争风险",
    description: "监控全球冲突与避险情绪的核心指标。",
    details: `
【为什么要关注这些？】
当世界变得动荡不安时，这些资产通常会率先反应。可以把它们看作是“战备警报灯”。

• 黄金 (GLD)：避险之王。
  [⭡ 上涨]：通常意味着投资者感到恐慌，或者预期货币贬值、战争风险增加。
  [⭣ 下跌]：意味着局势缓和，或者大家更愿意去买股票赚钱了。

• 原油 (USO)：现代工业的血液。
  [⭡ 上涨]：通常由中东局势紧张或经济复苏需求引起。油价大涨会增加通胀压力。
  [⭣ 下跌]：意味着经济活动减弱，或者地缘局势降温。

• 军工股 (LMT/RTX)：战争机器。
  [⭡ 上涨]：市场在押注未来会有更多的国防订单，通常对应局部冲突升级。
    `,
    assets: [
      {
        symbol: "GLD",
        name: "黄金 ETF (GLD)",
        provider_symbol_yahoo: "GLD",
        provider_symbol_finnhub: "GLD",
      },
      {
        symbol: "USO",
        name: "原油 ETF (USO)",
        provider_symbol_yahoo: "USO",
        provider_symbol_finnhub: "USO",
      },
      {
        symbol: "LMT",
        name: "洛克希德·马丁",
        provider_symbol_yahoo: "LMT",
        provider_symbol_finnhub: "LMT",
      },
      {
        symbol: "RTX",
        name: "雷神技术",
        provider_symbol_yahoo: "RTX",
        provider_symbol_finnhub: "RTX",
      },
    ],
  },
  {
    id: "macro-liquidity",
    title: "宏观流动性 / 避险情绪",
    description: "反映市场资金充裕程度与恐慌程度的风向标。",
    details: `
【如何解读信号？】
这一组指标是市场的“水位”和“水温”。如果是牛市，通常需要水位高（美元弱/美债稳）且水温适宜（恐慌少）。

• 7-10年美债 (IEF)：全球资产定价的锚。
  [⭡ 上涨]：意味着市场预期经济衰退，或者美联储要降息了，资金在回流安全资产。
  [⭣ 下跌]：意味着经济强劲，或者通胀抬头，对高估值的科技股通常是坏消息。

• 美元指数 (UUP)：全球资金的流向。
  [⭡ 上涨]：美元回流美国，全球流动性收紧，对新兴市场和风险资产通常是利空。
  [⭣ 下跌]：资金流出美国寻找更高收益，通常利好股市和非美货币。

• 恐慌指数 (VIXY)：市场的恐惧温度计。
  [⭡ 上涨]：市场极度恐慌，通常伴随股市大跌，但也可能是买入机会。
  [⭣ 下跌]：市场情绪平稳乐观。
    `,
    assets: [
      {
        symbol: "IEF",
        name: "7-10年美债 (IEF)",
        provider_symbol_yahoo: "IEF",
        provider_symbol_finnhub: "IEF",
      },
      {
        symbol: "UUP",
        name: "美元指数 ETF (UUP)",
        provider_symbol_yahoo: "UUP",
        provider_symbol_finnhub: "UUP",
      },
      {
        symbol: "SPY",
        name: "标普500 ETF (SPY)",
        provider_symbol_yahoo: "SPY",
        provider_symbol_finnhub: "SPY",
      },
      {
        symbol: "VIXY",
        name: "恐慌指数 ETF (VIXY)",
        provider_symbol_yahoo: "VIXY",
        provider_symbol_finnhub: "VIXY",
      },
    ],
  },
  {
    id: "economic-cycle",
    title: "经济周期 / 通胀预期",
    description: "判断经济是复苏、过热还是衰退的先行指标。",
    details: `
【实体经济晴雨表】
通过这些“硬资产”的价格，我们可以判断经济究竟是在火热生产，还是在冷却停滞。

• 铜 (CPER)：被称为“铜博士”。
  [⭡ 上涨]：建筑、电力需求旺盛，通常预示全球经济（特别是中国）正在扩张。
  [⭣ 下跌]：实体需求疲软，经济可能面临衰退风险。

• 钢铁 (SLX) & 工业 (XLI)：基建与制造业。
  [⭡ 上涨]：工厂开工率高，基建项目多，经济活动繁荣。
  [⭣ 下跌]：制造业萎缩，经济增长动力不足。
    `,
    assets: [
      {
        symbol: "CPER",
        name: "铜 ETF (CPER)",
        provider_symbol_yahoo: "CPER",
        provider_symbol_finnhub: "CPER",
      },
      {
        symbol: "SLX", // Fixed symbol mismatch if any
        name: "钢铁 ETF (SLX)",
        provider_symbol_yahoo: "SLX",
        provider_symbol_finnhub: "SLX",
      },
      {
        symbol: "XLI",
        name: "工业板块指数 (XLI)",
        provider_symbol_yahoo: "XLI",
        provider_symbol_finnhub: "XLI",
      },
    ],
  },
  {
    id: "tech-crypto",
    title: "科技趋势 / 风险偏好",
    description: "市场风险偏好最高时刻的代表，反映未来预期。",
    details: `
【风险资产的风口】
这里是市场情绪最亢奋的地方。当大家觉得未来一片光明时，钱会最先涌入这里。

• 纳斯达克 (QQQ) & 半导体 (SMH)：科技成长的引擎。
  [⭡ 上涨]：市场愿意为未来的增长买单，看好AI和科技变革。
  [⭣ 下跌]：市场流动性收紧，或者对高估值感到担忧。

• 比特币 (BTC)：风险资产的“金丝雀”。
  [⭡ 上涨]：流动性极其充裕，投机情绪高涨。
  [⭣ 下跌]：通常比股市更早感知到流动性危机或监管风险。
    `,
    assets: [
      {
        symbol: "QQQ",
        name: "纳指100 ETF (QQQ)",
        provider_symbol_yahoo: "QQQ",
        provider_symbol_finnhub: "QQQ",
      },
      {
        symbol: "SMH",
        name: "半导体 ETF (SMH)",
        provider_symbol_yahoo: "SMH",
        provider_symbol_finnhub: "SMH",
      },
      {
        symbol: "BTC",
        name: "比特币 (BTC-USD)",
        provider_symbol_yahoo: "BTC-USD",
        provider_symbol_finnhub: "BTC-USD",
      },
    ],
  },
];

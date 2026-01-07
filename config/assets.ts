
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
**为什么要关注这些？**
*   **黄金 (GLD)**：传统的避险资产。当战争风险增加或货币贬值预期上升时，资金会涌入黄金。
*   **原油 (USO)**：现代工业血液。中东局势紧张通常会推高油价，进而引发通胀担忧。
*   **军工股 (LMT/RTX)**：洛克希德·马丁和雷神不仅是防务巨头，更是地缘冲突的直接受益者。它们的股价是对战争预期的直接在押注。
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
**如何解读信号？**
*   **美债 (IEF)**：主要看收益率（与价格反向）。美债价格上涨（收益率下跌）通常意味着资金在涌入避险，或者市场认为经济衰退即将来临。
*   **美元 (UUP)**：全球资金的避风港。美元走强通常意味着全球流动性收紧，对风险资产（股票、加密货币）是利空。
*   **标普500 (SPY)**：代表美国股市大盘，反映市场对经济的整体信心。
*   **恐慌指数 (VIXY)**：衡量市场对未来波动的预期。VIX 飙升通常伴随着股市暴跌。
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
**经济晴雨表：**
*   **铜 (CPER)**：被称为“铜博士”。因为它广泛用于电力、建筑和制造，铜价上涨通常预示着实体经济需求强劲。
*   **钢铁 (SLX)**：基建和制造业的基石。价格反映了建筑业和重工业的景气度。
*   **工业板块 (XLI)**：包括卡特彼勒、波音等巨头。它是美国制造业活动的整体缩影。
    `,
    assets: [
      {
        symbol: "CPER",
        name: "铜 ETF (CPER)",
        provider_symbol_yahoo: "CPER",
        provider_symbol_finnhub: "CPER",
      },
      {
        symbol: "STEEL",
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
**风险资产的风口：**
*   **纳斯达克 (QQQ)**：科技成长股的代表。对利率敏感，也是市场乐观情绪的放大器。
*   **半导体 (SMH)**：AI 时代的算力基座。英伟达、台积电等公司的表现直接决定了科技牛市的持续性。
*   **比特币 (BTC)**：数字黄金，风险资产的“金丝雀”。它对流动性异常敏感，常在股市变盘前率先反应。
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

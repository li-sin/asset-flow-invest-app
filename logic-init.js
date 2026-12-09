import {
  taipeiNow, today,
  classifySymbolMarket, normalizeMarketKey, splitRowsByMarket, unclassifiedSymbolRows,
  toNum,
  stripHeaderRow, computeFirstBuyMerge,
  arkBPPrefillRows, arkBPShareChanged, arkBPRowUpdated, arkBPRowStatus, arkBPUnfilledToNon, arkBPCalcCashMismatch, arkBPMergeForSave, arkRankMergeForSave, arkBPRemoveFromFresh,
  newSymbolsVsPrevSnapshot,
  simulateArkStrategy,
  marketSessionDate,
  arkCalendarCells,
  derivedTotalAsset, combineAssetSeries, preTradeSnapshot, cashFlowGaps, expectedIdleTwd, knownCashFlows, impliedLevelPct, actualVsDerived,
} from './logic.js?v=0.59.6'; // ?v＝HTTP cache bust，每次 push 跟 index.html 一起改

window.taipeiNow = taipeiNow;
window.today = today;
window.classifySymbolMarket = classifySymbolMarket;
window.normalizeMarketKey = normalizeMarketKey;
window.splitRowsByMarket = splitRowsByMarket;
window.unclassifiedSymbolRows = unclassifiedSymbolRows;
window.toNum = toNum;
window.stripHeaderRow = stripHeaderRow;
window.computeFirstBuyMerge = computeFirstBuyMerge;
window.arkBPPrefillRows = arkBPPrefillRows;
window.arkBPShareChanged = arkBPShareChanged;
window.arkBPRowUpdated = arkBPRowUpdated;
window.arkBPUnfilledToNon = arkBPUnfilledToNon;
window.arkBPRowStatus = arkBPRowStatus;
window.arkBPCalcCashMismatch = arkBPCalcCashMismatch;
window.arkBPMergeForSave = arkBPMergeForSave;
window.arkRankMergeForSave = arkRankMergeForSave;
window.arkBPRemoveFromFresh = arkBPRemoveFromFresh;
window.newSymbolsVsPrevSnapshot = newSymbolsVsPrevSnapshot;
window.simulateArkStrategy = simulateArkStrategy;
window.marketSessionDate = marketSessionDate;
window.arkCalendarCells = arkCalendarCells;
window.derivedTotalAsset = derivedTotalAsset;
window.combineAssetSeries = combineAssetSeries;
window.preTradeSnapshot = preTradeSnapshot;
window.cashFlowGaps = cashFlowGaps;
window.expectedIdleTwd = expectedIdleTwd;
window.knownCashFlows = knownCashFlows;
window.impliedLevelPct = impliedLevelPct;
window.actualVsDerived = actualVsDerived;

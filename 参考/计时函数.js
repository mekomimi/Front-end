/**
 * 计算距离某个日期还有多少天
 * @param {string|Date} targetDate - 目标日期 (字符串或 Date 对象)
 * @returns {number} 剩余天数（整数）
 */
function daysUntil(targetDate) {
  const now = new Date();                  // 当前时间
  const target = new Date(targetDate);     // 目标时间
  const diffMs = target.getTime() - now.getTime(); // 毫秒差值
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return diffDays;
}

// 示例用法：
console.log(daysUntil("2025-12-31")); // 距离 2025年12月31日 还有多少天

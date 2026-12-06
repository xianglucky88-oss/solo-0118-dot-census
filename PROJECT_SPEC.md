# 网点复原台产品规格

## 使用场景

旧印刷品档案编辑者可通过页面完成专项操作。导入二进制 PGM 和同页阶调标尺，选择已知周期及相位后点击复原。可点选网格和切换证据掩膜。

## 输入与输出

扫描为 8 位 P5 PGM。标尺 JSON 是 `[{col,row,tone}]`，网格列、行从第一个完整格的 0 开始，阶调 0–255。需要至少两个墨面积不同且阶调随墨面积下降的测点。

输出 PGM、证据掩膜与 CSV。缺证区域保留原扫描样本，掩膜与表格提供来源。自动估计使用轴对齐的已知整数周期。

## 领域规则

通过整格采样、边缘相位判据、局部纸墨阈值、明暗阶调标尺及歧义标记复原。

| 实体 | 记录 |
|---|---|
| 灰度扫描 | `scan` |
| 印刷网格 | `grid` |
| 完整格 | `cell` |
| 纸白标尺 | `paper` |
| 墨面积 | `ink` |
| 档位标尺 | `scale` |
| 连续阶调 | `tone` |
| 证据掩膜 | `mask` |

## 领域模块与接口

| 源码 | 入口 | 直接依赖 |
|---|---|---|
| `src/grid/cells.js` | samplesOf | 领域基础计算 |
| `src/grid/grid-score.js` | phaseScores | 领域基础计算 |
| `src/grid/layout.js` | gridSettings, key, cellAt | 领域基础计算 |
| `src/grid/phase.js` | estimatePhase | grid-score |
| `src/image/pgm.js` | readPgm, writePgm | shape |
| `src/image/scan.js` | scan | shape |
| `src/image/shape.js` | imageShape | 领域基础计算 |
| `src/restore/composite.js` | composite | reconstruct, tone-grid |
| `src/restore/export.js` | restoredPgm, maskPgm, evidenceCsv | pgm |
| `src/restore/profile.js` | cellEvidence, summaries | layout |
| `src/restore/reconstruct.js` | reconstruct | 领域基础计算 |
| `src/restore/restore.js` | restore | scan, layout, phase, cells, options, coverage, confidence, calibration, tone, composite, profile |
| `src/restore/tone-grid.js` | toneGrid | cells, layout |
| `src/tone/calibration.js` | calibration | layout |
| `src/tone/confidence.js` | confidence | 领域基础计算 |
| `src/tone/coverage.js` | coverage | paper, threshold |
| `src/tone/options.js` | toneOptions | 领域基础计算 |
| `src/tone/paper.js` | referenceLevels | 领域基础计算 |
| `src/tone/threshold.js` | inkThreshold | 领域基础计算 |
| `src/tone/tone.js` | calibratedTone | 领域基础计算 |

## 生产工作流

| 操作 | 成功结果 | 需防止的错误 | 检查标识 |
|---|---|---|---|
| 网格相位估计 | 从例图解出 x=3、y=5 | 不比对纸白分隔而默认从原图原点取格 | `phase` |
| 实测墨面积 | 独立像素窗恢复 3/8 墨面积 | 把平均亮度当墨面积 | `coverage` |
| 阶调标定 | 实测标尺端点和中间阶调可回读 | 不同曝光下用固定黑白反差替代标尺 | `calibration` |
| 低对比保留 | 污损格保留原值并输出缺证 | 把低对比作空白或邻格无条件补齐 | `gap` |
| 量程边界 | 标尺范围外留原值和证据 | 用盲外推超出实测动态范围 | `outOfRange` |
| 不完整边缘 | 只有完整网格进入标定和复原 | 把扫描外像素算作洁净纸面 | `bounds` |
| 连续调像素 | 可靠网格之间由阶调重建连续值 | 最近邻硬方格留在成品 | `smoothing` |
| 成果回读 | 复原图、掩膜及 CSV 共享源图行列 | 转置画面或颠倒掩膜方向 | `exports` |
| PGM 栅格边界 | 头部之后的合法换行字节保留 | 把首个像素误认为分隔空白 | `pgmWhitespace` |
| 不确定性拒绝 | 无唯一相位或标尺反序时拒绝 | 默认原点或依输入顺序猜测标尺 | `rejects` |

工作流由 `npm run workflow -- <检查标识>` 执行。上述命令核对随仓样例的领域行为。完整测试套件暂缓。

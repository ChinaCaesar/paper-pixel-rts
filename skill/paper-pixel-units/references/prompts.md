# 四视图出图

`paper.py prompts` 已经填好固定模板，只需要写好每个部件的 `describe`。

## 怎么写 describe

英文，一到两句，按这个顺序：**类型和轮廓 → 主体材料 → 2～4 个能认出来的特征 → 要单独做的部件写 without**。

- 好：`a heavy six-wheeled anti-air truck hull without gun, boxy armored cab with cyan windshield at the front, flat round mounting ring in the centre of the rear deck, spare wheel on the back`
- 差：`a cool anti-air truck`（没有轮廓）
- 差：`a truck like in Red Alert`（会照抄现有设计）

配色由 `team` 或 `style` 自动加入，不要在 `describe` 里再写一套，否则会互相打架。

炮塔这类部件要写 `turret ring centred in the view`，并注明炮管粗细，例如 `at least 3 px thick`。

## 收图时看什么

1. 横排四个：顶、侧、前、后，互不接触。
2. 顶视图车头朝**下**，侧视图车头朝**左**。
3. 顶视图长度 = 侧视图长度，前后视图宽度 = 顶视图宽度。
4. 真正的正视图。能同时看到顶面和侧面就是带了透视，要重出。
5. 白底或透明底，没有投影、文字、编号、网格。
6. 部件单独出图时，没有把别的部件也画进来。

## 不合格怎么改

- 一次只改一个问题，在提示词**末尾**加一句，比如 `The side view must point LEFT.`
- 连续两次仍不合格：简化 `describe`，去掉最复杂的那个特征。
- 只是朝向反了：可以直接水平翻转侧视图，或把顶视图转 180°，不必重出。前后视图放反了就交换位置。
- 同一组部件风格不一致：把已经合格的那张作为参考图一起传入。
- 不要用平滑缩放处理图片，会产生半透明边；要缩放只用最近邻。

# 当前活动<Badge type="warning" text="任务" />

<script setup>
import { useData, withBase } from 'vitepress'

const { theme } = useData()
</script>

<div v-if="theme.featuredEvent">

::: tip 置顶活动
参加<span v-text="theme.featuredEvent.text"></span>，请先查看<a :href="withBase(theme.featuredEvent.link)">活动帮助</a>，可直接跳转多开操作、常见问题和连接排查。
:::

</div>

::: info
本文仅展示当前活动任务介绍、反馈的问题和解决方案。
当前活动任务的上线时间无法固定，还请大家理解，请勿催促或艾特制作组（老师），欢迎有能力的小伙伴提交 PR 共同建设 `MaaYuan` ！
:::

::: details 关于活动任务的 TIP

### 这次新活动会上吗？

- 不确定，要看是否有老师提交PR，许愿入口：[YuanHub反馈中心](https://beta-hub.maayuan.com/feedback)。

### 麻圆不听指挥怎么办？

- 先看 [常见问题](../FAQ/01-general-issues.md)。
- 如果活动未收录，可按 [反馈方式](../Manual/Feedback.md) 的方式提交反馈。

### 活动任务在哪

1. 更新到活动要求的对应版本或更高版本；
2. 在任务列表中找到“添加任务”；
3. 搜索活动相关名称，选中所需任务并点击添加；
4. 打开任务配置完成设置；
5. 开始运行。
:::

## 当前活动

| 活动名     | 版本提示       |
| ---------- | -------------- |
| [杳杳重楼行](./YaoyaoChonglouXing.md) | 公测版 `v2.5.1-beta.1` |


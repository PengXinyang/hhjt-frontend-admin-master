<template>
  <main class="dashboard"><header><div><h1>内容管理</h1><p>欢迎回来，{{ store.state.user.nickname || '管理员' }}</p></div><el-button @click="load" :loading="loading">刷新</el-button></header>
    <el-alert v-if="error" :title="error" type="error" show-icon :closable="false" />
    <div class="cards"><section v-for="card in cards" :key="card.key" @click="router.push(card.path)"><span>{{ card.label }}</span><strong>{{ counts[card.key] ?? '—' }}</strong><small>查看{{ card.kind }}列表 →</small></section></div>
    <section class="review-links"><h2>审核工作台</h2><p>按状态查看投稿，打开详情核对视频或文章内容。</p><el-button color="#fb7299" @click="router.push('/review/video/form')">视频审核</el-button><el-button @click="router.push('/review/article/form')">专栏审核</el-button></section>
  </main>
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { get } from '@/network/request';
const store = useStore(), router = useRouter(), counts = reactive({});
const loading = ref(false), error = ref('');
const cards = [
  { key: 'pendingVideo', label: '待审核视频', kind: '视频', path: '/review/video/form', url: '/video/review/video/total', params: { vstatus: 0 } },
  { key: 'publishedVideo', label: '已过审视频', kind: '视频', path: '/review/video/form', url: '/video/review/video/total', params: { vstatus: 1 } },
  { key: 'pendingArticle', label: '待审核专栏', kind: '专栏', path: '/review/article/form', url: '/article/review/article/total', params: { astatus: 0 } },
  { key: 'publishedArticle', label: '已过审专栏', kind: '专栏', path: '/review/article/form', url: '/article/review/article/total', params: { astatus: 1 } },
];
async function load() {
  loading.value = true; error.value = '';
  try { await Promise.all(cards.map(async card => { const r = await get(card.url, { params: card.params }); counts[card.key] = r.data.data; })); }
  catch { error.value = '统计加载失败，请重试'; }
  finally { loading.value = false; }
}
onMounted(load);
</script>
<style scoped>
.dashboard{padding:35px 45px;color:#303133;text-align:left}.dashboard header{display:flex;justify-content:space-between;align-items:center}.dashboard h1{font-size:27px;margin:0}.dashboard p{color:#909399;font-size:14px}.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin:30px 0}.cards section{border:1px solid #e9eaf0;border-radius:12px;padding:25px;display:flex;flex-direction:column;gap:18px;cursor:pointer;box-shadow:0 5px 18px #172b4808}.cards strong{font-size:36px;color:#fb7299}.cards small{font-size:12px;color:#909399}.review-links{border:1px solid #eee;padding:28px;border-radius:12px}.review-links h2{font-size:18px;margin:0}.review-links p{margin-bottom:25px}
</style>

import {
  AzureAI,
  Claude,
  Cohere,
  DeepSeek,
  Gemini,
  Grok,
  Hunyuan,
  Midjourney,
  Minimax,
  Moonshot,
  OpenAI,
  Qingyan,
  Qwen,
  Spark,
  Suno,
  Volcengine,
  Wenxin,
  XAI,
  Xinference,
  Zhipu,
} from '@lobehub/icons';
import { IconFile, IconGithubLogo, IconPlay } from '@douyinfe/semi-icons';

export const API_ENDPOINTS = [
  '/v1/chat/completions',
  '/v1/responses',
  '/v1/messages',
  '/v1beta/models',
  '/v1/embeddings',
  '/v1/rerank',
  '/v1/images/generations',
  '/v1/images/edits',
  '/v1/images/variations',
  '/v1/audio/speech',
  '/v1/audio/transcriptions',
  '/v1/audio/translations',
];

export const DOCS_LINK = 'https://github.com/QuantumNous/new-api#documentation';
export const PRIMARY_ACTION_LINK =
  'https://github.com/QuantumNous/new-api/releases/latest';
export const GITHUB_LINK = 'https://github.com/QuantumNous/new-api';

export const FALLBACK_BASE_URL = 'https://api.example.com';
export const ROTATION_INTERVAL = 3000;
export const COPY_STATUS_RESET_DELAY = 2000;

export const COPY_MESSAGES = {
  en: {
    success: 'Copied to clipboard',
    error: 'Failed to copy. Please try again.',
  },
  zh: {
    success: '已复制到剪贴板',
    error: '复制失败，请重试',
  },
};

export const TEXT_CONTENT = {
  en: {
    subtitle:
      'Better pricing and stability—simply replace your model base URL with:',
    providers: 'Supports a wide range of AI providers',
  },
  zh: {
    subtitle: '更好的价格，更好的稳定性，只需要将模型基址替换为：',
    providers: '支持众多的大模型供应商',
  },
};

export const ACTION_BUTTONS = [
  {
    key: 'get-started',
    href: PRIMARY_ACTION_LINK,
    icon: IconPlay,
    labels: {
      en: 'Get Started',
      zh: '立即开始',
    },
    buttonProps: {
      theme: 'solid',
      type: 'primary',
      className: '!rounded-3xl px-8 py-2',
    },
  },
  {
    key: 'docs',
    href: DOCS_LINK,
    icon: IconFile,
    labels: {
      en: 'Documentation',
      zh: '查看文档',
    },
  },
  {
    key: 'github',
    href: GITHUB_LINK,
    icon: IconGithubLogo,
    labels: {
      en: 'GitHub',
      zh: 'GitHub',
    },
  },
];

export const PROVIDER_ICONS = [
  { key: 'moonshot', Component: Moonshot },
  { key: 'openai', Component: OpenAI },
  { key: 'xai', Component: XAI },
  { key: 'zhipu', Component: Zhipu.Color },
  { key: 'volcengine', Component: Volcengine.Color },
  { key: 'cohere', Component: Cohere.Color },
  { key: 'claude', Component: Claude.Color },
  { key: 'gemini', Component: Gemini.Color },
  { key: 'suno', Component: Suno },
  { key: 'minimax', Component: Minimax.Color },
  { key: 'wenxin', Component: Wenxin.Color },
  { key: 'spark', Component: Spark.Color },
  { key: 'qingyan', Component: Qingyan.Color },
  { key: 'deepseek', Component: DeepSeek.Color },
  { key: 'qwen', Component: Qwen.Color },
  { key: 'midjourney', Component: Midjourney },
  { key: 'grok', Component: Grok },
  { key: 'azureai', Component: AzureAI.Color },
  { key: 'hunyuan', Component: Hunyuan.Color },
  { key: 'xinference', Component: Xinference.Color },
  { key: 'count', custom: true },
];

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  Input,
  ScrollItem,
  ScrollList,
  Typography,
} from '@douyinfe/semi-ui';
import {
  IconCopy,
  IconFile,
  IconGithubLogo,
  IconPlay,
} from '@douyinfe/semi-icons';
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
  Qwen,
  Qingyan,
  Spark,
  Suno,
  Volcengine,
  Wenxin,
  Xinference,
  XAI,
  Zhipu,
} from '@lobehub/icons';

const { Text } = Typography;

const API_ENDPOINTS = [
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

const DOCS_LINK = 'https://github.com/QuantumNous/new-api#documentation';
const PRIMARY_ACTION_LINK =
  'https://github.com/QuantumNous/new-api/releases/latest';
const GITHUB_LINK = 'https://github.com/QuantumNous/new-api';

const FALLBACK_BASE_URL = 'https://api.example.com';
const ROTATION_INTERVAL = 3000;
const COPY_STATUS_RESET_DELAY = 2000;

const COPY_MESSAGES = {
  en: {
    success: 'Copied to clipboard',
    error: 'Failed to copy. Please try again.',
  },
  zh: {
    success: '已复制到剪贴板',
    error: '复制失败，请重试',
  },
};

const TEXT_CONTENT = {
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

const ACTION_BUTTONS = [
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

const PROVIDER_ICONS = [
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

const getInitialLanguage = () => {
  if (typeof navigator === 'undefined' || !navigator.language) {
    return 'en';
  }

  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
};

const useIsMobile = (breakpoint = 768) => {
  const query = `(max-width: ${breakpoint - 1}px)`;

  const getMatches = useCallback(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.matchMedia(query).matches;
  }, [query]);

  const [isMobile, setIsMobile] = useState(getMatches);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const mediaQuery = window.matchMedia(query);
    const listener = (event) => setIsMobile(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', listener);
    } else {
      mediaQuery.addListener(listener);
    }

    setIsMobile(mediaQuery.matches);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', listener);
      } else {
        mediaQuery.removeListener(listener);
      }
    };
  }, [query]);

  return isMobile;
};

const Home = () => {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [endpointIndex, setEndpointIndex] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');

  const isChinese = language === 'zh';
  const isMobile = useIsMobile();
  const copyMessages = COPY_MESSAGES[language];
  const textContent = TEXT_CONTENT[language];

  const baseUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return window.location.origin;
    }

    return FALLBACK_BASE_URL;
  }, []);

  const endpointItems = useMemo(
    () => API_ENDPOINTS.map((value) => ({ value })),
    [],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setEndpointIndex((previous) => (previous + 1) % endpointItems.length);
    }, ROTATION_INTERVAL);

    return () => clearInterval(timer);
  }, [endpointItems.length]);

  useEffect(() => {
    if (!copyStatus) {
      return undefined;
    }

    const timeout = setTimeout(
      () => setCopyStatus(''),
      COPY_STATUS_RESET_DELAY,
    );

    return () => clearTimeout(timeout);
  }, [copyStatus]);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(baseUrl);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = baseUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } else {
        throw new Error('Clipboard API unavailable');
      }

      setCopyStatus(copyMessages.success);
    } catch (error) {
      console.error('Copy failed', error);
      setCopyStatus(copyMessages.error);
    }
  }, [baseUrl, copyMessages.error, copyMessages.success]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'zh' ? 'en' : 'zh'));
  };

  const providerIconSize = isMobile ? 32 : 40;

  return (
    <div className='w-full overflow-x-hidden'>
      <section className='relative min-h-[520px] border-b border-slate-200/60 md:min-h-[600px] lg:min-h-[700px] dark:border-slate-700/60'>
        <div className='blur-ball blur-ball-indigo' aria-hidden='true' />
        <div className='blur-ball blur-ball-teal' aria-hidden='true' />

        <div className='flex justify-end px-4 pt-8 md:pt-10 lg:pt-12'>
          <Button
            size={isMobile ? 'small' : 'default'}
            onClick={toggleLanguage}
            className='!rounded-full'
          >
            {isChinese ? 'Switch to English' : '切换到中文'}
          </Button>
        </div>

        <div className='flex items-center justify-center px-4 pb-16 md:pb-20 lg:pb-24'>
          <div className='mx-auto mt-6 flex w-full max-w-4xl flex-col items-center text-center md:mt-10'>
            <div className='flex flex-col items-center justify-center gap-4 md:gap-6'>
              <h1 className='text-4xl font-bold leading-tight text-slate-900 dark:text-slate-100 md:text-5xl lg:text-6xl xl:text-7xl'>
                {isChinese ? (
                  <>
                    统一的
                    <br />
                    <span className='shine-text'>大模型接口网关</span>
                  </>
                ) : (
                  <>
                    The Unified
                    <br />
                    <span className='shine-text'>LLMs API Gateway</span>
                  </>
                )}
              </h1>
              <p className='max-w-xl text-base text-slate-600 md:text-lg lg:text-xl dark:text-slate-300'>
                {textContent.subtitle}
              </p>
              <div className='mt-4 flex w-full max-w-md flex-col items-center justify-center gap-3 md:mt-6 md:flex-row'>
                <Input
                  readOnly
                  value={baseUrl}
                  className='flex-1 !rounded-full'
                  size={isMobile ? 'default' : 'large'}
                  suffix={
                    <div className='flex items-center gap-2'>
                      <ScrollList
                        bodyHeight={32}
                        style={{ border: 'unset', boxShadow: 'unset' }}
                      >
                        <ScrollItem
                          mode='wheel'
                          cycled
                          list={endpointItems}
                          selectedIndex={endpointIndex}
                          onSelect={({ index }) => setEndpointIndex(index)}
                        />
                      </ScrollList>
                      <Button
                        type='primary'
                        onClick={handleCopy}
                        icon={<IconCopy />}
                        className='!rounded-full'
                      />
                    </div>
                  }
                />
                {copyStatus && (
                  <span className='text-xs text-slate-500 dark:text-slate-300'>
                    {copyStatus}
                  </span>
                )}
              </div>
            </div>

            <div className='mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-12 md:gap-4'>
              {ACTION_BUTTONS.map(
                ({ key, href, icon: ActionIcon, labels, buttonProps = {} }) => (
                  <Button
                    key={key}
                    size={isMobile ? 'default' : 'large'}
                    className={`flex items-center !rounded-3xl px-6 py-2 ${
                      buttonProps.className ?? ''
                    }`}
                    icon={<ActionIcon />}
                    theme={buttonProps.theme}
                    type={buttonProps.type}
                    onClick={() =>
                      window.open(href, '_blank', 'noopener,noreferrer')
                    }
                  >
                    {labels[language]}
                  </Button>
                ),
              )}
            </div>

            <div className='mt-12 w-full md:mt-16 lg:mt-20'>
              <div className='mb-6 flex justify-center md:mb-8'>
                <Text className='text-lg font-light text-slate-500 md:text-xl lg:text-2xl dark:text-slate-300'>
                  {textContent.providers}
                </Text>
              </div>
              <div className='mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 px-4 sm:gap-4 md:gap-6 lg:gap-8'>
                {PROVIDER_ICONS.map(({ key, Component, custom }) => (
                  <div
                    key={key}
                    className='flex h-12 w-12 items-center justify-center text-slate-700 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 dark:text-slate-200'
                  >
                    {custom ? (
                      <Text className='!text-lg font-semibold sm:!text-xl md:!text-2xl lg:!text-3xl'>
                        30+
                      </Text>
                    ) : (
                      <Component size={providerIconSize} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

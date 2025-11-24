import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Button,
  Input,
  ScrollItem,
  ScrollList,
  Typography,
} from '@douyinfe/semi-ui';
import { IconCopy } from '@douyinfe/semi-icons';

import {
  API_ENDPOINTS,
  COPY_MESSAGES,
  COPY_STATUS_RESET_DELAY,
  FALLBACK_BASE_URL,
  ROTATION_INTERVAL,
  TEXT_CONTENT,
} from '@/constants';
import useIsMobile from '@/hooks/useIsMobile';
import { copyToClipboard } from '@/utils/clipboard';
import ActionButtons from '@/components/ActionButtons';
import ProviderList from '@/components/ProviderList';

const { Text } = Typography;

const getInitialLanguage = () => {
  if (typeof navigator === 'undefined' || !navigator.language) {
    return 'en';
  }

  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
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
      await copyToClipboard(baseUrl);
      setCopyStatus(copyMessages.success);
    } catch (error) {
      console.error('Copy failed', error);
      setCopyStatus(copyMessages.error);
    }
  }, [baseUrl, copyMessages.error, copyMessages.success]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'zh' ? 'en' : 'zh'));
  };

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

            <ActionButtons language={language} isMobile={isMobile} />

            <div className='mt-12 w-full md:mt-16 lg:mt-20'>
              <div className='mb-6 flex justify-center md:mb-8'>
                <Text className='text-lg font-light text-slate-500 md:text-xl lg:text-2xl dark:text-slate-300'>
                  {textContent.providers}
                </Text>
              </div>
              <ProviderList isMobile={isMobile} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

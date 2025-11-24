import { Typography } from '@douyinfe/semi-ui';
import { PROVIDER_ICONS } from '../constants';

const { Text } = Typography;

const ProviderList = ({ isMobile }) => {
  const providerIconSize = isMobile ? 32 : 40;

  return (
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
  );
};

export default ProviderList;

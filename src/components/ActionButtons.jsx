import { Button } from '@douyinfe/semi-ui';
import { ACTION_BUTTONS } from '../constants';

const ActionButtons = ({ language, isMobile }) => {
  return (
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
            onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
          >
            {labels[language]}
          </Button>
        ),
      )}
    </div>
  );
};

export default ActionButtons;

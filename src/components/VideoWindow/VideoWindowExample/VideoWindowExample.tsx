import React, { useState } from 'react';

import Button from '@components/Button';
import IconEyeOutlined24 from '@components/Icon/IconsDirectory/System/EyeOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import Typography from '@components/Typography';

import styles from './styles.module.scss';

import VideoWindow from '..';

const TitleExample = (): React.JSX.Element => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <StaticIcon glyph={IconEyeOutlined24} color="success" containerSize={24} />
      <Typography color="var(--unique-white)" variant="Body1-Medium" className={styles?.videoTitleClassName}>
        Демо видео
      </Typography>
    </div>
  );
};

export const VideoWindowExample = () => {
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);
  return (
    <div className={styles.main}>
      <Button onClick={() => setIsVideoOpen(true)} variant="primary" size="s">
        Открыть видео
      </Button>

      {isVideoOpen && (
        <>
          <VideoWindow
            videoUrl="https://nlmk.com/upload/iblock/f27/fusion_short_rus.mp4"
            title={<TitleExample />}
            resizable
            draggable
            draggableStartPosition={{ x: 12, y: 300 }}
            autoPlay
            onClose={() => setIsVideoOpen(false)}
          />
          <VideoWindow
            videoUrl="https://nlmk.com/upload/iblock/f27/fusion_short_rus.mp4"
            title={<TitleExample />}
            resizable
            draggable
            draggableStartPosition={{ x: 12, y: 300 }}
            autoPlay
            onClose={() => setIsVideoOpen(false)}
          />
        </>
      )}
    </div>
  );
};

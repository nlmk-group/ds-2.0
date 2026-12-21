import React from 'react';

import Button from '@components/Button';
import { pluralizeReplies } from '@components/Comments/helpers';
import { useCommentContext } from '@components/Comments/hooks';
import Grid from '@components/Grid';
import IconChevronArrowDownOutlined24 from '@components/Icon/IconsDirectory/System/ChevronArrowDownOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import Typography from '@components/Typography';
import clsx from 'clsx';

import styles from './Content.module.scss';

export const Content = () => {
  const {
    comment: { replies, content },
    canReply,
    hasActiveReply,
    isExpanded,
    handleReplyBlock,
    onToggleReplies
  } = useCommentContext();

  const hasReplies = replies.length > 0;

  return (
    <Grid.Column st={{ gap: 8 }}>
      <Typography variant="Body1-Medium" className={styles.content}>
        {content}
      </Typography>

      {canReply && (
        <Grid.Column st={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <Button variant="secondary" size="s" color="grey" onClick={handleReplyBlock} disabled={hasActiveReply}>
            Ответить
          </Button>
        </Grid.Column>
      )}

      {hasReplies && (
        <Grid.Column st={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <Button
            variant="secondary"
            size="s"
            color="ghost"
            disabled={hasActiveReply}
            startIcon={
              <StaticIcon
                className={clsx(styles.icon, {
                  [styles.expanded]: isExpanded,
                  [styles.collapsed]: !isExpanded
                })}
                glyph={IconChevronArrowDownOutlined24}
              />
            }
            onClick={onToggleReplies}
          >
            {isExpanded ? 'Скрыть' : 'Показать'} {replies.length} {pluralizeReplies(replies.length)}
          </Button>
        </Grid.Column>
      )}
    </Grid.Column>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Story } from '../../shared/models/story';
import { useSettings } from '../../shared/contexts/SettingsContext';
import { formatComment } from '../../shared/utils/comment';
import './Item.scss';

interface ItemProps {
    item: Story;
}

function Item({ item }: ItemProps) {
    const { settings } = useSettings();

    const linkTarget = settings.openLinkInNewTab ? '_blank' : '_self';
    const linkRel = settings.openLinkInNewTab ? 'noopener noreferrer' : undefined;

    return (
        <div className="item-block">
            <div className="item-content">
                <div className="item-title">
                    {item.url ? (
                        <a 
                            href={item.url} 
                            target={linkTarget} 
                            rel={linkRel}
                            style={{ fontSize: `${settings.titleFontSize}px` }}
                        >
                            {item.title}
                        </a>
                    ) : (
                        <Link 
                            to={`/item/${item.id}`}
                            style={{ fontSize: `${settings.titleFontSize}px` }}
                        >
                            {item.title}
                        </Link>
                    )}
                    {item.domain && (
                        <span className="domain">({item.domain})</span>
                    )}
                </div>
                <div className="item-meta">
                    <span className="points">{item.points} points</span>
                    <span className="separator">by</span>
                    <Link to={`/user/${item.user}`} className="user">
                        {item.user}
                    </Link>
                    <span className="separator">|</span>
                    <span className="time">{item.time_ago}</span>
                    <span className="separator">|</span>
                    <Link to={`/item/${item.id}`} className="comments">
                        {formatComment(item.comments_count)}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Item;

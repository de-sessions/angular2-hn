import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchItemContent } from '../../shared/services/hackernews-api';
import { Story } from '../../shared/models/story';
import { useSettings } from '../../shared/contexts/SettingsContext';
import Comment from './Comment';
import Loader from '../shared/Loader';
import ErrorMessage from '../shared/ErrorMessage';
import './ItemDetails.scss';

function ItemDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { settings } = useSettings();
    const [item, setItem] = useState<Story | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadItem = async () => {
            if (!id) return;

            setLoading(true);
            setErrorMessage('');

            try {
                const itemData = await fetchItemContent(parseInt(id, 10));
                setItem(itemData);
                window.scrollTo(0, 0);
            } catch (error) {
                setErrorMessage('Could not load item comments.');
            } finally {
                setLoading(false);
            }
        };

        loadItem();
    }, [id]);

    const goBack = () => {
        navigate(-1);
    };

    const hasUrl = item?.url && item.url.indexOf('http') === 0;

    if (loading) {
        return <Loader />;
    }

    if (errorMessage) {
        return <ErrorMessage message={errorMessage} />;
    }

    if (!item) {
        return <ErrorMessage message="Item not found" />;
    }

    return (
        <div className="item-details">
            <div className="item-header">
                <button onClick={goBack} className="back-button">
                    ← Back
                </button>
                <div className="item-title">
                    {hasUrl ? (
                        <a 
                            href={item.url} 
                            target={settings.openLinkInNewTab ? '_blank' : '_self'}
                            rel={settings.openLinkInNewTab ? 'noopener noreferrer' : undefined}
                        >
                            {item.title}
                        </a>
                    ) : (
                        <h1>{item.title}</h1>
                    )}
                    {item.domain && (
                        <span className="domain">({item.domain})</span>
                    )}
                </div>
                <div className="item-meta">
                    <span className="points">{item.points} points</span>
                    <span className="separator">by</span>
                    <span className="user">{item.user}</span>
                    <span className="separator">|</span>
                    <span className="time">{item.time_ago}</span>
                </div>
            </div>
            
            {item.comments && item.comments.length > 0 && (
                <div className="comments-section">
                    <h3>Comments</h3>
                    {item.comments.map((comment) => (
                        <Comment key={comment.id} comment={comment} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ItemDetails;
